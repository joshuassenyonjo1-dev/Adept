import express from 'express';
import http from 'http';
import path from 'path';
import fs from 'fs';
import { WebSocketServer, WebSocket } from 'ws';
import { GoogleGenAI } from '@google/genai';
import { BIBLICAL_QUESTION_BANK, getFilteredQuestions } from './src/data/biblicalQuestions';
import { getQuestionForMode } from './src/data/allGameModes';
import { checkAnswer } from './src/utils/answerChecker';
import { RoomData, WSMessage, TriviaQuestion, Category, Difficulty, PlayerInfo, GameMode } from './src/types';

const app = express();
app.set('trust proxy', 1);
app.use(express.json());
const PORT = Number(process.env.PORT) || 3000;

// Initialize Gemini API if key is present
const geminiApiKey = process.env.GEMINI_API_KEY;
const ai = geminiApiKey ? new GoogleGenAI({ apiKey: geminiApiKey }) : null;

// Server In-Memory Room Store (Instant 0-quota Kahoot Engine)
const rooms: Record<string, RoomData> = {};

// Active WebSocket connection registry
const clients: Map<WebSocket, { roomId: string; playerId: string; deviceName: string; isHost: boolean }> = new Map();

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

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', activeRooms: Object.keys(rooms).length });
});

// Clear any previously registered Service Worker from earlier deployments on the same domain
app.get('/sw.js', (_req, res) => {
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Clear-Site-Data', '"cache"');
  res.send(`
self.addEventListener('install', () => {
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => {
        clients.forEach((client) => client.navigate(client.url));
      })
  );
});
`.trim());
});

app.get('/manifest.webmanifest', (_req, res) => {
  res.status(404).end();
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

            const { answerText, playerId, deviceName } = payload;
            const isCorrect = checkAnswer(answerText, room.currentQuestion.acceptedAnswers);
            const timeTakenMs = Date.now() - room.questionStartTime;

            if (isCorrect) {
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

              // Winner! First correct answer wins the round
              room.state = 'ROUND_OVER';
              const winnerData = {
                id: playerId,
                deviceName: deviceName || 'Smartphone',
                timeTakenMs,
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
                submissionsCount: 1,
                timeElapsedMs: timeTakenMs,
              };

              // Broadcast Winner to all room participants instantly
              broadcastToRoom(cleanRoomId, {
                type: 'ROUND_WINNER',
                payload: {
                  room,
                  winner: winnerData,
                  question: room.currentQuestion,
                },
              });
            } else {
              // Send individual wrong feedback to this phone only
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
            ws.send(JSON.stringify({ type: 'PONG' }));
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

  const distPath = path.join(process.cwd(), 'dist');
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    (Boolean(process.argv[1]?.endsWith('server.cjs')) && fs.existsSync(path.join(distPath, 'index.html')));

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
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

