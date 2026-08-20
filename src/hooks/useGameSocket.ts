import { useEffect, useRef, useState, useCallback } from 'react';
import {
  doc,
  setDoc,
  getDoc,
  onSnapshot,
  collection,
  deleteDoc,
  getDocs,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { RoomData, TriviaQuestion, PlayerInfo, Category, Difficulty, GameMode } from '../types';
import { BIBLICAL_QUESTION_BANK } from '../data/biblicalQuestions';
import { getQuestionForMode } from '../data/allGameModes';
import { checkAnswer } from '../utils/answerChecker';
import { sounds } from '../utils/soundEffects';

/**
 * Auto-detect phone native device name from browser userAgent or stored code.
 * E.g., "iPhone #4812", "Samsung Galaxy #9012", "Android Phone #3104"
 */
export function getPhoneDeviceName(): string {
  if (typeof window === 'undefined') return 'Smartphone';

  const customName = localStorage.getItem('bt_device_name');
  if (customName && customName.trim()) {
    return customName.trim();
  }

  const ua = navigator.userAgent;
  let deviceType = 'Phone';
  if (/iPhone/i.test(ua)) deviceType = 'iPhone';
  else if (/iPad/i.test(ua)) deviceType = 'iPad';
  else if (/Pixel/i.test(ua)) deviceType = 'Google Pixel';
  else if (/Samsung/i.test(ua)) deviceType = 'Samsung Galaxy';
  else if (/Android/i.test(ua)) deviceType = 'Android Phone';
  else if (/Macintosh/i.test(ua)) deviceType = 'Macbook';
  else if (/Windows/i.test(ua)) deviceType = 'Windows PC';

  let storedId = sessionStorage.getItem('bt_tab_device_code');
  if (!storedId) {
    storedId = Math.floor(1000 + Math.random() * 9000).toString();
    sessionStorage.setItem('bt_tab_device_code', storedId);
  }

  return `${deviceType} #${storedId}`;
}

export function getTabPlayerId(): string {
  if (typeof window === 'undefined') return 'p-server';
  let pid = sessionStorage.getItem('bt_tab_player_id');
  if (!pid) {
    pid = 'p-' + Math.random().toString(36).substring(2, 9);
    sessionStorage.setItem('bt_tab_player_id', pid);
  }
  return pid;
}

export interface UseGameSocketProps {
  roomId?: string;
  isHost?: boolean;
  deviceName?: string;
}

export function useGameSocket({
  roomId = 'MAIN',
  isHost = false,
  deviceName: initialDeviceName,
}: UseGameSocketProps) {
  const [connected, setConnected] = useState<boolean>(true);
  const [roomState, setRoomState] = useState<RoomData | null>(null);
  const [myPlayerId, setMyPlayerId] = useState<string>(() => getTabPlayerId());
  const [currentDeviceName, setCurrentDeviceName] = useState<string>(
    () => initialDeviceName || getPhoneDeviceName()
  );
  const [countdown, setCountdown] = useState<number | string | null>(null);
  const [lastAnswerStatus, setLastAnswerStatus] = useState<{ isCorrect: boolean; answerText?: string } | null>(null);
  const [winnerNotice, setWinnerNotice] = useState<{
    winner: { id: string; deviceName: string; timeTakenMs: number; answerText: string };
    question: TriviaQuestion;
  } | null>(null);

  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isResolvingWinnerRef = useRef<boolean>(false);
  const lastResolvedQuestionIdRef = useRef<string | null>(null);
  const roomScoresRef = useRef<Record<string, { deviceName: string; score: number; wins: number; lastWinAt?: number }>>({});
  const lastTickSecRef = useRef<number | null>(null);

  // Player Lifecycle & Active Heartbeat
  useEffect(() => {
    if (isHost || !myPlayerId) return;

    const playerRef = doc(db, 'rooms', roomId, 'players', myPlayerId);

    // Initial Registration
    setDoc(playerRef, {
      id: myPlayerId,
      deviceName: currentDeviceName,
      joinedAt: Date.now(),
      lastActive: Date.now(),
    }, { merge: true }).catch(console.error);

    // Active Heartbeat every 4 seconds
    const heartbeat = setInterval(() => {
      setDoc(playerRef, {
        id: myPlayerId,
        deviceName: currentDeviceName,
        lastActive: Date.now(),
      }, { merge: true }).catch(console.error);
    }, 4000);

    // Cleanup on tab close/unload
    const handleLeave = () => {
      try {
        sessionStorage.removeItem('connected_via_qr');
        sessionStorage.removeItem('room_session_id');
      } catch (e) {}
      deleteDoc(playerRef).catch(() => {});
    };

    window.addEventListener('beforeunload', handleLeave);
    window.addEventListener('pagehide', handleLeave);

    return () => {
      clearInterval(heartbeat);
      window.removeEventListener('beforeunload', handleLeave);
      window.removeEventListener('pagehide', handleLeave);
      deleteDoc(playerRef).catch(() => {});
    };
  }, [roomId, isHost, myPlayerId, currentDeviceName]);

  // Main Room Document Listener
  useEffect(() => {
    const roomRef = doc(db, 'rooms', roomId);

    const unsubRoom = onSnapshot(roomRef, (docSnap) => {
      setConnected(true);
      if (docSnap.exists()) {
        const data = docSnap.data() as any;
        setRoomState(data as RoomData);

        if (data.scores) {
          roomScoresRef.current = data.scores;
        }

        // When host presses Home (resetGame), currentSessionId changes
        if (!isHost) {
          const storedSession = typeof window !== 'undefined' ? sessionStorage.getItem('room_session_id') : null;
          if (data.currentSessionId) {
            if (!storedSession) {
              sessionStorage.setItem('room_session_id', data.currentSessionId);
            } else if (storedSession !== data.currentSessionId) {
              // The host clicked home and invalidated this session! Clear QR connection and force rescan
              sessionStorage.removeItem('connected_via_qr');
              sessionStorage.removeItem('room_session_id');
              window.location.href = window.location.pathname + '?mode=player';
            }
          }
        }

        if (data.state === 'COUNTDOWN' && data.countdownEndsAt) {
          const remainingMs = data.countdownEndsAt - Date.now();
          if (remainingMs > 3000) {
            setCountdown('READY');
          } else {
            const rem = Math.max(1, Math.ceil(remainingMs / 1000));
            setCountdown(rem);
          }
        } else if (typeof data.countdown === 'number' || typeof data.countdown === 'string') {
          setCountdown(data.countdown);
        } else {
          setCountdown(null);
        }

        if (data.winnerNotice) {
          setWinnerNotice(data.winnerNotice);
        } else {
          setWinnerNotice(null);
        }

        if (data.state === 'LOBBY' || data.state === 'COUNTDOWN' || data.state === 'ACTIVE_ROUND') {
          setLastAnswerStatus(null);
        }
      } else if (isHost) {
        // Initialize room if document doesn't exist yet
        const initialRoom: RoomData = {
          code: roomId,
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
          scores: {},
          leaderboard: [],
          lastResult: null,
          category: 'ALL',
          difficulty: 'easy',
          useAiQuestions: false,
          usedQuestionIds: [],
        };
        setDoc(roomRef, initialRoom).catch(console.error);
      }
    }, (error) => {
      console.error('Firestore room listener error:', error);
      setConnected(false);
    });

    return () => {
      unsubRoom();
    };
  }, [roomId, isHost]);

  // Real-time Synchronized Countdown Tick (Phones receive input bar at 0ms; Big Screen counts down 3..2..1)
  useEffect(() => {
    if (roomState?.state !== 'COUNTDOWN') {
      lastTickSecRef.current = null;
      return;
    }

    const endsAt = roomState.countdownEndsAt || (Date.now() + 4200);

    const tick = () => {
      const remainingMs = endsAt - Date.now();
      if (remainingMs > 3000) {
        setCountdown('READY');
      } else if (remainingMs > 0) {
        const remainingSec = Math.max(1, Math.ceil(remainingMs / 1000));
        setCountdown(remainingSec);
        if (lastTickSecRef.current !== remainingSec) {
          lastTickSecRef.current = remainingSec;
          sounds.playTick();
        }
      } else {
        setCountdown(null);
      }
    };

    tick();
    const interval = setInterval(tick, 100);

    return () => {
      clearInterval(interval);
    };
  }, [roomState?.state, roomState?.countdownEndsAt]);

    // Players Snapshot Listener with Stale Cleanup & Persistent Score Sync
  useEffect(() => {
    const playersCol = collection(db, 'rooms', roomId, 'players');
    const unsubPlayers = onSnapshot(
      playersCol,
      (snapshot) => {
        const now = Date.now();
        const activePlayers: PlayerInfo[] = [];
        const staleDocRefs: any[] = [];

        snapshot.forEach((pDoc) => {
          const pData = pDoc.data();
          const lastActive = pData.lastActive || pData.joinedAt || 0;
          const isFresh = (now - lastActive) < 12000; // Active within last 12s

          if (isFresh && pData.id && pData.deviceName) {
            const persistedScore = roomScoresRef.current[pData.id]?.score || 0;
            const persistedWins = roomScoresRef.current[pData.id]?.wins || 0;
            activePlayers.push({
              id: pData.id,
              deviceName: pData.deviceName,
              score: persistedScore,
              wins: persistedWins,
              joinedAt: pData.joinedAt || 0,
            });
          } else if (isHost && !isFresh) {
            staleDocRefs.push(pDoc.ref);
          }
        });

        // Sort players by score descending for real-time leaderboard
        const sortedLeaderboard = [...activePlayers]
          .sort((a, b) => {
            if ((b.score || 0) !== (a.score || 0)) {
              return (b.score || 0) - (a.score || 0);
            }
            return (a.joinedAt || 0) - (b.joinedAt || 0);
          })
          .map((p, idx) => ({ ...p, rank: idx + 1 }));

        // Cleanup stale documents in background if host
        if (isHost && staleDocRefs.length > 0) {
          staleDocRefs.forEach((ref) => {
            deleteDoc(ref).catch(() => {});
          });
        }

        if (isHost) {
          const roomRef = doc(db, 'rooms', roomId);
          setDoc(
            roomRef,
            {
              activePlayerCount: activePlayers.length,
              players: sortedLeaderboard,
              leaderboard: sortedLeaderboard,
            },
            { merge: true }
          ).catch(console.error);
        }
      },
      (error) => {
        console.warn('Players listener notice (reconnecting):', error?.message || error);
      }
    );

    return () => {
      unsubPlayers();
    };
  }, [roomId, isHost]);

  // Answer Results Listener for non-host players
  useEffect(() => {
    if (isHost || !myPlayerId) return;

    const resultRef = doc(db, 'rooms', roomId, 'answer_results', myPlayerId);
    const unsubResult = onSnapshot(
      resultRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const res = docSnap.data();
          setLastAnswerStatus({ isCorrect: res.isCorrect, answerText: res.answerText });
        }
      },
      (error) => {
        console.warn('Answer results listener notice (reconnecting):', error?.message || error);
      }
    );

    return () => {
      unsubResult();
    };
  }, [roomId, isHost, myPlayerId]);

  // Submissions Listener for Host (Strict Atomic Single Winner Resolution)
  useEffect(() => {
    if (!isHost) return;

    const subsCol = collection(db, 'rooms', roomId, 'submissions');
    const unsubSubs = onSnapshot(
      subsCol,
      async (snapshot) => {
        if (snapshot.empty) return;
        if (isResolvingWinnerRef.current) return; // Mutex lock prevents multiple winners

        const roomRef = doc(db, 'rooms', roomId);
        const roomSnap = await getDoc(roomRef).catch(() => null);
        if (!roomSnap || !roomSnap.exists()) return;
        const currentRoom = roomSnap.data() as RoomData;

        if (currentRoom.state !== 'ACTIVE_ROUND' || !currentRoom.currentQuestion) return;
        if (lastResolvedQuestionIdRef.current === currentRoom.currentQuestion.id) return;

        // Sort submissions chronologically: earliest submission wins
        const sortedDocs = [...snapshot.docs].sort((a, b) => {
          const tA = a.data().submittedAt || 0;
          const tB = b.data().submittedAt || 0;
          return tA - tB;
        });

        let winningSub: any = null;
        for (const subDoc of sortedDocs) {
          const sub = subDoc.data();
          const isCorrect = checkAnswer(sub.answerText, currentRoom.currentQuestion.acceptedAnswers || []);

          if (isCorrect) {
            winningSub = sub;
            break; // First correct answer wins immediately!
          }
        }

        if (winningSub) {
          // Lock immediately to block any concurrent snapshot ticks
          isResolvingWinnerRef.current = true;
          lastResolvedQuestionIdRef.current = currentRoom.currentQuestion.id;

          const timeTakenMs = Math.max(150, Date.now() - (currentRoom.questionStartTime || Date.now()));

          // Update persistent scores map
          const updatedScores: Record<string, { deviceName: string; score: number; wins: number; lastWinAt?: number }> = {
            ...(currentRoom.scores || {}),
          };
          const prevPlayerScore = updatedScores[winningSub.playerId]?.score || 0;
          const prevPlayerWins = updatedScores[winningSub.playerId]?.wins || 0;
          const newScore = prevPlayerScore + 1;
          const newWins = prevPlayerWins + 1;

          updatedScores[winningSub.playerId] = {
            deviceName: winningSub.deviceName,
            score: newScore,
            wins: newWins,
            lastWinAt: Date.now(),
          };
          roomScoresRef.current = updatedScores;

          // Build updated sorted leaderboard
          const updatedLeaderboard: PlayerInfo[] = (currentRoom.players || []).map((p) => {
            const pScore = updatedScores[p.id]?.score ?? p.score ?? 0;
            const pWins = updatedScores[p.id]?.wins ?? p.wins ?? 0;
            return {
              ...p,
              score: pScore,
              wins: pWins,
            };
          }).sort((a, b) => (b.score || 0) - (a.score || 0))
            .map((p, idx) => ({ ...p, rank: idx + 1 }));

          const winner = {
            id: winningSub.playerId,
            deviceName: winningSub.deviceName,
            timeTakenMs,
            answerText: winningSub.answerText,
            score: newScore,
            wins: newWins,
          };
          const winnerNotice = {
            winner,
            question: currentRoom.currentQuestion,
          };
          const lastResult = {
            question: currentRoom.currentQuestion,
            winner,
            submissionsCount: snapshot.docs.length,
            timeElapsedMs: timeTakenMs,
          };

          // Mark round over atomically with single winner & updated leaderboard
          await setDoc(roomRef, {
            state: 'ROUND_OVER',
            winnerNotice,
            lastResult,
            scores: updatedScores,
            players: updatedLeaderboard,
            leaderboard: updatedLeaderboard,
            countdown: null,
          }, { merge: true }).catch(console.error);

          sounds.playVictoryFanfare();

          // Broadcast individual answer results to players
          for (const subDoc of snapshot.docs) {
            const sub = subDoc.data();
            const isWinningPlayer = sub.playerId === winningSub.playerId;
            setDoc(doc(db, 'rooms', roomId, 'answer_results', sub.playerId), {
              isCorrect: isWinningPlayer,
              answerText: sub.answerText,
              isWinner: isWinningPlayer,
              timestamp: Date.now(),
            }).catch(() => {});
          }

          // Clean up submissions collection in background
          try {
            const batch = writeBatch(db);
            snapshot.docs.forEach((d) => batch.delete(d.ref));
            await batch.commit();
          } catch (e) {
            console.error('Error clearing submissions:', e);
          }
        } else {
          // No winning answer yet in this batch - notify incorrect players and clear their submissions
          for (const subDoc of snapshot.docs) {
            const sub = subDoc.data();
            await setDoc(doc(db, 'rooms', roomId, 'answer_results', sub.playerId), {
              isCorrect: false,
              answerText: sub.answerText,
              isWinner: false,
              timestamp: Date.now(),
            }).catch(console.error);

            await deleteDoc(subDoc.ref).catch(console.error);
          }
        }
      },
      (error) => {
        console.warn('Submissions listener notice (reconnecting):', error?.message || error);
      }
    );

    return () => {
      unsubSubs();
    };
  }, [roomId, isHost]);

  // Host Action: Select / Change Game Mode
  const setGameMode = useCallback(
    async (newMode: GameMode) => {
      if (!isHost) return;
      const roomRef = doc(db, 'rooms', roomId);
      await setDoc(roomRef, { gameMode: newMode }, { merge: true }).catch(console.error);
    },
    [roomId, isHost]
  );

  // Host Action: Ready / Start Countdown
  const sendHostReady = useCallback(async () => {
    sounds.playReadyChime();
    isResolvingWinnerRef.current = false;
    lastResolvedQuestionIdRef.current = null;
    const roomRef = doc(db, 'rooms', roomId);

    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
    }

    // Parallelize cleanups & room read to eliminate loading lag
    const [roomSnap] = await Promise.all([
      getDoc(roomRef),
      // Clean old artifacts in parallel
      (async () => {
        try {
          const subsSnap = await getDocs(collection(db, 'rooms', roomId, 'submissions'));
          const ansSnap = await getDocs(collection(db, 'rooms', roomId, 'answer_results'));
          const batch = writeBatch(db);
          subsSnap.forEach((d) => batch.delete(d.ref));
          ansSnap.forEach((d) => batch.delete(d.ref));
          await batch.commit();
        } catch (e) {
          console.error('Error clearing old round artifacts:', e);
        }
      })()
    ]);

    const roomData = roomSnap.data() as any;
    const currentMode = roomData?.gameMode || 'TRIVIA';
    const usedList: string[] = roomData?.usedQuestionIds || [];

    const { question, nextIndex } = getQuestionForMode(
      currentMode,
      roomData?.category || 'ALL',
      roomData?.difficulty || 'easy',
      undefined,
      usedList
    );

    const updatedUsedIds = [...usedList, question.id];
    const countdownDuration = 4200;
    const countdownEndsAt = Date.now() + countdownDuration;

    await setDoc(roomRef, {
      state: 'COUNTDOWN',
      hostReady: true,
      countdown: 'READY',
      countdownEndsAt,
      countdownDurationSeconds: 4,
      currentQuestion: question,
      currentQuestionIndex: nextIndex,
      usedQuestionIds: updatedUsedIds,
      winnerNotice: null,
      lastResult: null,
    }, { merge: true });

    const delay = Math.max(100, countdownEndsAt - Date.now());
    countdownIntervalRef.current = setTimeout(async () => {
      isResolvingWinnerRef.current = false;
      await setDoc(roomRef, {
        state: 'ACTIVE_ROUND',
        questionStartTime: Date.now(),
        countdown: null,
        countdownEndsAt: null,
        winnerNotice: null,
      }, { merge: true });
    }, delay);
  }, [roomId]);

  // Host Action: Next Round
  const nextRound = useCallback(
    async (category?: string, difficulty?: string, useAiQuestions?: boolean, targetMode?: GameMode) => {
      const roomRef = doc(db, 'rooms', roomId);

      if (countdownIntervalRef.current) {
        clearTimeout(countdownIntervalRef.current as any);
        clearInterval(countdownIntervalRef.current as any);
      }

      isResolvingWinnerRef.current = false;
      lastResolvedQuestionIdRef.current = null;
      setWinnerNotice(null);
      setLastAnswerStatus(null);

      // Immediately fetch room data while clearing old artifacts in parallel (no blocking lag)
      const [roomSnap] = await Promise.all([
        getDoc(roomRef),
        (async () => {
          try {
            const subsSnap = await getDocs(collection(db, 'rooms', roomId, 'submissions'));
            const answerResultsSnap = await getDocs(collection(db, 'rooms', roomId, 'answer_results'));
            const batch = writeBatch(db);
            subsSnap.forEach((d) => batch.delete(d.ref));
            answerResultsSnap.forEach((d) => batch.delete(d.ref));
            await batch.commit();
          } catch (e) {
            console.error('Error clearing old round artifacts:', e);
          }
        })()
      ]);

      const roomData = roomSnap.data() as any;
      const lastQId = roomData?.currentQuestion?.id;
      const modeToUse = targetMode || roomData?.gameMode || 'TRIVIA';
      const usedList: string[] = roomData?.usedQuestionIds || [];

      const { question, nextIndex } = getQuestionForMode(
        modeToUse,
        category || roomData?.category || 'ALL',
        difficulty || roomData?.difficulty || 'easy',
        lastQId,
        usedList
      );

      const updatedUsedIds = [...usedList, question.id];
      const countdownDuration = 4200;
      const countdownEndsAt = Date.now() + countdownDuration;

      await setDoc(roomRef, {
        state: 'COUNTDOWN',
        countdown: 'READY',
        countdownEndsAt,
        countdownDurationSeconds: 4,
        category: category || roomData?.category || 'ALL',
        difficulty: difficulty || roomData?.difficulty || 'easy',
        gameMode: modeToUse,
        useAiQuestions: !!useAiQuestions,
        currentQuestion: question,
        currentQuestionIndex: nextIndex,
        usedQuestionIds: updatedUsedIds,
        winnerNotice: null,
        lastResult: null,
      }, { merge: true });

      const delay = Math.max(100, countdownEndsAt - Date.now());
      countdownIntervalRef.current = setTimeout(async () => {
        isResolvingWinnerRef.current = false;
        await setDoc(roomRef, {
          state: 'ACTIVE_ROUND',
          questionStartTime: Date.now(),
          countdown: null,
          countdownEndsAt: null,
          winnerNotice: null,
        }, { merge: true });
      }, delay);
    },
    [roomId]
  );

  // Host Action: Reset Game - Clears all connected players and resets room to lobby with 0 phones
  const resetGame = useCallback(async () => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
    }
    isResolvingWinnerRef.current = false;
    lastResolvedQuestionIdRef.current = null;
    roomScoresRef.current = {};

    setWinnerNotice(null);
    setLastAnswerStatus(null);
    setCountdown(null);
    setRoomState((prev) =>
      prev
        ? {
            ...prev,
            state: 'LOBBY',
            countdown: null,
            winnerNotice: null,
            lastResult: null,
            activePlayerCount: 0,
            players: [],
            leaderboard: [],
            scores: {},
            usedQuestionIds: [],
          }
        : null
    );

    const roomRef = doc(db, 'rooms', roomId);
    const newSessionId = Date.now().toString();

    // 1. Delete all registered player documents and subcollections
    try {
      const playersSnap = await getDocs(collection(db, 'rooms', roomId, 'players'));
      const subsSnap = await getDocs(collection(db, 'rooms', roomId, 'submissions'));
      const ansSnap = await getDocs(collection(db, 'rooms', roomId, 'answer_results'));
      const batch = writeBatch(db);
      playersSnap.forEach((pDoc) => batch.delete(pDoc.ref));
      subsSnap.forEach((sDoc) => batch.delete(sDoc.ref));
      ansSnap.forEach((aDoc) => batch.delete(aDoc.ref));
      await batch.commit();
    } catch (e) {
      console.error('Error clearing players on reset:', e);
    }

    // 2. Reset room state to 0 players, clear scores, clear used questions, and update currentSessionId
    await setDoc(roomRef, {
      state: 'LOBBY',
      hostReady: false,
      currentQuestion: null,
      currentQuestionIndex: -1,
      winnerNotice: null,
      lastResult: null,
      countdown: null,
      activePlayerCount: 0,
      players: [],
      leaderboard: [],
      scores: {},
      usedQuestionIds: [],
      currentSessionId: newSessionId,
    }, { merge: true });
  }, [roomId]);

  // Host Action: Skip Round to Modes Selection screen without disconnecting connected players
  const skipToModes = useCallback(async () => {
    if (!isHost) return;
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
    }
    isResolvingWinnerRef.current = false;
    lastResolvedQuestionIdRef.current = null;
    setWinnerNotice(null);
    setLastAnswerStatus(null);
    setCountdown(null);

    const roomRef = doc(db, 'rooms', roomId);

    // Clear submissions and answer results
    try {
      const subsSnap = await getDocs(collection(db, 'rooms', roomId, 'submissions'));
      const ansSnap = await getDocs(collection(db, 'rooms', roomId, 'answer_results'));
      const batch = writeBatch(db);
      subsSnap.forEach((sDoc) => batch.delete(sDoc.ref));
      ansSnap.forEach((aDoc) => batch.delete(aDoc.ref));
      await batch.commit();
    } catch (e) {
      console.error('Error clearing submissions on skip:', e);
    }

    // Set state to MODE_SELECT keeping connected players and session intact
    await setDoc(roomRef, {
      state: 'MODE_SELECT',
      hostReady: false,
      currentQuestion: null,
      currentQuestionIndex: -1,
      winnerNotice: null,
      lastResult: null,
      countdown: null,
    }, { merge: true });
  }, [roomId, isHost]);

  // Player Action: Submit Answer
  const submitAnswer = useCallback(
    async (answerText: string) => {
      if (!myPlayerId) return;
      setLastAnswerStatus(null);
      const subRef = doc(db, 'rooms', roomId, 'submissions', myPlayerId);
      await setDoc(subRef, {
        playerId: myPlayerId,
        deviceName: currentDeviceName,
        answerText,
        submittedAt: Date.now(),
      }).catch(console.error);
    },
    [roomId, myPlayerId, currentDeviceName]
  );

  // Player Action: Update Device Name
  const updateDeviceName = useCallback(
    async (newDeviceName: string) => {
      setCurrentDeviceName(newDeviceName);
      localStorage.setItem('bt_device_name', newDeviceName);

      if (!isHost && myPlayerId) {
        const playerRef = doc(db, 'rooms', roomId, 'players', myPlayerId);
        await setDoc(playerRef, {
          id: myPlayerId,
          deviceName: newDeviceName,
          lastActive: Date.now(),
        }, { merge: true }).catch(console.error);
      }
    },
    [roomId, myPlayerId, isHost]
  );

  const myPlayerInfo = roomState?.players?.find((p) => p.id === myPlayerId);
  const myScore = myPlayerInfo?.score || 0;
  const myRank = myPlayerInfo?.rank;

  return {
    connected,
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
    skipToModes,
    setGameMode,
    updateDeviceName,
  };
}
