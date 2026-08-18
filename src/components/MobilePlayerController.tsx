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
import { useGameSocket } from '../hooks/useGameSocket';
import { getModeInfo } from '../data/allGameModes';

export const MobilePlayerController: React.FC = () => {
  const [typedAnswer, setTypedAnswer] = useState('');
  const [editingDeviceName, setEditingDeviceName] = useState(false);
  const [deviceNameInput, setDeviceNameInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const {
    connected,
    roomState,
    myPlayerId,
    currentDeviceName,
    countdown,
    lastAnswerStatus,
    winnerNotice,
    submitAnswer,
    updateDeviceName,
  } = useGameSocket({
    isHost: false,
  });

  useEffect(() => {
    setDeviceNameInput(currentDeviceName);
  }, [currentDeviceName]);

  // Auto focus answer input when round activates
  useEffect(() => {
    if (roomState?.state === 'ACTIVE_ROUND') {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [roomState?.state]);

  // Check if current phone is the winner for the currently active/just finished round
  const isWinner = roomState?.state === 'ROUND_OVER' && winnerNotice?.winner?.id === myPlayerId;

  // Confetti burst every 1 second on phone while winning
  useEffect(() => {
    if (!isWinner) return;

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
    };
  }, [isWinner]);

  const handleSubmitAnswer = (e?: React.FormEvent, customValue?: string) => {
    if (e) e.preventDefault();
    const val = customValue !== undefined ? customValue : typedAnswer;
    if (!val.trim() || roomState?.state !== 'ACTIVE_ROUND') return;
    submitAnswer(val.trim());
    setTypedAnswer('');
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

  // WINNER VIEW (When this phone wins!)
  if (isWinner) {
    return (
      <div className="h-screen w-screen bg-black text-white flex flex-col items-center justify-between p-6 relative overflow-hidden select-none">
        {/* Ambient Radial Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-600/30 via-black to-black pointer-events-none" />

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
            className="mb-6"
          >
            <Trophy className="w-24 h-24 text-orange-500 drop-shadow-[0_0_25px_rgba(249,115,22,0.9)]" />
          </motion.div>

          <div>
            <h1 className="text-[36px] font-extrabold tracking-tight text-white drop-shadow-lg leading-tight">
              YOU WON THIS ROUND!
            </h1>
            <p className="text-neutral-300 text-[20px] font-semibold mt-3">
              Answer: <span className="text-orange-400 font-bold">{winnerNotice?.winner?.answerText}</span>
            </p>
          </div>

          {winnerNotice?.winner?.timeTakenMs && (
            <div className="mt-5 flex items-center justify-center gap-2 text-orange-400 font-extrabold text-[24px]">
              <Zap className="w-6 h-6 text-orange-500 fill-orange-500" />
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
    <div className="h-screen w-screen bg-black text-white flex flex-col justify-between p-5 select-none overflow-y-auto">
      {/* Top Header */}
      <header className="flex items-center justify-between py-2 border-b border-neutral-900 mb-2 shrink-0">
        <div className="flex items-center gap-2.5">
          <Smartphone className="w-6 h-6 text-orange-500 shrink-0" />
          {editingDeviceName ? (
            <form onSubmit={handleSaveDeviceName} className="flex items-center gap-1.5">
              <input
                type="text"
                value={deviceNameInput}
                onChange={(e) => setDeviceNameInput(e.target.value)}
                className="bg-neutral-900 border border-orange-500 text-white text-[15px] px-2.5 py-1 rounded focus:outline-none w-36 font-bold"
                maxLength={24}
              />
              <button type="submit" className="p-1 text-orange-400 hover:text-white cursor-pointer">
                <Check className="w-5 h-5" />
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-[17px] font-bold text-white truncate max-w-[150px]">
                {currentDeviceName}
              </span>
              <button
                type="button"
                onClick={() => setEditingDeviceName(true)}
                className="text-neutral-400 hover:text-orange-400 p-0.5 cursor-pointer"
                title="Edit Device Name"
              >
                <Edit2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Mode Indicator */}
        <div className="flex items-center gap-2">
          <span className="text-[14px] font-extrabold text-orange-400">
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

        {/* COUNTDOWN */}
        {roomState?.state === 'COUNTDOWN' && (
          <div className="text-center py-6">
            <motion.div
              key={countdown}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1.25, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="text-[100px] font-black text-orange-500 drop-shadow-[0_0_40px_rgba(249,115,22,0.8)] leading-none"
            >
              {countdown}
            </motion.div>
            <p className="text-[18px] text-neutral-300 font-bold uppercase tracking-widest mt-6">
              Get Ready To Answer!
            </p>
          </div>
        )}

        {/* LOBBY / WAITING */}
        {roomState?.state === 'LOBBY' && (
          <div className="text-center py-6 space-y-4">
            <Trophy className="w-16 h-16 text-orange-500 mx-auto mb-2 animate-pulse" />
            <h3 className="text-[26px] font-extrabold text-white">Connected to Game!</h3>
            <p className="text-[18px] text-neutral-400 font-medium">
              Look at the Big Screen for the start signal.
            </p>
          </div>
        )}

        {/* ACTIVE ROUND */}
        {roomState?.state === 'ACTIVE_ROUND' && (
          <div className="space-y-4">
            {/* EMOJI GUESS QUESTION */}
            {isEmojiGuess && roomState.currentQuestion?.emojis && (
              <div className="text-center py-2">
                <div className="text-6xl py-2 tracking-widest select-none drop-shadow-md">
                  {roomState.currentQuestion.emojis}
                </div>
              </div>
            )}

            {/* WORD COUNT QUESTION */}
            {isWordCount && (
              <div className="text-center py-2 space-y-1.5">
                <h3 className="text-[22px] font-extrabold text-white leading-tight">
                  Count on the Big Screen!
                </h3>
                <p className="text-[15px] text-neutral-400 font-medium">
                  Watch the big screen, then enter the count below.
                </p>
              </div>
            )}

            {/* FILL IN THE BLANKS QUESTION */}
            {isFillInTheBlanks && (
              <div className="text-center py-2 space-y-2">
                <h3 className="text-[21px] font-extrabold text-white leading-snug">
                  "{roomState.currentQuestion?.question}"
                </h3>
              </div>
            )}

            {/* STANDARD TRIVIA QUESTION */}
            {!isEmojiGuess && !isWordCount && !isFillInTheBlanks && (
              <div className="text-center py-2">
                <h3 className="text-[23px] font-extrabold text-white leading-snug">
                  {roomState.currentQuestion?.question}
                </h3>
              </div>
            )}

            {/* Answer Typing Form */}
            <form onSubmit={handleSubmitAnswer} className="space-y-3" id="mobile-answer-form">
              <input
                ref={inputRef}
                type={isWordCount ? 'number' : 'text'}
                id="mobile-answer-input"
                value={typedAnswer}
                onChange={(e) => setTypedAnswer(e.target.value)}
                placeholder="Enter answer..."
                autoComplete="off"
                className="w-full bg-neutral-900 border-2 border-orange-500 rounded-2xl px-4 py-3.5 text-white text-[20px] font-bold placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-inner"
              />

              <button
                type="submit"
                id="submit-answer-button"
                disabled={!typedAnswer.trim()}
                className="w-full bg-orange-500 hover:bg-orange-400 active:scale-95 disabled:opacity-30 text-black font-extrabold py-3.5 rounded-2xl shadow-[0_0_30px_rgba(249,115,22,0.4)] transition-all text-[20px] flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
              >
                <Send className="w-5 h-5 fill-black text-black" /> SUBMIT ANSWER
              </button>
            </form>

            {/* Wrong Answer Notice */}
            <AnimatePresence>
              {lastAnswerStatus && !lastAnswerStatus.isCorrect && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-red-400 text-center text-[16px] flex items-center justify-center gap-2 font-bold pt-1"
                >
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>Incorrect! Try another answer quickly!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* ROUND OVER / OTHER PLAYERS VIEW */}
        {roomState?.state === 'ROUND_OVER' && !isWinner && (
          <div className="text-center space-y-4 py-6">
            <Trophy className="w-14 h-14 text-neutral-600 mx-auto" />
            <h3 className="text-[26px] font-extrabold text-white">Round Over!</h3>
            {winnerNotice?.winner && (
              <p className="text-[20px] text-orange-400 font-bold">
                Winner: {winnerNotice.winner.deviceName} (
                {(winnerNotice.winner.timeTakenMs / 1000).toFixed(2)}s)
              </p>
            )}
            {winnerNotice?.question?.displayAnswer && (
              <p className="text-[17px] text-neutral-300">
                Answer: <strong className="text-white">{winnerNotice.question.displayAnswer}</strong>
              </p>
            )}
            <p className="text-[15px] text-neutral-400">Next round starting soon...</p>
          </div>
        )}
      </main>
    </div>
  );
};
