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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const {
    connected,
    roomState,
    myPlayerId,
    currentDeviceName,
    myScore,
    myRank,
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

  // STRICT INPUT / KEYBOARD RESET:
  // Automatically clear unfinished typed text on ANY state change, countdown, or new round
  useEffect(() => {
    setTypedAnswer('');
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  }, [
    roomState?.state,
    roomState?.currentQuestionIndex,
    roomState?.currentQuestion?.id,
  ]);

  // Auto focus answer input when round activates
  useEffect(() => {
    if (roomState?.state === 'ACTIVE_ROUND') {
      setTypedAnswer('');
      if (inputRef.current) {
        inputRef.current.value = '';
      }
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [roomState?.state, roomState?.currentQuestionIndex]);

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
    if (!val.trim() || roomState?.state !== 'ACTIVE_ROUND' || isSubmitting) return;

    setIsSubmitting(true);
    submitAnswer(val.trim());
    setTypedAnswer('');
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
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 text-[14px] font-black">
              ★ {myScore} {myScore === 1 ? 'pt' : 'pts'}
            </span>
            <span className="text-white text-[18px]">
              {currentDeviceName}
            </span>
          </div>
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

          <div className="mt-4 flex items-center justify-center gap-4 text-orange-400 font-extrabold text-[20px]">
            {winnerNotice?.winner?.timeTakenMs && (
              <div className="flex items-center gap-1.5 text-neutral-300 font-bold text-[17px]">
                <Zap className="w-5 h-5 text-orange-500 fill-orange-500" />
                <span>{(winnerNotice.winner.timeTakenMs / 1000).toFixed(2)}s</span>
              </div>
            )}
            <div className="px-3 py-1 rounded-xl bg-orange-500/20 text-orange-400 border border-orange-500/30 text-[17px] font-black">
              Score: {myScore} {myScore === 1 ? 'Point' : 'Points'}
            </div>
          </div>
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

        {/* Player Score & Mode Indicator */}
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 text-[13px] font-black">
            ★ {myScore} {myScore === 1 ? 'pt' : 'pts'}
          </span>
          <span className="text-[13px] font-extrabold text-neutral-400 hidden xs:inline">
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
          <div className="text-center space-y-3.5 py-4">
            <Trophy className="w-12 h-12 text-orange-500/60 mx-auto" />
            <h3 className="text-[24px] font-extrabold text-white">Round Over!</h3>
            {winnerNotice?.winner && (
              <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-3 space-y-1">
                <p className="text-[17px] text-orange-400 font-bold">
                  Winner: {winnerNotice.winner.deviceName}
                </p>
                <p className="text-[13px] text-neutral-400 font-medium">
                  Solved in {(winnerNotice.winner.timeTakenMs / 1000).toFixed(2)}s • Total Score: {winnerNotice.winner.score || 1} pts
                </p>
              </div>
            )}
            {winnerNotice?.question?.displayAnswer && (
              <p className="text-[16px] text-neutral-300">
                Answer: <strong className="text-white font-bold">{winnerNotice.question.displayAnswer}</strong>
              </p>
            )}

            {/* My Score summary & Standings */}
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-300 text-[14px] font-bold">
                <span>Your Score: <strong>{myScore} pts</strong></span>
                {myRank && <span>• Rank #{myRank}</span>}
              </div>
            </div>

            <p className="text-[14px] text-neutral-400 pt-1">Look at Big Screen for next question...</p>
          </div>
        )}
      </main>
    </div>
  );
};
