import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trophy,
  Zap,
  Send,
  AlertCircle,
  Smartphone,
  Edit2,
  Check,
  Loader2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  useGameSocket,
  getSavedPlayerSession,
  clearSavedPlayerSession,
} from '../hooks/useGameSocket';
import { getModeInfo } from '../data/allGameModes';
import { getPlayerRoomCode } from '../utils/roomCode';

interface MobilePlayerControllerProps {
  roomCode?: string;
}

export const MobilePlayerController: React.FC<MobilePlayerControllerProps> = ({ roomCode: propRoomCode }) => {
  const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const urlRoom = searchParams?.get('room');
  const [savedSession] = useState(() => getSavedPlayerSession());
  const canAutoResume = Boolean(
    savedSession && (!urlRoom || urlRoom.toUpperCase() === savedSession.roomCode)
  );
  const initialRoom = (
    canAutoResume && savedSession
      ? savedSession.roomCode
      : propRoomCode || urlRoom || getPlayerRoomCode() || 'MAIN'
  ).toUpperCase();
  const initialPin = canAutoResume && savedSession ? savedSession.gamePin : undefined;

  const [activeRoomCode, setActiveRoomCode] = useState<string>(initialRoom);
  const [pinInput, setPinInput] = useState<string>('');
  const [pinVerified, setPinVerified] = useState<boolean>(false);
  const [isAutoResuming, setIsAutoResuming] = useState<boolean>(canAutoResume);
  const [shakeKey, setShakeKey] = useState<number>(0);
  const isAutoResumingRef = useRef<boolean>(canAutoResume);

  useEffect(() => {
    if (propRoomCode && propRoomCode.toUpperCase() !== activeRoomCode && !canAutoResume) {
      setActiveRoomCode(propRoomCode.toUpperCase());
    }
  }, [propRoomCode, activeRoomCode, canAutoResume]);

  const [typedAnswer, setTypedAnswer] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [selectionRange, setSelectionRange] = useState<{ start: number; end: number }>({ start: 0, end: 0 });
  const [editingDeviceName, setEditingDeviceName] = useState(false);
  const [deviceNameInput, setDeviceNameInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const mirrorRef = useRef<HTMLDivElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);
  const manualTapLockUntilRef = useRef<number>(0);
  const pointerDownXRef = useRef<number | null>(null);

  // Sync mobile container height to visualViewport so iOS Safari, Chrome, and Samsung Internet
  // always push the text box and Submit Answer button cleanly above the on-screen keyboard.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateViewportHeight = () => {
      const vv = window.visualViewport;
      const height = vv ? Math.floor(vv.height) : window.innerHeight;
      document.documentElement.style.setProperty('--mobile-vh', `${height}px`);
      if (vv && vv.offsetTop > 0) {
        window.scrollTo(0, 0);
      }
    };

    updateViewportHeight();
    const vv = window.visualViewport;
    if (vv) {
      vv.addEventListener('resize', updateViewportHeight);
      vv.addEventListener('scroll', updateViewportHeight);
    }
    window.addEventListener('resize', updateViewportHeight);

    return () => {
      if (vv) {
        vv.removeEventListener('resize', updateViewportHeight);
        vv.removeEventListener('scroll', updateViewportHeight);
      }
      window.removeEventListener('resize', updateViewportHeight);
      document.documentElement.style.removeProperty('--mobile-vh');
    };
  }, []);

  useEffect(() => {
    const mirror = mirrorRef.current;
    const caret = caretRef.current;
    if (!mirror) return;
    if (caret) {
      const mirrorRect = mirror.getBoundingClientRect();
      const caretRect = caret.getBoundingClientRect();
      if (caretRect.right > mirrorRect.right) {
        mirror.scrollLeft += caretRect.right - mirrorRect.right + 8;
      } else if (caretRect.left < mirrorRect.left) {
        mirror.scrollLeft -= mirrorRect.left - caretRect.left + 8;
      }
    } else {
      mirror.scrollLeft = mirror.scrollWidth;
    }
  }, [typedAnswer, selectionRange, isInputFocused]);

  const placeCaretFromClientX = (clientX: number) => {
    const mirror = mirrorRef.current;
    const input = inputRef.current;
    if (!input) return;

    let targetIdx = typedAnswer.length;
    if (mirror && typedAnswer.length > 0) {
      const charNodes = mirror.querySelectorAll<HTMLElement>('[data-char-idx]');
      targetIdx = charNodes.length;
      for (let i = 0; i < charNodes.length; i++) {
        const rect = charNodes[i].getBoundingClientRect();
        const midpoint = rect.left + rect.width / 2;
        if (clientX < midpoint) {
          targetIdx = i;
          break;
        }
      }
    }

    manualTapLockUntilRef.current = Date.now() + 180;
    setSelectionRange({ start: targetIdx, end: targetIdx });
    input.focus();

    const applySelection = () => {
      try {
        input.setSelectionRange(targetIdx, targetIdx);
      } catch {}
    };
    applySelection();
    requestAnimationFrame(applySelection);
    setTimeout(applySelection, 40);
  };

  const syncSelectionFromInput = (el: HTMLInputElement) => {
    if (Date.now() < manualTapLockUntilRef.current) return;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? start;
    setSelectionRange({ start, end });
  };

  const {
    connected,
    isDeliberatelyDisconnected,
    isInvalidPin,
    isRoomFull,
    clearInvalidPin,
    reconnect,
    roomState,
    myPlayerId,
    currentDeviceName,
    countdown,
    lastAnswerStatus,
    winnerNotice,
    submitAnswer,
    updateDeviceName,
  } = useGameSocket({
    roomId: activeRoomCode,
    isHost: false,
    gamePin: initialPin,
  });

  useEffect(() => {
    setDeviceNameInput(currentDeviceName);
  }, [currentDeviceName]);

  useEffect(() => {
    if (connected && roomState && !isDeliberatelyDisconnected) {
      setPinVerified(true);
      setIsAutoResuming(false);
      isAutoResumingRef.current = false;
    }
  }, [connected, roomState, isDeliberatelyDisconnected]);

  const handleWrongPin = (shouldShake: boolean) => {
    setPinInput('');
    setPinVerified(false);
    setIsAutoResuming(false);
    isAutoResumingRef.current = false;
    clearSavedPlayerSession();
    if (shouldShake) {
      setShakeKey((prev) => prev + 1);
    }
    try {
      sessionStorage.removeItem('player_room_pin_verified');
    } catch (err) {}
  };

  useEffect(() => {
    if (isInvalidPin) {
      const wasSilentAutoResume = isAutoResumingRef.current || pinVerified;
      handleWrongPin(!wasSilentAutoResume);
      clearInvalidPin();
    }
  }, [isInvalidPin, clearInvalidPin, pinVerified]);

  useEffect(() => {
    if (isRoomFull) {
      setIsAutoResuming(false);
      isAutoResumingRef.current = false;
    }
  }, [isRoomFull]);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = pinInput.trim().toUpperCase();
    if (!cleanPin) return;

    reconnect(activeRoomCode, cleanPin);
  };

  const prevQuestionIdRef = useRef<string | undefined>(undefined);


  // Clear typed text ONLY when:
  // 1. A new question starts (question ID or index changes)
  // 2. State changes to a non-playing state (LOBBY, MODE_SELECT, ROUND_OVER, LOADING_NEXT_ROUND)
  // Text typed during COUNTDOWN is carefully PRESERVED when transitioning into ACTIVE_ROUND.
  useEffect(() => {
    const currentQId = roomState?.currentQuestion?.id || (roomState?.currentQuestionIndex !== undefined ? String(roomState.currentQuestionIndex) : undefined);
    const isNewQuestion = currentQId !== undefined && currentQId !== prevQuestionIdRef.current;
    const isNonTypingState =
      roomState?.state === 'LOBBY' ||
      roomState?.state === 'MODE_SELECT' ||
      roomState?.state === 'ROUND_OVER' ||
      roomState?.state === 'LOADING_NEXT_ROUND';

    if (isNewQuestion || isNonTypingState) {
      setTypedAnswer('');
      setSelectionRange({ start: 0, end: 0 });
      if (inputRef.current) {
        inputRef.current.value = '';
      }
      if (currentQId !== undefined) {
        prevQuestionIdRef.current = currentQId;
      }
    }
  }, [
    roomState?.state,
    roomState?.currentQuestionIndex,
    roomState?.currentQuestion?.id,
  ]);

  // Check if current phone is the winner for the currently active/just finished round
  const isWinner = roomState?.state === 'ROUND_OVER' && winnerNotice?.winner?.id === myPlayerId;

  // Confetti burst every 1 second on phone while winning
  useEffect(() => {
    if (!isWinner) {
      confetti.reset();
      return;
    }

    // Immediate initial burst
    confetti({
      particleCount: 80,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#FF6B00', '#FFA500', '#FFFFFF', '#F97316', '#38BDF8', '#34D399'],
    });

    const interval = setInterval(() => {
      confetti({
        particleCount: 60,
        spread: 80,
        origin: { x: 0.2 + Math.random() * 0.6, y: 0.55 },
        colors: ['#FF6B00', '#FFA500', '#FFFFFF', '#F97316', '#38BDF8', '#34D399'],
      });
    }, 1000);

    return () => {
      clearInterval(interval);
      confetti.reset();
    };
  }, [isWinner]);

  const handleSubmitAnswer = (e?: React.SyntheticEvent, customValue?: string) => {
    if (e) e.preventDefault();
    const val = customValue !== undefined ? customValue : typedAnswer;
    if (!val.trim() || (roomState?.state !== 'ACTIVE_ROUND' && roomState?.state !== 'COUNTDOWN') || isSubmitting) return;

    setIsSubmitting(true);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    setTypedAnswer('');
    setSelectionRange({ start: 0, end: 0 });
    const isOrderMode = roomState?.currentQuestion?.mode === 'ORDER';
    submitAnswer(isOrderMode ? val : val.trim());
    setTimeout(() => {
      setIsSubmitting(false);
    }, 300);
  };

  const handleSaveDeviceName = (e: React.FormEvent) => {
    e.preventDefault();
    if (deviceNameInput.trim()) {
      updateDeviceName(deviceNameInput.trim());
      setEditingDeviceName(false);
    }
  };

  const currentMode = roomState?.currentQuestion?.mode || roomState?.gameMode || 'TRIVIA';
  const modeInfo = getModeInfo(currentMode);
  const isWordCount = roomState?.currentQuestion?.mode === 'WORD_COUNT';
  const isEmojiGuess = (roomState?.currentQuestion?.mode === 'EMOJI_GUESS') || (!roomState?.currentQuestion?.mode && currentMode === 'EMOJI_GUESS');
  const isFillInTheBlanks = roomState?.currentQuestion?.mode === 'FILL_IN_THE_BLANKS';
  const isTrueFalse = roomState?.currentQuestion?.mode === 'TRUE_FALSE';
  const isOrder = roomState?.currentQuestion?.mode === 'ORDER';
  const isAutocomplete = roomState?.currentQuestion?.mode === 'AUTOCOMPLETE';
  const isOddOneOut = roomState?.currentQuestion?.mode === 'ODD_ONE_OUT';
  const isUnscramble = roomState?.currentQuestion?.mode === 'UNSCRAMBLE';

  // DISCONNECTED SCREEN: "when the phones are disconnected, there should be a phone screen that says type GAME PIN to reconnect."
  if (isDeliberatelyDisconnected) {
    return (
      <div className="h-[var(--mobile-vh,100dvh)] w-screen bg-black text-white flex flex-col items-center justify-center p-6 select-none overflow-hidden">
        <div className="w-full max-w-sm flex flex-col items-center space-y-5">
          <p className="text-[20px] sm:text-[22px] font-bold text-neutral-300 text-center tracking-tight">
            type GAME PIN to reconnect
          </p>

          <form onSubmit={handlePinSubmit} className="w-full" id="reconnect-pin-form">
            <motion.div
              key={shakeKey}
              initial={{ x: 0 }}
              animate={shakeKey > 0 ? { x: [-10, 10, -6, 6, -3, 3, 0] } : { x: 0 }}
              transition={{ duration: 0.35 }}
              className="relative flex items-center w-full"
            >
              <input
                type="text"
                inputMode="text"
                maxLength={8}
                autoFocus
                id="reconnect-pin-input"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                }}
                placeholder="enter game pin"
                className="w-full bg-neutral-900 border-2 border-orange-500 rounded-2xl px-5 py-4 text-center text-white text-[22px] font-black tracking-widest placeholder:text-neutral-500 placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-inner uppercase"
              />
              {pinInput.trim() && (
                <button
                  type="submit"
                  id="submit-reconnect-pin-button"
                  className="absolute right-3 p-2 text-orange-500 hover:text-orange-400 active:scale-95 transition-all cursor-pointer"
                >
                  <Send className="w-6 h-6 fill-orange-500" />
                </button>
              )}
            </motion.div>
          </form>
          {isRoomFull && (
            <p className="text-[15px] font-bold text-orange-400 text-center">
              Room is full (30/30 phones connected).
            </p>
          )}
        </div>
      </div>
    );
  }

  // AUTO-RECONNECTING WITH SAVED SESSION (avoids flashing PIN prompt when reopening/refreshing)
  if (!pinVerified && isAutoResuming) {
    return (
      <div className="h-[var(--mobile-vh,100dvh)] w-screen bg-black text-white flex flex-col items-center justify-center p-6 select-none overflow-hidden">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
          <p className="text-[18px] font-bold text-neutral-300 tracking-tight">
            Reconnecting...
          </p>
        </div>
      </div>
    );
  }

  // PROMPT AFTER QR SCAN: "Immediately after the QR code is scanned, the phone should bring a prompt for the game pin. Just a text bar (enter game pin). Nothing else, no instruction or anything, just the text bar."
  if (!pinVerified) {
    return (
      <div className="h-[var(--mobile-vh,100dvh)] w-screen bg-black text-white flex flex-col items-center justify-center p-6 select-none overflow-hidden">
        <form onSubmit={handlePinSubmit} className="w-full max-w-sm" id="pin-prompt-form">
          <motion.div
            key={shakeKey}
            initial={{ x: 0 }}
            animate={shakeKey > 0 ? { x: [-10, 10, -6, 6, -3, 3, 0] } : { x: 0 }}
            transition={{ duration: 0.35 }}
            className="relative flex items-center w-full"
          >
            <input
              type="text"
              inputMode="text"
              maxLength={8}
              autoFocus
              id="pin-entry-input"
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
              }}
              placeholder="enter game pin"
              className="w-full bg-neutral-900 border-2 border-orange-500 rounded-2xl px-5 py-4 text-center text-white text-[22px] font-black tracking-widest placeholder:text-neutral-500 placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-inner uppercase"
            />
            {pinInput.trim() && (
              <button
                type="submit"
                id="submit-pin-button"
                className="absolute right-3 p-2 text-orange-500 hover:text-orange-400 active:scale-95 transition-all cursor-pointer"
              >
                <Send className="w-6 h-6 fill-orange-500" />
              </button>
            )}
          </motion.div>
          {isRoomFull && (
            <p className="mt-4 text-[15px] font-bold text-orange-400 text-center">
              Room is full (30/30 phones connected).
            </p>
          )}
        </form>
      </div>
    );
  }

  // WINNER VIEW (When this phone wins!)
  if (isWinner) {
    return (
      <div className="h-[var(--mobile-vh,100dvh)] w-screen bg-black text-white flex flex-col items-center justify-between p-6 relative overflow-hidden select-none">
        {/* Ambient Radial Background Glow */}
        <div className="absolute top-1/2 left-1/2 w-[115vmin] h-[115vmin] rounded-full ambient-glow-winner pointer-events-none" />

        {/* Top Header */}
        <div className="z-10 w-full flex items-center justify-between text-[19px] font-bold text-orange-400">
          <span className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-orange-500" /> WINNER
          </span>
          <span className="text-white text-[18px]">
            {currentDeviceName}
          </span>
        </div>

        {/* Main Winner Showcase */}
        <div className="z-10 my-auto text-center flex flex-col items-center max-w-sm">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="mb-4"
          >
            <Trophy className="w-24 h-24 text-orange-500 drop-shadow-[0_0_25px_rgba(249,115,22,0.9)]" />
          </motion.div>

          <div>
            <h1 className="text-[34px] font-extrabold tracking-tight text-white drop-shadow-lg leading-tight">
              YOU WON THIS ROUND!
            </h1>
            <p className="text-neutral-300 text-[19px] font-semibold mt-2">
              Answer: <span className="text-orange-400 font-bold">{winnerNotice?.winner?.answerText}</span>
            </p>
          </div>

          {winnerNotice?.winner?.timeTakenMs && (
            <div className="mt-4 flex items-center justify-center gap-1.5 text-neutral-300 font-bold text-[18px]">
              <Zap className="w-5 h-5 text-orange-500 fill-orange-500" />
              <span>{(winnerNotice.winner.timeTakenMs / 1000).toFixed(2)}s</span>
            </div>
          )}
        </div>

        <div className="z-10 w-full text-center">
          <p className="text-[16px] text-neutral-400 font-medium">
            Look at the Big Screen for next round
          </p>
        </div>
      </div>
    );
  }

  // STANDARD PHONE CONTROLLER VIEW
  return (
    <div className="h-[var(--mobile-vh,100dvh)] w-screen bg-black text-white flex flex-col justify-between p-5 select-none overflow-y-auto">
      {/* Top Header */}
      <header className="flex items-center justify-between py-2 border-b border-neutral-900 mb-2 shrink-0">
        <div className="flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-orange-500 shrink-0" />
          {editingDeviceName ? (
            <form onSubmit={handleSaveDeviceName} className="flex items-center gap-1.5">
              <input
                type="text"
                value={deviceNameInput}
                onChange={(e) => setDeviceNameInput(e.target.value)}
                className="bg-neutral-900 border border-orange-500 text-white text-[14px] px-2 py-0.5 rounded focus:outline-none w-32 font-bold"
                maxLength={24}
              />
              <button type="submit" className="p-1 text-orange-400 hover:text-white cursor-pointer">
                <Check className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-1.5">
              <span className="text-[16px] font-bold text-white truncate max-w-[120px]">
                {currentDeviceName}
              </span>
              <button
                type="button"
                onClick={() => setEditingDeviceName(true)}
                className="text-neutral-400 hover:text-orange-400 p-0.5 cursor-pointer"
                title="Edit Device Name"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Mode Indicator */}
        <div className="flex items-center gap-2.5">
          <span className="text-[14px] font-extrabold text-neutral-400">
            {modeInfo.name}
          </span>
          <span className={`w-2.5 h-2.5 rounded-full ${connected ? 'bg-orange-500' : 'bg-red-500'}`} />
        </div>
      </header>

      {/* Main Interactive View */}
      <main className="flex-1 flex flex-col justify-center my-auto max-w-md w-full mx-auto py-2">
        {/* LOADING NEXT ROUND */}
        {roomState?.state === 'LOADING_NEXT_ROUND' && (
          <div className="text-center py-6 space-y-4">
            <Loader2 className="w-14 h-14 text-orange-500 animate-spin mx-auto" />
            <h3 className="text-[25px] font-extrabold text-white">Starting Next Round...</h3>
            <p className="text-[18px] text-neutral-400">Get ready to type!</p>
          </div>
        )}

        {/* MODE SELECT WAITING VIEW */}
        {roomState?.state === 'MODE_SELECT' && (
          <div className="text-center py-6">
            <p className="text-[20px] text-neutral-300 font-semibold leading-relaxed">
              Host is picking a game mode on the Big Screen.
            </p>
          </div>
        )}

        {/* LOBBY / WAITING / DEFAULT STATE */}
        {(!roomState?.state || roomState?.state === 'LOBBY' || roomState?.state === 'IDLE') && (
          <div className="text-center py-6 space-y-4">
            <Trophy className="w-16 h-16 text-orange-500 mx-auto mb-2 animate-pulse" />
            <h3 className="text-[26px] font-extrabold text-white">Connected to Game!</h3>
            <p className="text-[18px] text-neutral-400 font-medium">
              Look at the Big Screen for the start signal.
            </p>
          </div>
        )}

        {/* COUNTDOWN & ACTIVE ROUND - Phone acts as answering controller (Question is exclusively on Big Screen) */}
        {(roomState?.state === 'COUNTDOWN' || roomState?.state === 'ACTIVE_ROUND') && (
          <div className="space-y-4">
            {/* Answer Typing Area (div instead of form to prevent browser Save Password prompts) */}
            <div className="space-y-3" id="mobile-answer-form">
              <div
                className="relative w-full bg-neutral-900 border-2 border-orange-500 rounded-2xl px-4 py-3.5 shadow-inner focus-within:ring-2 focus-within:ring-orange-400 cursor-text overflow-hidden"
              >
                {/* Visible text mirror (displays real letters and responds to mid-word taps) */}
                <div
                  ref={mirrorRef}
                  aria-hidden="true"
                  className="pointer-events-none flex items-center overflow-x-hidden whitespace-pre text-[20px] font-bold leading-[1.4] min-h-[28px]"
                >
                  {typedAnswer ? (
                    (() => {
                      const clampedStart = Math.max(0, Math.min(selectionRange.start, typedAnswer.length));
                      const clampedEnd = Math.max(clampedStart, Math.min(selectionRange.end, typedAnswer.length));
                      const hasSelection = clampedEnd > clampedStart;
                      const chars = Array.from(typedAnswer);

                      return (
                        <>
                          {chars.map((char, idx) => {
                            const isSelected = hasSelection && idx >= clampedStart && idx < clampedEnd;
                            const showCaretBefore = isInputFocused && !hasSelection && idx === clampedStart;
                            return (
                              <React.Fragment key={idx}>
                                {showCaretBefore && (
                                  <span
                                    ref={caretRef}
                                    className="inline-block w-[2px] h-[22px] bg-orange-400 -mx-[1px] shrink-0 animate-pulse"
                                  />
                                )}
                                <span
                                  data-char-idx={idx}
                                  className={
                                    isSelected
                                      ? 'text-white bg-orange-500/40 rounded-[2px]'
                                      : 'text-white'
                                  }
                                >
                                  {char}
                                </span>
                              </React.Fragment>
                            );
                          })}
                          {isInputFocused && !hasSelection && clampedStart === chars.length && (
                            <span
                              ref={caretRef}
                              className="inline-block w-[2px] h-[22px] bg-orange-400 ml-[1px] shrink-0 animate-pulse"
                            />
                          )}
                        </>
                      );
                    })()
                  ) : (
                    <>
                      {isInputFocused && (
                        <span
                          ref={caretRef}
                          className="inline-block w-[2px] h-[22px] bg-orange-400 mr-[1px] shrink-0 animate-pulse"
                        />
                      )}
                      <span className="text-neutral-500">
                        {isWordCount
                          ? 'Enter count...'
                          : isTrueFalse
                          ? 'Type True or False...'
                          : isOrder
                          ? 'Type order (e.g. 231)...'
                          : isAutocomplete
                          ? 'Type the full word...'
                          : isOddOneOut
                          ? 'Type the odd one out...'
                          : isUnscramble
                          ? 'Type the corrected word...'
                          : 'Enter answer...'}
                      </span>
                    </>
                  )}
                </div>

                {/* Transparent real password input keeps mobile OS autocomplete/autocorrect/predictions off */}
                <input
                  ref={inputRef}
                  type="password"
                  inputMode={isWordCount || isOrder ? 'numeric' : 'text'}
                  pattern={isWordCount || isOrder ? '[0-9]*' : undefined}
                  enterKeyHint="done"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  autoComplete="off"
                  data-form-type="other"
                  data-lpignore="true"
                  data-1p-ignore="true"
                  data-bwignore="true"
                  id="mobile-answer-input"
                  aria-label="Answer"
                  value={typedAnswer}
                  onPointerDown={(e) => {
                    pointerDownXRef.current = e.clientX;
                  }}
                  onPointerUp={(e) => {
                    if (
                      pointerDownXRef.current === null ||
                      Math.abs(e.clientX - pointerDownXRef.current) < 12
                    ) {
                      placeCaretFromClientX(e.clientX);
                    }
                    pointerDownXRef.current = null;
                  }}
                  onClick={(e) => {
                    if (Date.now() > manualTapLockUntilRef.current) {
                      placeCaretFromClientX(e.clientX);
                    }
                  }}
                  onFocus={(e) => {
                    setIsInputFocused(true);
                    syncSelectionFromInput(e.currentTarget);
                  }}
                  onBlur={() => setIsInputFocused(false)}
                  onSelect={(e) => syncSelectionFromInput(e.currentTarget)}
                  onKeyUp={(e) => syncSelectionFromInput(e.currentTarget)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      e.currentTarget.blur();
                    }
                  }}
                  onChange={(e) => {
                    manualTapLockUntilRef.current = 0;
                    const nextVal = e.target.value;
                    const nextStart = e.target.selectionStart ?? nextVal.length;
                    const nextEnd = e.target.selectionEnd ?? nextStart;
                    setTypedAnswer(nextVal);
                    setSelectionRange({ start: nextStart, end: nextEnd });
                  }}
                  className="absolute inset-0 w-full h-full px-4 py-3.5 bg-transparent text-transparent caret-transparent selection:bg-transparent focus:outline-none text-[20px] font-bold"
                />
              </div>

              <button
                type="button"
                id="submit-answer-button"
                onClick={() => handleSubmitAnswer()}
                disabled={!typedAnswer.trim()}
                className="w-full bg-orange-500 hover:bg-orange-400 active:scale-95 disabled:opacity-30 text-black font-extrabold py-3.5 rounded-2xl shadow-[0_0_30px_rgba(249,115,22,0.4)] transition-all text-[20px] flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
              >
                <Send className="w-5 h-5 fill-black text-black" /> SUBMIT ANSWER
              </button>
            </div>

            {/* Wrong Answer Notice */}
            <AnimatePresence>
              {lastAnswerStatus && !lastAnswerStatus.isCorrect && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-red-400 text-center flex flex-col items-center justify-center gap-1 pt-1"
                >
                  <div className="text-[16px] flex items-center justify-center gap-2 font-bold">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>Incorrect! Try another answer quickly!</span>
                  </div>
                  {lastAnswerStatus.answerText && (
                    <p className="text-[15px] text-neutral-400 font-semibold break-all">
                      You typed:{' '}
                      <span className="text-white font-bold whitespace-pre-wrap">
                        {lastAnswerStatus.answerText}
                      </span>
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* ROUND OVER / OTHER PLAYERS VIEW */}
        {roomState?.state === 'ROUND_OVER' && !isWinner && (
          <div className="text-center space-y-3 py-4">
            <Trophy className="w-12 h-12 text-orange-500/60 mx-auto" />
            <h3 className="text-[24px] font-extrabold text-white">Round Over!</h3>
            {winnerNotice?.winner && (
              <div className="space-y-1">
                <p className="text-[20px] text-orange-400 font-bold">
                  Winner: {winnerNotice.winner.deviceName}
                </p>
                <p className="text-[15px] text-neutral-400 font-medium">
                  Solved in {(winnerNotice.winner.timeTakenMs / 1000).toFixed(2)}s
                </p>
              </div>
            )}
            {winnerNotice?.question?.displayAnswer && (
              <p className="text-[17px] text-neutral-300 pt-1">
                Answer: <strong className="text-white font-bold">{winnerNotice.question.displayAnswer}</strong>
              </p>
            )}

            <p className="text-[14px] text-neutral-400 pt-3">Look at Big Screen for next question...</p>
          </div>
        )}
      </main>
    </div>
  );
};

