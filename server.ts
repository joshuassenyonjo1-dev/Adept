import express from 'express';
import http from 'http';
import path from 'path';
import fs from 'fs';
import { WebSocketServer, WebSocket } from 'ws';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { BIBLICAL_QUESTION_BANK, getFilteredQuestions } from './src/data/biblicalQuestions';
import { getQuestionForMode } from './src/data/allGameModes';
import { checkAnswer } from './src/utils/answerChecker';
import { RoomData, WSMessage, TriviaQuestion, Category, Difficulty, PlayerInfo, GameMode } from './src/types';

const app = express();
app.use(express.json());
const PORT = 3000;

// Initialize Gemini API if key is present
const geminiApiKey = process.env.GEMINI_API_KEY;
const ai = geminiApiKey ? new GoogleGenAI({ apiKey: geminiApiKey }) : null;

// Server In-Memory Room Store (Instant 0-quota Kahoot Engine)
const rooms: Record<string, RoomData> = {};

// Active WebSocket connection registry
const clients: Map<WebSocket, { roomId: string; playerId: string; deviceName: string; isHost: boolean }> = new Map();

// Pending submission adjudication structure for fair latency window
interface PendingSubmission {
  playerId: string;
  deviceName: string;
  answerText: string;
  clientTrueTimeMs: number;
  serverReceivedAt: number;
  ws: WebSocket;
}

interface RoomAdjudication {
  timer: NodeJS.Timeout | null;
  candidates: PendingSubmission[];
  roundQuestionId: string;
}

const roomAdjudications: Record<string, RoomAdjudication> = {};

function getConnectedPlayers(roomId: string, scores: Record<string, { deviceName: string; score: number; wins: number }> = {}): PlayerInfo[] {
  const map = new Map<string, PlayerInfo>();
  clients.forEach((info, ws) => {
    if (info.roomId === roomId && !info.isHost && ws.readyState === WebSocket.OPEN) {
      const scoreData = scores[info.playerId] || { score: 0, wins: 0 };
      map.set(info.playerId, {
        id: info.playerId,
        deviceName: info.deviceName,
        score: scoreData.score || 0,
        wins: scoreData.wins || 0,
      });
    }
  });
  return Array.from(map.values());
}

function countActivePlayers(roomId: string): number {
  const uniquePlayerIds = new Set<string>();
  clients.forEach((info, ws) => {
    if (info.roomId === roomId && !info.isHost && ws.readyState === WebSocket.OPEN) {
      uniquePlayerIds.add(info.playerId);
    }
  });
  return uniquePlayerIds.size;
}

function hasActiveHost(roomId: string): boolean {
  let active = false;
  clients.forEach((info, ws) => {
    if (info.roomId === roomId && info.isHost && ws.readyState === WebSocket.OPEN) {
      active = true;
    }
  });
  return active;
}

function generateAlphanumericPin(): string {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let pin = '';
  for (let i = 0; i < 4; i++) {
    pin += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return pin;
}

function syncRoomState(room: RoomData) {
  room.players = getConnectedPlayers(room.code, room.scores || {});
  room.activePlayerCount = room.players.length;
  room.leaderboard = [...room.players]
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .map((p, idx) => ({ ...p, rank: idx + 1 }));
}

function getOrCreateRoom(roomId: string = 'MAIN'): RoomData {
  const cleanId = (roomId || 'MAIN').toUpperCase();
  if (!rooms[cleanId]) {
    rooms[cleanId] = {
      code: cleanId,
      gamePin: generateAlphanumericPin(),
      state: 'LOBBY',
      hostReady: false,
      gameMode: 'TRIVIA',
      currentQuestion: null,
      currentQuestionIndex: -1,
      totalQuestions: BIBLICAL_QUESTION_BANK.length,
      questionStartTime: null,
      roundDurationSeconds: 25,
      activePlayerCount: 0,
      players: [],
      leaderboard: [],
      scores: {},
      usedQuestionIds: [],
      lastResult: null,
      winnerNotice: null,
      countdown: null,
      countdownEndsAt: null,
      category: 'ALL',
      difficulty: 'easy',
      useAiQuestions: false,
      currentSessionId: Date.now().toString(),
    };
  }
  if (!rooms[cleanId].gamePin) {
    rooms[cleanId].gamePin = generateAlphanumericPin();
  }
  syncRoomState(rooms[cleanId]);
  return rooms[cleanId];
}

// Broadcast lightweight message to all room clients
function broadcastToRoom(roomId: string, message: WSMessage) {
  const cleanId = (roomId || 'MAIN').toUpperCase();
  const payloadStr = JSON.stringify(message);
  clients.forEach((info, ws) => {
    if (info.roomId === cleanId && ws.readyState === WebSocket.OPEN) {
      ws.send(payloadStr);
    }
  });
}

// Finalize round winner fairly based on smallest synchronized true typing time
function finalizeRoundWinner(cleanRoomId: string) {
  const adjudication = roomAdjudications[cleanRoomId];
  if (!adjudication) return;
  adjudication.timer = null;

  const room = rooms[cleanRoomId];
  if (!room || room.state !== 'ACTIVE_ROUND' || !room.currentQuestion) {
    adjudication.candidates = [];
    return;
  }

  const candidates = adjudication.candidates;
  if (candidates.length === 0) return;

  // Sort candidates by verified client typing speed (lowest timeTakenMs wins)
  candidates.sort((a, b) => {
    if (a.clientTrueTimeMs !== b.clientTrueTimeMs) {
      return a.clientTrueTimeMs - b.clientTrueTimeMs;
    }
    return a.serverReceivedAt - b.serverReceivedAt;
  });

  const winnerCandidate = candidates[0];
  const { playerId, deviceName, answerText, clientTrueTimeMs } = winnerCandidate;

  if (!room.scores) room.scores = {};
  const currentScore = room.scores[playerId]?.score || 0;
  const currentWins = room.scores[playerId]?.wins || 0;
  const newScore = currentScore + 1;
  const newWins = currentWins + 1;

  room.scores[playerId] = {
    deviceName: deviceName || 'Smartphone',
    score: newScore,
    wins: newWins,
    lastWinAt: Date.now(),
  };

  syncRoomState(room);

  // Transition room state to ROUND_OVER
  room.state = 'ROUND_OVER';
  const winnerData = {
    id: playerId,
    deviceName: deviceName || 'Smartphone',
    timeTakenMs: clientTrueTimeMs,
    answerText,
    score: newScore,
    wins: newWins,
  };

  room.winnerNotice = {
    winner: winnerData,
    question: room.currentQuestion,
  };

  room.lastResult = {
    question: room.currentQuestion,
    winner: winnerData,
    submissionsCount: candidates.length,
    timeElapsedMs: clientTrueTimeMs,
  };

  // Broadcast winner to all clients
  broadcastToRoom(cleanRoomId, {
    type: 'ROUND_WINNER',
    payload: {
      room,
      winner: winnerData,
      question: room.currentQuestion,
    },
  });

  // Clear adjudication candidates
  adjudication.candidates = [];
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
        const cleanRoomId = (roomId || 'MAIN').toUpperCase();
        const room = getOrCreateRoom(cleanRoomId);

        switch (type) {
          case 'JOIN_ROOM': {
            const { deviceName = 'Phone Client', isHost = false, gamePin } = payload || {};
            const playerId = senderId || 'p-' + Math.random().toString(36).substring(2, 8);

            let effectiveRoomId = cleanRoomId;
            let targetRoom = rooms[effectiveRoomId];

            // If player connects with gamePin, also check if any active room has this gamePin
            if (!isHost && gamePin) {
              const cleanGamePin = gamePin.toString().trim().toUpperCase();
              if (!targetRoom || targetRoom.gamePin !== cleanGamePin) {
                const foundKey = Object.keys(rooms).find(
                  (k) => rooms[k].gamePin?.toUpperCase() === cleanGamePin
                );
                if (foundKey) {
                  effectiveRoomId = foundKey;
                  targetRoom = rooms[foundKey];
                }
              }
            }

            // If a player tries to join a room that does not have an active host, send error
            if (!isHost && (!targetRoom || !hasActiveHost(effectiveRoomId))) {
              ws.send(
                JSON.stringify({
                  type: 'ERROR',
                  payload: { code: 'INVALID_PIN', message: 'Wrong Game PIN' },
                  roomId: cleanRoomId,
                })
              );
              return;
            }

            // If player is joining and gamePin is required, verify it matches the host room's gamePin
            if (!isHost && targetRoom && targetRoom.gamePin) {
              const cleanGamePin = (gamePin || '').toString().trim().toUpperCase();
              if (cleanGamePin !== targetRoom.gamePin.toUpperCase()) {
                ws.send(
                  JSON.stringify({
                    type: 'ERROR',
                    payload: { code: 'INVALID_PIN', message: 'Wrong Game PIN' },
                    roomId: effectiveRoomId,
                  })
                );
                return;
              }
            }

            // Clean up any stale prior connection for the exact same socket, host, or player in this room
            clients.forEach((existingInfo, existingWs) => {
              if (
                existingWs !== ws &&
                existingInfo.roomId === effectiveRoomId &&
                ((isHost && existingInfo.isHost) || (!isHost && !existingInfo.isHost && existingInfo.playerId === playerId))
              ) {
                try {
                  existingWs.close(1000, 'SUPERSEDED');
                } catch (e) {}
                clients.delete(existingWs);
              }
            });

            const activeRoom = targetRoom || room;
            clients.set(ws, { roomId: effectiveRoomId, playerId, deviceName, isHost });
            syncRoomState(activeRoom);

            // Send confirmation & full room state back to joining client
            ws.send(
              JSON.stringify({
                type: 'ROOM_STATE',
                payload: activeRoom,
                senderId: playerId,
              })
            );

            // Broadcast updated active count and player list to all devices in the room
            broadcastToRoom(effectiveRoomId, {
              type: 'ROOM_STATE',
              payload: activeRoom,
            });
            break;
          }

          case 'HOST_READY': {
            const mode = room.gameMode || 'TRIVIA';
            const usedList = room.usedQuestionIds || [];
            const { question, nextIndex } = getQuestionForMode(
              mode,
              room.category || 'ALL',
              room.difficulty || 'easy',
              room.currentQuestion?.id,
              usedList
            );

            room.hostReady = true;
            room.state = 'COUNTDOWN';
            room.currentQuestion = question;
            room.currentQuestionIndex = nextIndex;
            room.usedQuestionIds = [...usedList, question.id];
            room.winnerNotice = null;
            room.lastResult = null;
            room.countdown = 'READY';

            const countdownEndsAt = Date.now() + 4200;
            room.countdownEndsAt = countdownEndsAt;

            broadcastToRoom(cleanRoomId, {
              type: 'ROOM_STATE',
              payload: room,
            });

            // Countdown sequence
            let count = 3;
            const timer = setInterval(() => {
              if (room.state !== 'COUNTDOWN') {
                clearInterval(timer);
                return;
              }

              if (count > 0) {
                room.countdown = count;
                broadcastToRoom(cleanRoomId, {
                  type: 'ROOM_STATE',
                  payload: room,
                });
                count--;
              } else {
                clearInterval(timer);
                room.state = 'ACTIVE_ROUND';
                room.countdown = null;
                room.countdownEndsAt = null;
                room.questionStartTime = Date.now();
                broadcastToRoom(cleanRoomId, {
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

            const { answerText, playerId, deviceName, clientTrueTimeMs } = payload || {};
            const isCorrect = checkAnswer(answerText, room.currentQuestion.acceptedAnswers);
            const serverNow = Date.now();
            const rawServerElapsed = serverNow - room.questionStartTime;

            // Compute validated reaction time:
            // If client sent an offset-synchronized clientTrueTimeMs, sanity-check it against server bounds.
            let adjudicatedTimeMs = rawServerElapsed;
            if (
              typeof clientTrueTimeMs === 'number' &&
              clientTrueTimeMs > 200 &&
              clientTrueTimeMs <= rawServerElapsed + 150
            ) {
              adjudicatedTimeMs = Math.round(clientTrueTimeMs);
            }

            if (!isCorrect) {
              // Send wrong feedback to this phone
              ws.send(
                JSON.stringify({
                  type: 'ANSWER_RESULT',
                  payload: { isCorrect: false, answerText },
                })
              );
              return;
            }

            // Correct answer received!
            const currentQId = room.currentQuestion.id;
            if (!roomAdjudications[cleanRoomId] || roomAdjudications[cleanRoomId].roundQuestionId !== currentQId) {
              roomAdjudications[cleanRoomId] = {
                timer: null,
                candidates: [],
                roundQuestionId: currentQId,
              };
            }

            const adjudication = roomAdjudications[cleanRoomId];
            adjudication.candidates.push({
              playerId,
              deviceName: deviceName || 'Smartphone',
              answerText,
              clientTrueTimeMs: adjudicatedTimeMs,
              serverReceivedAt: serverNow,
              ws,
            });

            // If a window is already open, collect additional submissions during the fair window
            if (adjudication.timer) {
              return;
            }

            // Open a 280ms fair arrival grace window to collect any simultaneous/near-simultaneous correct submissions
            adjudication.timer = setTimeout(() => {
              finalizeRoundWinner(cleanRoomId);
            }, 280);
            break;
          }

          case 'NEXT_ROUND': {
            const { category, difficulty, useAiQuestions, targetMode } = payload || {};
            if (targetMode) room.gameMode = targetMode as GameMode;
            if (category) room.category = category as Category;
            if (difficulty) room.difficulty = difficulty as Difficulty;
            if (useAiQuestions !== undefined) room.useAiQuestions = useAiQuestions;

            const mode = room.gameMode || 'TRIVIA';
            const usedList = room.usedQuestionIds || [];
            const { question, nextIndex } = getQuestionForMode(
              mode,
              room.category || 'ALL',
              room.difficulty || 'easy',
              room.currentQuestion?.id,
              usedList
            );

            room.state = 'COUNTDOWN';
            room.currentQuestion = question;
            room.currentQuestionIndex = nextIndex;
            room.usedQuestionIds = [...usedList, question.id];
            room.winnerNotice = null;
            room.lastResult = null;
            room.countdown = 'READY';

            const countdownEndsAt = Date.now() + 4200;
            room.countdownEndsAt = countdownEndsAt;

            broadcastToRoom(cleanRoomId, {
              type: 'ROOM_STATE',
              payload: room,
            });

            let count = 3;
            const timer = setInterval(() => {
              if (room.state !== 'COUNTDOWN') {
                clearInterval(timer);
                return;
              }

              if (count > 0) {
                room.countdown = count;
                broadcastToRoom(cleanRoomId, {
                  type: 'ROOM_STATE',
                  payload: room,
                });
                count--;
              } else {
                clearInterval(timer);
                room.state = 'ACTIVE_ROUND';
                room.countdown = null;
                room.countdownEndsAt = null;
                room.questionStartTime = Date.now();
                broadcastToRoom(cleanRoomId, {
                  type: 'ROOM_STATE',
                  payload: room,
                });
              }
            }, 1000);
            break;
          }

          case 'SET_GAME_MODE': {
            const { mode } = payload || {};
            if (mode) {
              room.gameMode = mode as GameMode;
              broadcastToRoom(cleanRoomId, {
                type: 'ROOM_STATE',
                payload: room,
              });
            }
            break;
          }

          case 'SKIP_TO_MODES': {
            room.state = 'MODE_SELECT';
            room.hostReady = false;
            room.currentQuestion = null;
            room.currentQuestionIndex = -1;
            room.winnerNotice = null;
            room.lastResult = null;
            room.countdown = null;
            broadcastToRoom(cleanRoomId, {
              type: 'ROOM_STATE',
              payload: room,
            });
            break;
          }

          case 'RESET_GAME': {
            // Send DISCONNECT signal to all connected phone clients so they do not auto-reconnect
            clients.forEach((info, clientWs) => {
              if (info.roomId === cleanRoomId && !info.isHost) {
                try {
                  clientWs.send(
                    JSON.stringify({
                      type: 'DISCONNECT',
                      payload: { reason: 'GAME_RESET' },
                    })
                  );
                  clientWs.close(1000, 'GAME_RESET');
                } catch (e) {}
                clients.delete(clientWs);
              }
            });

            room.state = 'LOBBY';
            room.gamePin = generateAlphanumericPin();
            room.hostReady = false;
            room.currentQuestion = null;
            room.currentQuestionIndex = -1;
            room.winnerNotice = null;
            room.lastResult = null;
            room.countdown = null;
            room.scores = {};
            room.usedQuestionIds = [];
            room.currentSessionId = Date.now().toString();
            syncRoomState(room);

            broadcastToRoom(cleanRoomId, {
              type: 'ROOM_STATE',
              payload: room,
            });
            break;
          }

          case 'UPDATE_DEVICE_NAME': {
            const { newDeviceName } = payload || {};
            const info = clients.get(ws);
            if (info && newDeviceName) {
              info.deviceName = newDeviceName;
              syncRoomState(room);
              broadcastToRoom(cleanRoomId, {
                type: 'ROOM_STATE',
                payload: room,
              });
            }
            break;
          }

          case 'PING': {
            const { clientTimestamp } = payload || {};
            ws.send(
              JSON.stringify({
                type: 'PONG',
                payload: {
                  clientTimestamp: clientTimestamp || null,
                  serverTimestamp: Date.now(),
                },
              })
            );
            break;
          }
        }
      } catch (e) {
        console.error('WS message error:', e);
      }
    });

    ws.on('close', () => {
      const info = clients.get(ws);
      if (info) {
        const cleanRoomId = info.roomId;
        const room = rooms[cleanRoomId];
        clients.delete(ws);
        if (room) {
          syncRoomState(room);
          broadcastToRoom(cleanRoomId, {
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
    console.log(`Kahoot-style live game server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

