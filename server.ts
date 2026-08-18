import express from 'express';
import http from 'http';
import path from 'path';
import fs from 'fs';
import { WebSocketServer, WebSocket } from 'ws';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { BIBLICAL_QUESTION_BANK, getFilteredQuestions } from './src/data/biblicalQuestions';
import { checkAnswer } from './src/utils/answerChecker';
import { RoomData, WSMessage, TriviaQuestion, Category, Difficulty, PlayerInfo } from './src/types';

const app = express();
app.use(express.json());
const PORT = 3000;

// Initialize Gemini API if key is present
const geminiApiKey = process.env.GEMINI_API_KEY;
const ai = geminiApiKey ? new GoogleGenAI({ apiKey: geminiApiKey }) : null;

// Server state store (Room data stays extremely lightweight for 300+ phone performance)
const rooms: Record<string, RoomData> = {};

// Active WebSocket connection info
const clients: Map<WebSocket, { roomId: string; playerId: string; deviceName: string; isHost: boolean }> = new Map();

function getConnectedPlayers(roomId: string): PlayerInfo[] {
  const map = new Map<string, PlayerInfo>();
  clients.forEach((info, ws) => {
    if (info.roomId === roomId && !info.isHost && ws.readyState === WebSocket.OPEN) {
      map.set(info.playerId, { id: info.playerId, deviceName: info.deviceName });
    }
  });
  return Array.from(map.values());
}

function syncRoomState(room: RoomData) {
  room.activePlayerCount = countActivePlayers(room.code);
  room.players = getConnectedPlayers(room.code);
}

function getOrCreateRoom(roomId: string = 'MAIN'): RoomData {
  if (!rooms[roomId]) {
    rooms[roomId] = {
      code: roomId,
      state: 'LOBBY',
      hostReady: false,
      currentQuestion: null,
      currentQuestionIndex: -1,
      totalQuestions: BIBLICAL_QUESTION_BANK.length,
      questionStartTime: null,
      roundDurationSeconds: 25,
      activePlayerCount: 0,
      players: [],
      lastResult: null,
      category: 'ALL',
      difficulty: 'easy',
      useAiQuestions: false,
    };
  }
  syncRoomState(rooms[roomId]);
  return rooms[roomId];
}

// Calculate total non-host clients connected
function countActivePlayers(roomId: string): number {
  let count = 0;
  clients.forEach((info, ws) => {
    if (info.roomId === roomId && !info.isHost && ws.readyState === WebSocket.OPEN) {
      count++;
    }
  });
  return count;
}

// Broadcast lightweight message to all room clients
function broadcastToRoom(roomId: string, message: WSMessage) {
  const payloadStr = JSON.stringify(message);
  clients.forEach((info, ws) => {
    if (info.roomId === roomId && ws.readyState === WebSocket.OPEN) {
      ws.send(payloadStr);
    }
  });
}

function pickNextQuestion(room: RoomData): TriviaQuestion {
  const pool = getFilteredQuestions(room.category, room.difficulty);
  const nextIdx = (room.currentQuestionIndex + 1) % pool.length;
  room.currentQuestionIndex = nextIdx;
  return pool[nextIdx];
}

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', activeRooms: Object.keys(rooms).length });
});

// Endpoint to generate dynamic AI Biblical Trivia using Gemini
app.post('/api/generate-trivia', async (req, res) => {
  try {
    const { category = 'General', difficulty = 'medium' } = req.body;

    if (!ai) {
      return res.status(503).json({ error: 'Gemini API Key is not configured' });
    }

    const prompt = `Generate 1 engaging, high-quality Biblical trivia question about category "${category}" with difficulty level "${difficulty}".
Return ONLY a valid JSON object matching this schema:
{
  "question": "The question text?",
  "acceptedAnswers": ["array", "of", "accepted", "answer", "variants"],
  "displayAnswer": "Primary clean answer to display",
  "category": "${category}",
  "difficulty": "${difficulty}",
  "verse": "Scripture reference e.g., John 3:16",
  "explanation": "A short interesting 1-sentence historical context"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error('Empty response from Gemini');
    }

    const generatedQuestion = JSON.parse(responseText);
    const newQuestion: TriviaQuestion = {
      id: 'ai-' + Date.now(),
      ...generatedQuestion,
    };

    res.json({ success: true, question: newQuestion });
  } catch (err: any) {
    console.error('Gemini question generation error:', err);
    res.status(500).json({ error: 'Failed to generate question', details: err?.message || String(err) });
  }
});

async function startServer() {
  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: '/ws' });

  wss.on('connection', (ws: WebSocket) => {
    ws.on('error', (err) => {
      console.warn('WS socket error:', err?.message || err);
    });

    ws.on('message', (data: string) => {
      try {
        const msg: WSMessage = JSON.parse(data.toString());
        const { type, payload, senderId, roomId = 'MAIN' } = msg;
        const room = getOrCreateRoom(roomId);

        switch (type) {
          case 'JOIN_ROOM': {
            const { deviceName = 'Phone Client', isHost = false } = payload || {};
            const playerId = senderId || 'p-' + Math.random().toString(36).substring(2, 8);

            clients.set(ws, { roomId, playerId, deviceName, isHost });
            syncRoomState(room);

            // Send confirmation & full room state back
            ws.send(
              JSON.stringify({
                type: 'ROOM_STATE',
                payload: room,
                senderId: playerId,
              })
            );

            // Broadcast updated active count to room
            broadcastToRoom(roomId, {
              type: 'ROOM_STATE',
              payload: room,
            });
            break;
          }

          case 'HOST_READY': {
            room.hostReady = true;
            room.state = 'COUNTDOWN';
            room.lastResult = null;
            room.currentQuestion = pickNextQuestion(room);
            room.activePlayerCount = countActivePlayers(roomId);

            broadcastToRoom(roomId, {
              type: 'ROOM_STATE',
              payload: room,
            });

            // Start 3 second countdown sequence
            let count = 3;
            const timer = setInterval(() => {
              if (count > 0) {
                broadcastToRoom(roomId, {
                  type: 'START_COUNTDOWN',
                  payload: { count },
                });
                count--;
              } else {
                clearInterval(timer);
                room.state = 'ACTIVE_ROUND';
                room.questionStartTime = Date.now();
                broadcastToRoom(roomId, {
                  type: 'ROOM_STATE',
                  payload: room,
                });
              }
            }, 1000);

            break;
          }

          case 'SUBMIT_ANSWER': {
            if (room.state !== 'ACTIVE_ROUND' || !room.currentQuestion || !room.questionStartTime) {
              ws.send(JSON.stringify({ type: 'ANSWER_RESULT', payload: { isCorrect: false, reason: 'Round not active' } }));
              return;
            }

            const { answerText, playerId, deviceName } = payload;
            const isCorrect = checkAnswer(answerText, room.currentQuestion.acceptedAnswers);
            const timeTakenMs = Date.now() - room.questionStartTime;

            if (isCorrect) {
              // Winner! Increment score and update leaderboard
              const existingPlayer = room.players.find((p) => p.id === playerId);
              let newScore = 1;
              let newWins = 1;
              if (existingPlayer) {
                existingPlayer.score = (existingPlayer.score || 0) + 1;
                existingPlayer.wins = (existingPlayer.wins || 0) + 1;
                newScore = existingPlayer.score;
                newWins = existingPlayer.wins;
              }

              // Recalculate leaderboard rankings
              room.leaderboard = [...room.players]
                .sort((a, b) => (b.score || 0) - (a.score || 0))
                .map((p, idx) => ({ ...p, rank: idx + 1 }));

              // Winner! First correct answer wins the round
              room.state = 'ROUND_OVER';

              room.lastResult = {
                question: room.currentQuestion,
                winner: {
                  id: playerId,
                  deviceName: deviceName || 'Smartphone',
                  timeTakenMs,
                  answerText,
                  score: newScore,
                  wins: newWins,
                },
                submissionsCount: 1,
                timeElapsedMs: timeTakenMs,
              };

              // Broadcast Winner!
              broadcastToRoom(roomId, {
                type: 'ROUND_WINNER',
                payload: {
                  room,
                  winner: room.lastResult.winner,
                  question: room.currentQuestion,
                },
              });
            } else {
              // Send individual wrong feedback
              ws.send(
                JSON.stringify({
                  type: 'ANSWER_RESULT',
                  payload: { isCorrect: false, answerText },
                })
              );
            }
            break;
          }

          case 'NEXT_ROUND': {
            const { category, difficulty, useAiQuestions } = payload || {};
            if (category) room.category = category as Category;
            if (difficulty) room.difficulty = difficulty as Difficulty;
            if (useAiQuestions !== undefined) room.useAiQuestions = useAiQuestions;

            room.state = 'LOBBY';
            room.hostReady = false;
            room.lastResult = null;
            room.activePlayerCount = countActivePlayers(roomId);

            broadcastToRoom(roomId, {
              type: 'ROOM_STATE',
              payload: room,
            });
            break;
          }

          case 'RESET_GAME': {
            room.state = 'LOBBY';
            room.hostReady = false;
            room.currentQuestionIndex = -1;
            room.lastResult = null;
            room.activePlayerCount = countActivePlayers(roomId);

            broadcastToRoom(roomId, {
              type: 'ROOM_STATE',
              payload: room,
            });
            break;
          }

          case 'PING': {
            ws.send(JSON.stringify({ type: 'PONG' }));
            break;
          }
        }
      } catch (e) {
        console.error('WS error:', e);
      }
    });

    ws.on('close', () => {
      const info = clients.get(ws);
      if (info) {
        const room = rooms[info.roomId];
        clients.delete(ws);
        if (room) {
          syncRoomState(room);
          broadcastToRoom(info.roomId, {
            type: 'ROOM_STATE',
            payload: room,
          });
        }
      }
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
