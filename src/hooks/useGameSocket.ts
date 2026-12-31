import { useEffect, useRef, useState, useCallback } from 'react';
import { RoomData, TriviaQuestion, PlayerInfo, Category, Difficulty, GameMode, WSMessage } from '../types';
import { BIBLICAL_QUESTION_BANK } from '../data/biblicalQuestions';
import { getQuestionForMode } from '../data/allGameModes';
import { checkAnswer } from '../utils/answerChecker';
import { sounds } from '../utils/soundEffects';
import { getSeenQuestionIds, setSeenQuestionIds, addSeenQuestionIds } from '../utils/questionHistoryCookie';

const PLAYER_SESSION_KEY = 'adept_player_session';

export interface SavedPlayerSession {
  roomCode: string;
  gamePin: string;
  savedAt: number;
}

export function getSavedPlayerSession(): SavedPlayerSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(PLAYER_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.roomCode === 'string' &&
      parsed.roomCode.trim() &&
      typeof parsed.gamePin === 'string' &&
      parsed.gamePin.trim()
    ) {
      return {
        roomCode: parsed.roomCode.trim().toUpperCase(),
        gamePin: parsed.gamePin.trim().toUpperCase(),
        savedAt: typeof parsed.savedAt === 'number' ? parsed.savedAt : Date.now(),
      };
    }
  } catch (e) {}
  return null;
}

export function savePlayerSession(roomCode: string, gamePin: string): void {
  if (typeof window === 'undefined') return;
  const cleanRoom = roomCode.trim().toUpperCase();
  const cleanPin = gamePin.trim().toUpperCase();
  if (!cleanRoom || !cleanPin) return;
  try {
    localStorage.setItem(
      PLAYER_SESSION_KEY,
      JSON.stringify({ roomCode: cleanRoom, gamePin: cleanPin, savedAt: Date.now() })
    );
  } catch (e) {}
}

export function clearSavedPlayerSession(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(PLAYER_SESSION_KEY);
  } catch (e) {}
}

/**
 * Auto-detect phone native device name from browser userAgent or stored code.
 * Persists across reloads and disconnects so reconnecting phones keep their identity.
 */
export function getPhoneDeviceName(): string {
  if (typeof window === 'undefined') return 'Smartphone';

  try {
    const customName = localStorage.getItem('bt_device_name');
    if (customName && customName.trim()) {
      return customName.trim();
    }
  } catch (e) {}

  const ua = navigator.userAgent;
  let deviceType = 'Phone';
  if (/iPhone/i.test(ua)) deviceType = 'iPhone';
  else if (/iPad/i.test(ua)) deviceType = 'iPad';
  else if (/Pixel/i.test(ua)) deviceType = 'Google Pixel';
  else if (/Samsung/i.test(ua)) deviceType = 'Samsung Galaxy';
  else if (/Android/i.test(ua)) deviceType = 'Android Phone';
  else if (/Macintosh/i.test(ua)) deviceType = 'Macbook';
  else if (/Windows/i.test(ua)) deviceType = 'Windows PC';

  let storedId: string | null = null;
  try {
    storedId = localStorage.getItem('bt_device_code') || sessionStorage.getItem('bt_tab_device_code');
    if (!storedId) {
      storedId = Math.floor(1000 + Math.random() * 9000).toString();
    }
    localStorage.setItem('bt_device_code', storedId);
    sessionStorage.setItem('bt_tab_device_code', storedId);
  } catch (e) {
    storedId = storedId || Math.floor(1000 + Math.random() * 9000).toString();
  }

  return `${deviceType} #${storedId}`;
}

export function getTabPlayerId(): string {
  if (typeof window === 'undefined') return 'p-server';
  let pid: string | null = null;
  try {
    pid = localStorage.getItem('bt_player_id') || sessionStorage.getItem('bt_tab_player_id');
    if (!pid) {
      pid = 'p-' + Math.random().toString(36).substring(2, 9);
    }
    localStorage.setItem('bt_player_id', pid);
    sessionStorage.setItem('bt_tab_player_id', pid);
  } catch (e) {
    pid = pid || 'p-' + Math.random().toString(36).substring(2, 9);
  }
  return pid;
}

export interface UseGameSocketProps {
  roomId?: string;
  isHost?: boolean;
  deviceName?: string;
  gamePin?: string;
}

export function useGameSocket({
  roomId = 'MAIN',
  isHost = false,
  deviceName: initialDeviceName,
  gamePin,
}: UseGameSocketProps) {
  const [connected, setConnected] = useState<boolean>(false);
  const [roomState, setRoomState] = useState<RoomData | null>(null);
  const [myPlayerId] = useState<string>(() => getTabPlayerId());
  const [currentDeviceName, setCurrentDeviceName] = useState<string>(
    () => initialDeviceName || getPhoneDeviceName()
  );
  const [countdown, setCountdown] = useState<number | string | null>(null);
  const [lastAnswerStatus, setLastAnswerStatus] = useState<{ isCorrect: boolean; answerText?: string } | null>(null);
  const [winnerNotice, setWinnerNotice] = useState<{
    winner: { id: string; deviceName: string; timeTakenMs: number; answerText: string; score?: number; wins?: number };
    question: TriviaQuestion;
  } | null>(null);

  const [isDeliberatelyDisconnected, setIsDeliberatelyDisconnected] = useState<boolean>(false);
  const [isInvalidPin, setIsInvalidPin] = useState<boolean>(false);
  const [isRoomFull, setIsRoomFull] = useState<boolean>(false);

  const socketRef = useRef<WebSocket | null>(null);
  const transportModeRef = useRef<'ws' | 'http'>('ws');
  const httpClientIdRef = useRef<string>(`c-${Math.random().toString(36).substring(2, 10)}-${Date.now().toString(36)}`);
  const httpAbortRef = useRef<AbortController | null>(null);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wsFallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pongWatchdogRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerConnectRef = useRef<(() => void) | null>(null);
  const isHostRef = useRef<boolean>(isHost);
  const roomIdRef = useRef<string>((roomId || 'MAIN').toUpperCase());
  const gamePinRef = useRef<string | undefined>(gamePin ? gamePin.trim().toUpperCase() : undefined);
  const myPlayerIdRef = useRef<string>(myPlayerId);
  const currentDeviceNameRef = useRef<string>(currentDeviceName);
  const connectedRef = useRef<boolean>(connected);
  const isDeliberatelyDisconnectedRef = useRef<boolean>(false);

  isHostRef.current = isHost;
  myPlayerIdRef.current = myPlayerId;
  currentDeviceNameRef.current = currentDeviceName;
  connectedRef.current = connected;
  isDeliberatelyDisconnectedRef.current = isDeliberatelyDisconnected;

  useEffect(() => {
    if (roomId) {
      roomIdRef.current = roomId.toUpperCase();
    }
  }, [roomId]);

  useEffect(() => {
    if (gamePin && gamePin.trim()) {
      gamePinRef.current = gamePin.trim().toUpperCase();
    }
  }, [gamePin]);

  const handleIncomingMessage = useCallback((data: WSMessage) => {
    switch (data.type) {
      case 'DISCONNECT': {
        setIsDeliberatelyDisconnected(true);
        isDeliberatelyDisconnectedRef.current = true;
        setConnected(false);
        gamePinRef.current = undefined;
        clearSavedPlayerSession();
        try {
          sessionStorage.removeItem('player_room_pin_verified');
        } catch (e) {}
        break;
      }

      case 'ROOM_STATE': {
        const roomData = data.payload as RoomData;
        setRoomState(roomData);
        setConnected(true);
        setIsInvalidPin(false);
        setIsRoomFull(false);

        if (isHostRef.current) {
          if (Array.isArray(roomData.usedQuestionIds) && roomData.usedQuestionIds.length > 0) {
            setSeenQuestionIds(roomData.usedQuestionIds);
          }
          if (roomData.currentQuestion?.id) {
            addSeenQuestionIds([roomData.currentQuestion.id]);
          }
        } else if (roomData.gamePin) {
          const confirmedRoom = (roomData.code || roomIdRef.current || 'MAIN').toUpperCase();
          const confirmedPin = roomData.gamePin.toUpperCase();
          roomIdRef.current = confirmedRoom;
          gamePinRef.current = confirmedPin;
          savePlayerSession(confirmedRoom, confirmedPin);
        }

        if (roomData.countdown !== undefined) {
          setCountdown(roomData.countdown);
        }
        if (roomData.winnerNotice) {
          setWinnerNotice(roomData.winnerNotice);
        } else if (roomData.state === 'ACTIVE_ROUND' || roomData.state === 'COUNTDOWN' || roomData.state === 'LOBBY') {
          setWinnerNotice(null);
          setLastAnswerStatus(null);
        }
        break;
      }

      case 'ROUND_WINNER': {
        const { winner, question, room } = data.payload || {};
        if (winner && question) {
          setWinnerNotice({ winner, question });
          sounds.playVictoryFanfare();
        }
        if (room) {
          setRoomState(room);
          if (isHostRef.current) {
            if (Array.isArray(room.usedQuestionIds) && room.usedQuestionIds.length > 0) {
              setSeenQuestionIds(room.usedQuestionIds);
            }
            if (question?.id) {
              addSeenQuestionIds([question.id]);
            }
          }
        }
        break;
      }

      case 'ANSWER_RESULT': {
        const { isCorrect, answerText } = data.payload || {};
        setLastAnswerStatus({ isCorrect: !!isCorrect, answerText });
        if (!isCorrect) {
          sounds.playWrongBuzzer();
        }
        break;
      }

      case 'ERROR': {
        if (data.payload?.code === 'INVALID_PIN') {
          gamePinRef.current = undefined;
          clearSavedPlayerSession();
          setIsInvalidPin(true);
          setIsRoomFull(false);
          setConnected(false);
        } else if (data.payload?.code === 'ROOM_FULL') {
          setIsRoomFull(true);
          setIsInvalidPin(false);
          setConnected(false);
        }
        break;
      }

      case 'PONG': {
        break;
      }
    }
  }, []);

  const sendViaHttp = useCallback(
    async (msg: WSMessage) => {
      try {
        const res = await fetch('/api/realtime/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          cache: 'no-store',
          body: JSON.stringify({
            clientId: httpClientIdRef.current,
            message: msg,
          }),
        });
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data?.messages)) {
          for (const raw of data.messages) {
            try {
              handleIncomingMessage(typeof raw === 'string' ? JSON.parse(raw) : raw);
            } catch (e) {}
          }
        }
      } catch (e) {
        console.warn('HTTP realtime send warning:', e);
      }
    },
    [handleIncomingMessage]
  );

  // Send message helper (works over WebSocket or automatic HTTPS fallback)
  const sendMessage = useCallback(
    (msg: WSMessage) => {
      if (transportModeRef.current === 'ws' && socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
        socketRef.current.send(JSON.stringify(msg));
        return;
      }
      if (transportModeRef.current === 'http') {
        void sendViaHttp(msg);
      }
    },
    [sendViaHttp]
  );

  // Realtime Connection Management (WebSocket primary + automatic HTTPS long-polling fallback)
  useEffect(() => {
    if (isDeliberatelyDisconnected) return;
    let isMounted = true;
    let wsFailures = 0;

    const buildJoinMessage = (): WSMessage => ({
      type: 'JOIN_ROOM',
      roomId: (roomIdRef.current || 'MAIN').toUpperCase(),
      senderId: myPlayerIdRef.current,
      payload: {
        deviceName: currentDeviceNameRef.current,
        isHost: isHostRef.current,
        gamePin: gamePinRef.current,
        ...(isHostRef.current ? { seenQuestionIds: getSeenQuestionIds() } : {}),
      },
    });

    const startHttpFallback = () => {
      if (!isMounted || isDeliberatelyDisconnectedRef.current || transportModeRef.current === 'http') return;
      transportModeRef.current = 'http';

      if (wsFallbackTimerRef.current) {
        clearTimeout(wsFallbackTimerRef.current);
        wsFallbackTimerRef.current = null;
      }
      if (socketRef.current) {
        try {
          socketRef.current.onclose = null;
          socketRef.current.onerror = null;
          socketRef.current.onmessage = null;
          socketRef.current.onopen = null;
          socketRef.current.close();
        } catch (e) {}
        socketRef.current = null;
      }

      if (isHostRef.current || gamePinRef.current) {
        void sendViaHttp(buildJoinMessage());
      }

      const pollLoop = async () => {
        while (isMounted && !isDeliberatelyDisconnectedRef.current && transportModeRef.current === 'http') {
          const controller = new AbortController();
          httpAbortRef.current = controller;
          try {
            const res = await fetch(
              `/api/realtime/poll?clientId=${encodeURIComponent(httpClientIdRef.current)}`,
              { cache: 'no-store', signal: controller.signal }
            );
            if (!res.ok) {
              setConnected(false);
              await new Promise((r) => setTimeout(r, 1500));
              continue;
            }
            const data = await res.json();
            if (!isMounted) break;

            if (Array.isArray(data?.messages)) {
              for (const raw of data.messages) {
                try {
                  handleIncomingMessage(typeof raw === 'string' ? JSON.parse(raw) : raw);
                } catch (e) {}
              }
            }

            if (data?.closed && !isHostRef.current && isDeliberatelyDisconnectedRef.current) {
              break;
            }

            if (data?.needsRejoin) {
              if (isHostRef.current || gamePinRef.current) {
                await sendViaHttp(buildJoinMessage());
                await new Promise((r) => setTimeout(r, 800));
              } else {
                await new Promise((r) => setTimeout(r, 1500));
              }
            }
          } catch (err: any) {
            if (err?.name === 'AbortError' || !isMounted) break;
            setConnected(false);
            await new Promise((r) => setTimeout(r, 1500));
            if (isMounted && !isDeliberatelyDisconnectedRef.current && (isHostRef.current || gamePinRef.current)) {
              void sendViaHttp(buildJoinMessage());
            }
          }
        }
      };

      void pollLoop();
    };

    const connectWebSocket = () => {
      if (!isMounted || isDeliberatelyDisconnectedRef.current || transportModeRef.current === 'http') return;

      if (typeof WebSocket === 'undefined') {
        startHttpFallback();
        return;
      }

      if (socketRef.current) {
        try {
          socketRef.current.onclose = null;
          socketRef.current.onerror = null;
          socketRef.current.onmessage = null;
          socketRef.current.onopen = null;
          if (
            socketRef.current.readyState === WebSocket.OPEN ||
            socketRef.current.readyState === WebSocket.CONNECTING
          ) {
            socketRef.current.close();
          }
        } catch (e) {}
        socketRef.current = null;
      }

      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/ws`;

      try {
        const ws = new WebSocket(wsUrl);
        socketRef.current = ws;

        // If firewall blocks or hangs WebSocket upgrade, switch seamlessly to HTTPS long-polling
        if (wsFallbackTimerRef.current) {
          clearTimeout(wsFallbackTimerRef.current);
        }
        wsFallbackTimerRef.current = setTimeout(() => {
          if (
            isMounted &&
            transportModeRef.current === 'ws' &&
            ws.readyState !== WebSocket.OPEN &&
            (typeof navigator === 'undefined' || navigator.onLine !== false)
          ) {
            startHttpFallback();
          }
        }, 3500);

        ws.onopen = () => {
          if (!isMounted || isDeliberatelyDisconnectedRef.current || transportModeRef.current !== 'ws') return;
          wsFailures = 0;
          if (wsFallbackTimerRef.current) {
            clearTimeout(wsFallbackTimerRef.current);
            wsFallbackTimerRef.current = null;
          }
          if (isHostRef.current || gamePinRef.current) {
            ws.send(JSON.stringify(buildJoinMessage()));
          }
        };

        ws.onmessage = (event) => {
          if (!isMounted) return;
          if (pongWatchdogRef.current) {
            clearTimeout(pongWatchdogRef.current);
            pongWatchdogRef.current = null;
          }
          try {
            const data: WSMessage = JSON.parse(event.data);
            handleIncomingMessage(data);
          } catch (e) {
            console.error('Error handling WebSocket message:', e);
          }
        };

        ws.onclose = (ev) => {
          if (!isMounted || transportModeRef.current !== 'ws') return;
          if (wsFallbackTimerRef.current) {
            clearTimeout(wsFallbackTimerRef.current);
            wsFallbackTimerRef.current = null;
          }
          if (pongWatchdogRef.current) {
            clearTimeout(pongWatchdogRef.current);
            pongWatchdogRef.current = null;
          }
          setConnected(false);

          // Only non-host player clients should permanently stop reconnecting on GAME_RESET / deliberate disconnect
          const isPlayerKicked =
            !isHostRef.current &&
            (ev.reason === 'GAME_RESET' || isDeliberatelyDisconnectedRef.current);

          if (isPlayerKicked) {
            gamePinRef.current = undefined;
            clearSavedPlayerSession();
            setIsDeliberatelyDisconnected(true);
            isDeliberatelyDisconnectedRef.current = true;
            try {
              sessionStorage.removeItem('player_room_pin_verified');
            } catch (e) {}
            return;
          }

          // While phone is completely offline, keep waiting for connectivity without burning WebSocket fallback retries
          if (typeof navigator !== 'undefined' && navigator.onLine === false) {
            reconnectTimeoutRef.current = setTimeout(connectWebSocket, 2000);
            return;
          }

          wsFailures += 1;
          if (wsFailures >= 2) {
            startHttpFallback();
            return;
          }

          reconnectTimeoutRef.current = setTimeout(connectWebSocket, 1200);
        };

        ws.onerror = (err) => {
          console.warn('WebSocket warning:', err);
          if (ws.readyState === WebSocket.OPEN) {
            ws.close(4000, 'WS_ERROR');
          }
        };
      } catch (e) {
        console.error('Failed to create WebSocket:', e);
        startHttpFallback();
      }
    };

    const verifyOrReconnect = () => {
      if (!isMounted || isDeliberatelyDisconnectedRef.current) return;
      if (!isHostRef.current && !gamePinRef.current) return;

      if (transportModeRef.current === 'http') {
        void sendViaHttp(buildJoinMessage());
        return;
      }

      const ws = socketRef.current;
      if (!ws || ws.readyState === WebSocket.CLOSED || ws.readyState === WebSocket.CLOSING) {
        if (reconnectTimeoutRef.current) {
          clearTimeout(reconnectTimeoutRef.current);
          reconnectTimeoutRef.current = null;
        }
        wsFailures = 0;
        connectWebSocket();
        return;
      }

      if (ws.readyState === WebSocket.OPEN) {
        if (!connectedRef.current) {
          ws.send(JSON.stringify(buildJoinMessage()));
        }
        try {
          ws.send(JSON.stringify({ type: 'PING' }));
          if (pongWatchdogRef.current) {
            clearTimeout(pongWatchdogRef.current);
          }
          pongWatchdogRef.current = setTimeout(() => {
            if (!isMounted || transportModeRef.current !== 'ws') return;
            wsFailures = 0;
            connectWebSocket();
          }, 2500);
        } catch (e) {
          wsFailures = 0;
          connectWebSocket();
        }
      }
    };

    triggerConnectRef.current = verifyOrReconnect;
    transportModeRef.current = 'ws';
    connectWebSocket();

    // Heartbeat ping interval to keep connection alive and detect half-open mobile sockets
    const pingInterval = setInterval(() => {
      if (transportModeRef.current === 'ws' && socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
        try {
          socketRef.current.send(JSON.stringify({ type: 'PING' }));
        } catch (e) {}
      }
    }, 15000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        verifyOrReconnect();
      }
    };

    const handleOnline = () => {
      verifyOrReconnect();
    };

    const handlePageShow = () => {
      verifyOrReconnect();
    };

    const handlePageHide = () => {
      if (transportModeRef.current === 'http' && typeof navigator !== 'undefined' && navigator.sendBeacon) {
        navigator.sendBeacon(
          `/api/realtime/disconnect?clientId=${encodeURIComponent(httpClientIdRef.current)}`
        );
      }
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('pageshow', handlePageShow);
    window.addEventListener('pagehide', handlePageHide);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      isMounted = false;
      triggerConnectRef.current = null;
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('pageshow', handlePageShow);
      window.removeEventListener('pagehide', handlePageHide);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      clearInterval(pingInterval);
      if (wsFallbackTimerRef.current) {
        clearTimeout(wsFallbackTimerRef.current);
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (pongWatchdogRef.current) {
        clearTimeout(pongWatchdogRef.current);
      }
      if (httpAbortRef.current) {
        httpAbortRef.current.abort();
      }
      if (transportModeRef.current === 'http' && typeof navigator !== 'undefined' && navigator.sendBeacon) {
        navigator.sendBeacon(
          `/api/realtime/disconnect?clientId=${encodeURIComponent(httpClientIdRef.current)}`
        );
      }
      if (socketRef.current) {
        socketRef.current.onclose = null;
        socketRef.current.close();
      }
    };
  }, [roomId, isDeliberatelyDisconnected, handleIncomingMessage, sendViaHttp]);

  // Host Action: Select / Change Game Mode
  const setGameMode = useCallback(
    (newMode: GameMode) => {
      if (!isHost) return;
      sendMessage({
        type: 'SET_GAME_MODE',
        roomId: (roomId || 'MAIN').toUpperCase(),
        senderId: myPlayerId,
        payload: { mode: newMode },
      });
    },
    [isHost, roomId, myPlayerId, sendMessage]
  );

  // Host Action: Ready / Start Countdown
  const sendHostReady = useCallback(() => {
    sounds.playReadyChime();
    sendMessage({
      type: 'HOST_READY',
      roomId: (roomId || 'MAIN').toUpperCase(),
      senderId: myPlayerId,
      payload: isHostRef.current ? { seenQuestionIds: getSeenQuestionIds() } : undefined,
    });
  }, [roomId, myPlayerId, sendMessage]);

  // Host Action: Next Round
  const nextRound = useCallback(
    (category?: string, difficulty?: string, useAiQuestions?: boolean, targetMode?: GameMode) => {
      sounds.playReadyChime();
      sendMessage({
        type: 'NEXT_ROUND',
        roomId: (roomId || 'MAIN').toUpperCase(),
        senderId: myPlayerId,
        payload: {
          category,
          difficulty,
          useAiQuestions,
          targetMode,
          ...(isHostRef.current ? { seenQuestionIds: getSeenQuestionIds() } : {}),
        },
      });
    },
    [roomId, myPlayerId, sendMessage]
  );

  // Host Action: Reset Game / Disconnect All Phones
  const resetGame = useCallback(() => {
    setWinnerNotice(null);
    setLastAnswerStatus(null);
    setCountdown(null);
    sendMessage({
      type: 'RESET_GAME',
      roomId: (roomId || 'MAIN').toUpperCase(),
      senderId: myPlayerId,
    });
  }, [roomId, myPlayerId, sendMessage]);

  // Host Action: Skip Round to Modes Selection screen
  const skipToModes = useCallback(() => {
    if (!isHost) return;
    setWinnerNotice(null);
    setLastAnswerStatus(null);
    setCountdown(null);
    sendMessage({
      type: 'SKIP_TO_MODES',
      roomId: (roomId || 'MAIN').toUpperCase(),
      senderId: myPlayerId,
    });
  }, [isHost, roomId, myPlayerId, sendMessage]);

  // Player Action: Submit Answer
  const submitAnswer = useCallback(
    (answerText: string) => {
      if (!myPlayerId) return;
      setLastAnswerStatus(null);
      sendMessage({
        type: 'SUBMIT_ANSWER',
        roomId: (roomIdRef.current || roomId || 'MAIN').toUpperCase(),
        senderId: myPlayerId,
        payload: {
          playerId: myPlayerId,
          deviceName: currentDeviceName,
          answerText,
        },
      });
    },
    [roomId, myPlayerId, currentDeviceName, sendMessage]
  );

  // Player Action: Update Device Name
  const updateDeviceName = useCallback(
    (newDeviceName: string) => {
      setCurrentDeviceName(newDeviceName);
      try {
        localStorage.setItem('bt_device_name', newDeviceName);
      } catch (e) {}

      sendMessage({
        type: 'UPDATE_DEVICE_NAME',
        roomId: (roomIdRef.current || roomId || 'MAIN').toUpperCase(),
        senderId: myPlayerId,
        payload: {
          newDeviceName,
        },
      });
    },
    [roomId, myPlayerId, sendMessage]
  );

  const reconnect = useCallback(
    (newRoomId?: string, enteredPin?: string) => {
      if (newRoomId) {
        roomIdRef.current = newRoomId.toUpperCase();
      }
      if (enteredPin) {
        gamePinRef.current = enteredPin.toUpperCase();
      }
      setIsDeliberatelyDisconnected(false);
      isDeliberatelyDisconnectedRef.current = false;
      setIsInvalidPin(false);
      setIsRoomFull(false);

      const joinMsg: WSMessage = {
        type: 'JOIN_ROOM',
        roomId: (roomIdRef.current || 'MAIN').toUpperCase(),
        senderId: myPlayerIdRef.current,
        payload: {
          deviceName: currentDeviceNameRef.current,
          isHost: isHostRef.current,
          gamePin: gamePinRef.current,
          ...(isHostRef.current ? { seenQuestionIds: getSeenQuestionIds() } : {}),
        },
      };

      if (transportModeRef.current === 'ws' && socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
        socketRef.current.send(JSON.stringify(joinMsg));
      } else if (transportModeRef.current === 'http') {
        void sendViaHttp(joinMsg);
      } else if (triggerConnectRef.current) {
        triggerConnectRef.current();
      }
    },
    [sendViaHttp]
  );

  const clearInvalidPin = useCallback(() => {
    setIsInvalidPin(false);
  }, []);

  const clearRoomFull = useCallback(() => {
    setIsRoomFull(false);
  }, []);

  const myPlayerInfo = roomState?.players?.find((p) => p.id === myPlayerId);
  const myScore = myPlayerInfo?.score || 0;
  const myRank = myPlayerInfo?.rank;

  return {
    connected,
    isDeliberatelyDisconnected,
    isInvalidPin,
    isRoomFull,
    clearInvalidPin,
    clearRoomFull,
    reconnect,
    roomState,
    myPlayerId,
    currentDeviceName,
    myScore,
    myRank,
    countdown,
    lastAnswerStatus,
    winnerNotice,
    sendHostReady,
    submitAnswer,
    nextRound,
    resetGame,
    disconnectAllPhones: resetGame,
    skipToModes,
    setGameMode,
    updateDeviceName,
  };
}
