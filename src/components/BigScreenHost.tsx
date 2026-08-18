import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Smartphone,
  Trophy,
  Zap,
  Home,
  SkipForward,
  Loader2,
  Wind,
  Crown,
  Medal,
  Users,
  X,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/soundEffects';
import { useGameSocket } from '../hooks/useGameSocket';
import { StyledQRCode } from './StyledQRCode';
import { WordFlashStage } from './WordFlashStage';
import { GAME_MODES, getModeInfo } from '../data/allGameModes';
import { GameMode } from '../types';

export const BigScreenHost: React.FC = () => {
  const {
    roomState,
    countdown,
    winnerNotice,
    sendHostReady,
    nextRound,
    resetGame,
    skipToModes,
    setGameMode,
  } = useGameSocket({
    isHost: true,
  });

  const [showLeaderboard, setShowLeaderboard] = useState<boolean>(false);

  // Calculate dynamic responsive QR code size based on available screen space & aspect ratio
  const [qrSize, setQrSize] = useState<number>(380);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      
      // Calculate max available dimension for the QR code in the left column
      // Height budget: h minus top mode bar (~60px), phones indicator (~45px), start button (~85px), paddings (~70px) = h * 0.52
      // Width budget: left half width minus padding = (w * 0.5) * 0.85 = w * 0.42
      const availableH = h * 0.52;
      const availableW = w * 0.42;
      const targetSize = Math.min(availableW, availableH);
      setQrSize(Math.max(180, Math.min(620, Math.floor(targetSize))));
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Player URL carrying the connection code so phones connect only via scanning
  const playerUrl = typeof window !== 'undefined'
    ? `${window.location.origin.replace('-dev-', '-pre-')}?mode=player&connect=qr`
    : 'https://ai.studio';

  const activeCount = roomState?.activePlayerCount || 0;
  const phoneText = activeCount === 1 ? '1 Phone' : `${activeCount} Phones`;

  // Exactly-once trigger for round-end confetti burst and brief chime on the big screen
  const roundEndTriggeredRef = useRef<string | null>(null);

  useEffect(() => {
    if (roomState?.state === 'ROUND_OVER') {
      const qId = roomState?.currentQuestion?.id || roomState?.lastResult?.question?.id || String(roomState?.currentQuestionIndex ?? 'q');
      const winnerId = winnerNotice?.winner?.id || roomState?.lastResult?.winner?.id || 'nobody';
      const roundKey = `${roomState?.currentQuestionIndex}_${qId}_${winnerId}`;

      if (roundEndTriggeredRef.current !== roundKey) {
        roundEndTriggeredRef.current = roundKey;

        // 1. Confetti burst: strictly once per round end
        confetti({
          particleCount: 160,
          spread: 110,
          origin: { y: 0.5 },
          colors: ['#FF6B00', '#FFA500', '#FFFFFF', '#F97316', '#38BDF8', '#34D399'],
        });

        // 2. Brief chime: strictly once per round end
        sounds.playRoundEndChime();
      }
    } else {
      roundEndTriggeredRef.current = null;
    }
  }, [
    roomState?.state,
    roomState?.currentQuestionIndex,
    roomState?.currentQuestion?.id,
    roomState?.lastResult,
    winnerNotice,
  ]);

  const [isReturningHome, setIsReturningHome] = useState<boolean>(false);

  const handleReturnHome = async () => {
    setIsReturningHome(true);
    try {
      await resetGame();
    } finally {
      setTimeout(() => {
        setIsReturningHome(false);
      }, 500);
    }
  };

  const currentMode: GameMode = roomState?.gameMode || 'TRIVIA';

  const isLobby = roomState?.state === 'LOBBY' && !isReturningHome;
  const isModeSelect = roomState?.state === 'MODE_SELECT' && !isReturningHome;
  const isLoadingNextRound = roomState?.state === 'LOADING_NEXT_ROUND';
  const isWordCount = roomState?.currentQuestion?.mode === 'WORD_COUNT';
  const isEmojiGuessMode = (roomState?.currentQuestion?.mode === 'EMOJI_GUESS') || (!roomState?.currentQuestion?.mode && currentMode === 'EMOJI_GUESS');
  const hasEmojis = isEmojiGuessMode && !!roomState?.currentQuestion?.emojis;

  return (
    <div className="h-screen w-screen bg-black text-white flex flex-col justify-between items-center px-[3.5vw] py-[3vh] relative overflow-hidden select-none">
      {/* Top Right Action Group: Skip & Home Button */}
      {!isReturningHome && (
        <div className="absolute top-[2.5vh] right-[2.5vw] z-30 flex items-center gap-[1vw]">
          {/* Skip button is only after the countdown (ACTIVE_ROUND or ROUND_OVER) */}
          {!isLobby && (roomState?.state === 'ACTIVE_ROUND' || roomState?.state === 'ROUND_OVER') && (
            <button
              type="button"
              onClick={skipToModes}
              id="skip-round-button"
              title="Skip to Mode Menu"
              className="text-neutral-500 hover:text-orange-400 active:scale-90 transition-colors cursor-pointer p-1"
            >
              <SkipForward className="w-[3.5vmin] h-[3.5vmin] min-w-[26px] min-h-[26px] max-w-[40px] max-h-[40px]" />
            </button>
          )}

          {/* Home Button */}
          {!isLobby && (
            <button
              type="button"
              onClick={handleReturnHome}
              id="home-qr-button"
              title="Return to Lobby"
              className="text-neutral-500 hover:text-orange-500 active:scale-90 transition-colors cursor-pointer p-1"
            >
              <Home className="w-[3.5vmin] h-[3.5vmin] min-w-[26px] min-h-[26px] max-w-[40px] max-h-[40px]" />
            </button>
          )}
        </div>
      )}

      {/* Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[65vmin] h-[65vmin] bg-orange-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* RETURNING TO HOME SCREEN LOADING STATE */}
      {isReturningHome && (
        <div className="z-20 my-auto flex flex-col items-center justify-center text-center space-y-[3vh]">
          <Loader2 className="w-[6.4vmin] h-[6.4vmin] min-w-[43px] min-h-[43px] text-orange-500 animate-spin" />
          <h2 className="text-[clamp(32px,5vmin,48px)] font-extrabold text-white">
            Returning to Lobby...
          </h2>
        </div>
      )}

      {/* 1. LOBBY STATE (Initial QR Code & How To Play) */}
      {!isReturningHome && isLobby && (
        <div className="z-10 w-full h-full flex flex-col justify-between gap-[2.5vh]">
          {/* Top Bar: ADEPT Title with Gust of Wind Logo + Mode Selector Tabs */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 pb-2 border-b border-neutral-900">
            {/* Catchy ADEPT Brand Title with Free-Standing Gust of Wind Icon */}
            <div className="flex items-center gap-[0.8vw] select-none">
              <Wind className="w-[3.4vmin] h-[3.4vmin] min-w-[24px] min-h-[24px] text-orange-500 stroke-[2.5] drop-shadow-[0_0_12px_rgba(249,115,22,0.6)]" />
              <span className="font-black text-[clamp(22px,2.8vmin,32px)] tracking-[0.18em] text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 uppercase">
                ADEPT
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {GAME_MODES.map((mode) => {
                const isSelected = currentMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setGameMode(mode.id)}
                    id={`mode-select-${mode.id.toLowerCase()}`}
                    className={`px-4 py-2 rounded-xl font-extrabold text-[clamp(14px,1.7vmin,17px)] transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-orange-500 text-black shadow-[0_0_20px_rgba(249,115,22,0.6)] scale-105'
                        : 'bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800'
                    }`}
                  >
                    <span>{mode.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main 2-Column Split: Permanently 2 columns to prevent vertical stacking on various display sizes */}
          <div className="flex-1 w-full grid grid-cols-2 items-center justify-between gap-[4vw] min-h-0 overflow-hidden">
            {/* Left Column: Phones Connected + Stylized QR Code + Start Round */}
            <div className="h-full flex flex-col justify-between items-center text-center py-1">
              {/* Connected Phones Indicator */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-[0.8vw] text-white font-bold text-[clamp(18px,2.4vmin,28px)] min-h-[44px]"
              >
                <Smartphone className="w-[2.8vmin] h-[2.8vmin] min-w-[20px] min-h-[20px] text-orange-500 animate-pulse" />
                <span className="text-orange-500 font-extrabold">{phoneText}</span>
                <span className="text-neutral-400">Connected</span>
              </motion.div>

              {/* Stylized Orange QR Code (Scales up seamlessly with screen size) */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center justify-center my-auto cursor-pointer"
              >
                <StyledQRCode url={playerUrl} size={qrSize} />
              </motion.div>

              {/* Start Round Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-[clamp(260px,34vw,520px)] flex flex-col items-center justify-center gap-1"
              >
                <button
                  type="button"
                  onClick={activeCount > 0 ? sendHostReady : undefined}
                  disabled={activeCount === 0}
                  id="start-round-button"
                  className={`w-full font-extrabold text-[clamp(20px,2.6vmin,32px)] py-[1.8vh] px-[2.4vw] rounded-[2.2vmin] transition-all flex items-center justify-center gap-[0.8vw] uppercase tracking-wider ${
                    activeCount > 0
                      ? 'bg-orange-500 hover:bg-orange-400 active:scale-95 text-black shadow-[0_0_40px_rgba(249,115,22,0.5)] cursor-pointer'
                      : 'bg-neutral-800 text-neutral-500 cursor-not-allowed opacity-60 shadow-none'
                  }`}
                >
                  <Play
                    className={`w-[2.8vmin] h-[2.8vmin] min-w-[20px] min-h-[20px] ${
                      activeCount > 0 ? 'fill-black text-black' : 'fill-neutral-500 text-neutral-500'
                    }`}
                  />
                  START ROUND
                </button>
                {activeCount === 0 && (
                  <p className="text-[clamp(12px,1.4vmin,15px)] text-neutral-500 font-semibold">
                    Connect at least 1 phone to start
                  </p>
                )}
              </motion.div>
            </div>

            {/* Right Column: Uniform How To Play */}
            <div className="h-full flex flex-col justify-center text-left pl-[2vw] py-1 overflow-hidden">
              <div className="flex flex-col justify-center space-y-[2.8vh]">
                <h2 className="text-[clamp(38px,4.5vmin,53px)] font-black text-orange-400 uppercase tracking-wider mb-[0.6vh]">
                  HOW TO PLAY
                </h2>

                <div className="space-y-[2.8vh]">
                  <div className="flex items-start gap-[1.4vw]">
                    <div className="w-[4.8vmin] h-[4.8vmin] min-w-[38px] min-h-[38px] max-w-[54px] max-h-[54px] rounded-full bg-neutral-900 border-2 border-orange-500/70 flex items-center justify-center text-orange-500 font-black text-[clamp(22px,2.6vmin,28px)] shrink-0 mt-0.5 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                      1
                    </div>
                    <div>
                      <h3 className="text-[clamp(25px,3.1vmin,32px)] font-extrabold text-white leading-snug">
                        Scan the QR Code
                      </h3>
                      <p className="text-[clamp(22px,2.5vmin,26px)] text-neutral-300 font-medium mt-[0.4vh] leading-relaxed max-w-[38vw]">
                        Point your phone's camera at the orange QR code on the left to connect automatically.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-[1.4vw]">
                    <div className="w-[4.8vmin] h-[4.8vmin] min-w-[38px] min-h-[38px] max-w-[54px] max-h-[54px] rounded-full bg-neutral-900 border-2 border-orange-500/70 flex items-center justify-center text-orange-500 font-black text-[clamp(22px,2.6vmin,28px)] shrink-0 mt-0.5 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                      2
                    </div>
                    <div>
                      <h3 className="text-[clamp(25px,3.1vmin,32px)] font-extrabold text-white leading-snug">
                        Watch the Big Screen
                      </h3>
                      <p className="text-[clamp(22px,2.5vmin,26px)] text-neutral-300 font-medium mt-[0.4vh] leading-relaxed max-w-[38vw]">
                        Interpret the question when the countdown ends.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-[1.4vw]">
                    <div className="w-[4.8vmin] h-[4.8vmin] min-w-[38px] min-h-[38px] max-w-[54px] max-h-[54px] rounded-full bg-neutral-900 border-2 border-orange-500/70 flex items-center justify-center text-orange-500 font-black text-[clamp(22px,2.6vmin,28px)] shrink-0 mt-0.5 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                      3
                    </div>
                    <div>
                      <h3 className="text-[clamp(25px,3.1vmin,32px)] font-extrabold text-white leading-snug">
                        Type Fastest to Win
                      </h3>
                      <p className="text-[clamp(22px,2.5vmin,26px)] text-neutral-300 font-medium mt-[0.4vh] leading-relaxed max-w-[38vw]">
                        Type and submit your answer on your phone. First correct phone wins the round!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle Bottom Copyright Notice */}
          <div className="w-full pt-0.5 text-center">
            <p className="text-[clamp(11px,1.2vmin,14px)] text-neutral-600 font-medium tracking-wide">
              Adept. © 2026 Joshua Ssenyonjo. All rights reserved.
            </p>
          </div>
        </div>
      )}

      {/* 2. DEDICATED MODES SCREEN (When Skip is clicked or mode menu is opened) */}
      {!isReturningHome && isModeSelect && (
        <div className="z-10 w-full h-full flex flex-col justify-between items-center text-center">
          {/* Top Indicator Bar with Phones Connected centered in the middle */}
          <div className="w-full flex items-center justify-between px-4">
            <div className="w-1/3" />

            {/* Connected Phones Indicator (Centered in the middle, exactly same position as other game states) */}
            <div className="w-1/3 flex items-center justify-center gap-[0.8vw] text-white font-bold text-[clamp(18px,2.2vmin,24px)]">
              <Smartphone className="w-[2.6vmin] h-[2.6vmin] min-w-[18px] min-h-[18px] text-orange-500 animate-pulse" />
              <span className="text-orange-500 font-extrabold">{phoneText}</span>
              <span className="text-neutral-400">Connected</span>
            </div>

            {/* Right side spacer to balance layout */}
            <div className="w-1/3" />
          </div>

          {/* Center Mode Selection & Scoreboard */}
          <div className="my-auto flex flex-col items-center justify-center text-center space-y-6 w-full max-w-4xl">
            <div className="space-y-4 flex flex-col items-center w-full">
              <span className="text-neutral-400 font-extrabold text-[clamp(16px,2vmin,22px)] uppercase tracking-widest">
                GAME MODE:
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {GAME_MODES.map((mode) => {
                  const isSelected = currentMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setGameMode(mode.id)}
                      id={`mode-select-btn-${mode.id.toLowerCase()}`}
                      className={`px-4 py-2 rounded-xl font-extrabold text-[clamp(14px,1.7vmin,17px)] transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-orange-500 text-black shadow-[0_0_20px_rgba(249,115,22,0.6)] scale-105'
                          : 'bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800'
                      }`}
                    >
                      <span>{mode.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Standings & Scores Button in Mode Menu */}
            <div className="w-full flex flex-col items-center pt-2">
              <button
                type="button"
                onClick={() => setShowLeaderboard(true)}
                id="mode-menu-view-scores"
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-2xl bg-neutral-900/90 hover:bg-neutral-800 border border-orange-500/50 text-orange-400 font-black text-[clamp(14px,1.8vmin,18px)] transition-all cursor-pointer shadow-[0_0_20px_rgba(249,115,22,0.2)] hover:border-orange-400 active:scale-95"
              >
                <Trophy className="w-5 h-5 text-orange-500" />
                <span>VIEW SCOREBOARD & RANKINGS</span>
                {roomState?.leaderboard && roomState.leaderboard.length > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 text-xs font-bold border border-orange-500/40">
                    {roomState.leaderboard.filter((p) => (p.score || 0) > 0).length} active
                  </span>
                )}
              </button>

              {/* Quick Preview of Top 3 Scored Players if any scores exist */}
              {roomState?.leaderboard && roomState.leaderboard.some((p) => (p.score || 0) > 0) && (
                <div className="flex flex-wrap items-center justify-center gap-2 mt-3">
                  {roomState.leaderboard
                    .filter((p) => (p.score || 0) > 0)
                    .slice(0, 3)
                    .map((p, idx) => (
                      <div
                        key={p.id}
                        className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-neutral-950/80 border border-neutral-800 text-[13px] font-bold text-neutral-300"
                      >
                        <span>{idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉'}</span>
                        <span className="text-white font-semibold">{p.deviceName}:</span>
                        <span className="text-orange-400 font-black">{p.score} {p.score === 1 ? 'pt' : 'pts'}</span>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>

          {/* Action Button: Big button of Start Round */}
          <div className="w-full max-w-[clamp(290px,36vw,560px)] flex flex-col items-center justify-center gap-1.5 pb-2">
            <button
              type="button"
              onClick={activeCount > 0 ? sendHostReady : undefined}
              disabled={activeCount === 0}
              id="start-mode-round-button"
              className={`w-full font-extrabold text-[clamp(22px,2.7vmin,34px)] py-[1.8vh] px-[2.5vw] rounded-[2.4vmin] transition-all flex items-center justify-center gap-[1vw] uppercase tracking-wider ${
                activeCount > 0
                  ? 'bg-orange-500 hover:bg-orange-400 active:scale-95 text-black shadow-[0_0_40px_rgba(249,115,22,0.5)] cursor-pointer'
                  : 'bg-neutral-800 text-neutral-500 cursor-not-allowed opacity-60 shadow-none'
              }`}
            >
              <Play
                className={`w-[3vmin] h-[3vmin] min-w-[22px] min-h-[22px] ${
                  activeCount > 0 ? 'fill-black text-black' : 'fill-neutral-500 text-neutral-500'
                }`}
              />
              START ROUND
            </button>
            {activeCount === 0 && (
              <p className="text-[clamp(13px,1.5vmin,16px)] text-neutral-500 font-semibold">
                Connect at least 1 phone to start
              </p>
            )}
          </div>
        </div>
      )}

      {/* 3. LOADING NEXT ROUND STATE */}
      {!isReturningHome && isLoadingNextRound && (
        <div className="z-10 my-auto flex flex-col items-center justify-center text-center space-y-[3vh]">
          <Loader2 className="w-[6.4vmin] h-[6.4vmin] min-w-[43px] min-h-[43px] text-orange-500 animate-spin" />
          <h2 className="text-[clamp(32px,5vmin,48px)] font-extrabold text-white">
            Starting Next Round...
          </h2>
          <p className="text-[clamp(19px,2.5vmin,25px)] text-neutral-400 font-semibold">
            Get your phones ready!
          </p>
        </div>
      )}

      {/* 4. COUNTDOWN STATE */}
      {!isReturningHome && roomState?.state === 'COUNTDOWN' && (
        <div className="z-10 my-auto text-center flex flex-col items-center justify-center space-y-[3vh]">
          {/* If Word Count mode, show target word prominently in big display size */}
          {roomState?.currentQuestion?.mode === 'WORD_COUNT' && roomState.currentQuestion.wordFlashData ? (
            <div className="flex flex-col items-center justify-center space-y-[2vh]">
              <span className="text-neutral-400 font-black text-[clamp(20px,3vmin,32px)] uppercase tracking-widest">
                KEEP YOUR EYES ON
              </span>
              <div className="text-[clamp(80px,16vmin,160px)] font-black text-amber-400 drop-shadow-[0_0_60px_rgba(251,191,36,0.8)] uppercase leading-none">
                {roomState.currentQuestion.wordFlashData.targetWord}
              </div>
              <motion.div
                key={countdown}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-[clamp(48px,8vmin,80px)] font-black text-orange-500 leading-none pt-2"
              >
                {countdown}
              </motion.div>
            </div>
          ) : (
            <>
              <motion.div
                key={countdown}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-[clamp(110px,20vmin,200px)] font-black text-orange-500 drop-shadow-[0_0_60px_rgba(249,115,22,0.8)] leading-none"
              >
                {countdown}
              </motion.div>

              <div className="flex flex-col items-center gap-2">
                <span className="text-orange-400 font-extrabold text-[clamp(18px,2.4vmin,26px)] uppercase tracking-wider">
                  {getModeInfo(roomState?.currentQuestion?.mode || roomState?.gameMode || 'TRIVIA').badge}
                </span>

                <p className="text-white text-[clamp(22px,3.4vmin,36px)] font-extrabold uppercase tracking-widest mt-1">
                  Get Ready on Your Phones!
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {/* 5. ACTIVE ROUND QUESTION DISPLAY */}
      {!isReturningHome && roomState?.state === 'ACTIVE_ROUND' && roomState.currentQuestion && (
        <div className="z-10 w-full h-full flex flex-col justify-between items-center text-center">
          {/* Top Indicator Bar with Phones Connected centered in the middle */}
          <div className="w-full flex items-center justify-between px-4">
            <div className="w-1/3 flex justify-start">
              <span className="text-neutral-400 font-extrabold text-[clamp(16px,2vmin,22px)] uppercase tracking-wider">
                {getModeInfo(roomState.currentQuestion.mode || roomState.gameMode || 'TRIVIA').badge}
              </span>
            </div>

            {/* Connected Phones Indicator (Centered in the middle) */}
            <div className="w-1/3 flex items-center justify-center gap-[0.8vw] text-white font-bold text-[clamp(18px,2.2vmin,24px)]">
              <Smartphone className="w-[2.6vmin] h-[2.6vmin] min-w-[18px] min-h-[18px] text-orange-500 animate-pulse" />
              <span className="text-orange-500 font-extrabold">{phoneText}</span>
              <span className="text-neutral-400">Connected</span>
            </div>

            {/* Right side spacer to balance layout */}
            <div className="w-1/3" />
          </div>

          {/* EMOJI GUESS MODE DISPLAY (No boxed tile, clean typography on black) */}
          {hasEmojis && (
            <div className="my-auto max-w-[85vw] flex flex-col items-center justify-center space-y-[4vh]">
              <span className="text-[clamp(75px,14vmin,160px)] tracking-widest select-none filter drop-shadow-[0_0_30px_rgba(255,255,255,0.4)]">
                {roomState.currentQuestion.emojis}
              </span>
              <h2 className="text-[clamp(28px,4.5vmin,46px)] font-black text-white leading-tight">
                Guess the Biblical event from the emojis above!
              </h2>
            </div>
          )}

          {/* WORD COUNT FLASH MODE DISPLAY */}
          {isWordCount && (
            <WordFlashStage
              flashData={roomState.currentQuestion.wordFlashData}
              questionStartTime={roomState.questionStartTime}
              isRoundOver={false}
            />
          )}

          {/* FILL IN THE BLANKS MODE DISPLAY */}
          {!hasEmojis && !isWordCount && roomState.currentQuestion.mode === 'FILL_IN_THE_BLANKS' && (
            <div className="my-auto max-w-[85vw] flex flex-col items-center justify-center space-y-[3vh]">
              <span className="text-emerald-400 font-bold uppercase tracking-widest text-[clamp(17px,2.2vmin,24px)]">
                Fill In The Missing Word
              </span>
              <h2 className="text-[clamp(32px,5.2vmin,54px)] font-extrabold text-white leading-tight max-w-5xl">
                "{roomState.currentQuestion.question}"
              </h2>
              {roomState.currentQuestion.verse && (
                <span className="text-neutral-400 font-bold text-[clamp(18px,2.4vmin,26px)]">
                  — {roomState.currentQuestion.verse}
                </span>
              )}
            </div>
          )}

          {/* CLASSIC TRIVIA QUESTION DISPLAY */}
          {!hasEmojis && !isWordCount && roomState.currentQuestion.mode !== 'FILL_IN_THE_BLANKS' && (
            <div className="my-auto max-w-[85vw] flex flex-col items-center justify-center space-y-[3vh]">
              <h2 className="text-[clamp(32px,5.2vmin,54px)] font-extrabold text-white leading-tight max-w-5xl">
                "{roomState.currentQuestion.question}"
              </h2>
            </div>
          )}

          {/* Bottom spacer */}
          <div className="h-[1.5vh]" />
        </div>
      )}

      {/* 6. ROUND OVER / WINNER REVEAL STATE */}
      {!isReturningHome && roomState?.state === 'ROUND_OVER' && !isLoadingNextRound && (
        <div className="z-10 w-full h-full flex flex-col justify-between items-center text-center">
          {/* Top spacer */}
          <div className="h-[1vh]" />

          {/* Winner Showcase */}
          <div className="my-auto flex flex-col items-center justify-center max-w-[85vw] space-y-[2.5vh]">
            <div className="flex items-center gap-[0.8vw] text-orange-500 text-[clamp(18px,2.4vmin,25px)] font-extrabold uppercase tracking-widest">
              <Trophy className="w-[3.1vmin] h-[3.1vmin] min-w-[21px] min-h-[21px] text-orange-500" /> WINNER
            </div>

            <h2 className="text-[clamp(36px,6.2vmin,62px)] font-black text-white tracking-tight leading-none">
              {winnerNotice?.winner?.deviceName || roomState.lastResult?.winner?.deviceName || 'Winner'}
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-[1.5vw] text-[clamp(18px,2.4vmin,26px)]">
              {(winnerNotice?.winner?.timeTakenMs || roomState.lastResult?.winner?.timeTakenMs) && (
                <div className="flex items-center gap-[0.6vw] text-orange-400 font-bold">
                  <Zap className="w-[2.6vmin] h-[2.6vmin] min-w-[18px] min-h-[18px] fill-orange-500 text-orange-500" />
                  <span>
                    Time:{' '}
                    {(
                      (winnerNotice?.winner?.timeTakenMs ||
                        roomState.lastResult?.winner?.timeTakenMs ||
                        1000) / 1000
                    ).toFixed(2)}
                    s
                  </span>
                </div>
              )}

              {/* Total Score Badge */}
              <div className="px-3.5 py-1 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-extrabold text-[clamp(16px,2vmin,22px)] flex items-center gap-1.5 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                <Crown className="w-4 h-4 text-amber-400" />
                <span>
                  Total Score:{' '}
                  <strong>
                    {winnerNotice?.winner?.score || roomState.lastResult?.winner?.score || 1}{' '}
                    {(winnerNotice?.winner?.score || roomState.lastResult?.winner?.score || 1) === 1
                      ? 'Point'
                      : 'Points'}
                  </strong>
                </span>
              </div>
            </div>

            {/* Correct Answer Showcase */}
            <div className="mt-[0.5vh] text-center flex flex-col items-center space-y-[0.8vh]">
              {/* Question Emojis ONLY if question mode is EMOJI_GUESS */}
              {((winnerNotice?.question?.mode === 'EMOJI_GUESS' || roomState.lastResult?.question?.mode === 'EMOJI_GUESS')) &&
                (winnerNotice?.question?.emojis || roomState.lastResult?.question?.emojis) && (
                  <div className="text-[clamp(42px,7vmin,72px)] select-none mb-1">
                    {winnerNotice?.question?.emojis || roomState.lastResult?.question?.emojis}
                  </div>
              )}

              <p className="text-[clamp(17px,2.1vmin,21px)] text-neutral-400 font-bold uppercase tracking-wider">
                Correct Answer
              </p>
              <p className="text-[clamp(28px,4.8vmin,48px)] font-extrabold text-orange-400 leading-tight">
                {winnerNotice?.question?.displayAnswer || roomState.lastResult?.question?.displayAnswer}
              </p>
              {(winnerNotice?.question?.verse || roomState.lastResult?.question?.verse) && (
                <p className="text-[clamp(19px,2.6vmin,26px)] font-bold text-orange-400 pt-[0.4vh]">
                  {winnerNotice?.question?.verse || roomState.lastResult?.question?.verse}
                </p>
              )}
              {(winnerNotice?.question?.explanation || roomState.lastResult?.question?.explanation) && (
                <p className="text-[clamp(17px,2.2vmin,22px)] text-neutral-300 max-w-[70vw] mx-auto leading-relaxed pt-[0.4vh]">
                  {winnerNotice?.question?.explanation || roomState.lastResult?.question?.explanation}
                </p>
              )}
            </div>

            {/* Live Standings Mini-Bar (Top 3-4 Players) */}
            {roomState?.leaderboard && roomState.leaderboard.length > 0 && (
              <div className="pt-1 flex flex-wrap items-center justify-center gap-2 max-w-4xl">
                {roomState.leaderboard.slice(0, 4).map((player, idx) => (
                  <div
                    key={player.id}
                    className={`flex items-center gap-2 px-3 py-1 rounded-xl text-[clamp(13px,1.6vmin,16px)] font-bold border transition-all ${
                      idx === 0
                        ? 'bg-amber-500/15 text-amber-300 border-amber-500/40 shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                        : idx === 1
                        ? 'bg-neutral-800/90 text-neutral-200 border-neutral-600'
                        : idx === 2
                        ? 'bg-orange-950/40 text-orange-300 border-orange-800/50'
                        : 'bg-neutral-900/60 text-neutral-400 border-neutral-800'
                    }`}
                  >
                    <span>
                      {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                    </span>
                    <span className="truncate max-w-[120px]">{player.deviceName}</span>
                    <span className="font-extrabold text-orange-400">
                      {player.score || 0} {player.score === 1 ? 'pt' : 'pts'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Area: Mode Switcher & START NEXT ROUND */}
          <div className="w-full max-w-[clamp(300px,42vw,620px)] flex flex-col items-center gap-3">
            {/* Quick Next Mode Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {GAME_MODES.map((mode) => {
                const isSelected = currentMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => {
                      setGameMode(mode.id);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg font-bold text-[clamp(13px,1.6vmin,16px)] transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-neutral-800 text-orange-400 border border-orange-500/50'
                        : 'bg-neutral-950 text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span>{mode.shortName}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => nextRound(undefined, undefined, undefined, currentMode)}
              id="next-round-button"
              className="w-full px-[2.8vw] py-[1.8vh] rounded-[2.4vmin] bg-orange-500 hover:bg-orange-400 active:scale-95 text-black font-extrabold text-[clamp(22px,2.7vmin,34px)] uppercase tracking-wider shadow-[0_0_40px_rgba(249,115,22,0.5)] transition-all flex items-center justify-center gap-[1vw] cursor-pointer"
            >
              <Play className="w-[3vmin] h-[3vmin] min-w-[22px] min-h-[22px] fill-black text-black" />
              START NEXT ROUND
            </button>
          </div>
        </div>
      )}

      {/* FULL LEADERBOARD OVERLAY MODAL */}
      <AnimatePresence>
        {showLeaderboard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 select-none"
            onClick={() => setShowLeaderboard(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-neutral-950 border border-neutral-800 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-[0_0_60px_rgba(249,115,22,0.2)] max-h-[85vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <div className="flex items-center gap-3">
                  <Trophy className="w-8 h-8 text-orange-500" />
                  <div>
                    <h2 className="text-[26px] font-black text-white tracking-wide">
                      GAME LEADERBOARD
                    </h2>
                    <p className="text-[14px] text-neutral-400 font-medium">
                      Real-time scores & round rankings
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLeaderboard(false)}
                  className="p-2 text-neutral-400 hover:text-white rounded-xl bg-neutral-900 border border-neutral-800 transition-colors cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Leaderboard List */}
              <div className="flex-1 overflow-y-auto py-4 space-y-2.5 my-2 pr-1">
                {(!roomState?.leaderboard || roomState.leaderboard.length === 0) ? (
                  <div className="text-center py-12 text-neutral-500 space-y-2">
                    <Users className="w-12 h-12 mx-auto text-neutral-600 animate-pulse" />
                    <p className="text-[18px] font-bold">No scores recorded yet</p>
                    <p className="text-[14px]">Connect phones and win rounds to climb the leaderboard!</p>
                  </div>
                ) : (
                  roomState.leaderboard.map((player, index) => {
                    const isTop3 = index < 3;
                    const points = player.score || 0;
                    return (
                      <div
                        key={player.id}
                        className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                          index === 0
                            ? 'bg-amber-500/10 border-amber-500/40 text-white shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                            : index === 1
                            ? 'bg-neutral-900 border-neutral-700 text-white'
                            : index === 2
                            ? 'bg-orange-950/30 border-orange-800/40 text-white'
                            : 'bg-neutral-900/50 border-neutral-800 text-neutral-300'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-10 h-10 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-center font-black text-[18px]">
                            {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                          </div>
                          <div>
                            <span className="text-[18px] font-bold text-white">
                              {player.deviceName}
                            </span>
                            <div className="text-[12px] text-neutral-400 font-semibold">
                              {points} {points === 1 ? 'Round Won' : 'Rounds Won'}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <span className="text-[24px] font-black text-orange-400">
                              {points}
                            </span>
                            <span className="text-[14px] text-neutral-400 ml-1 font-bold">
                              {points === 1 ? 'pt' : 'pts'}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-neutral-800 flex items-center justify-between text-[14px] text-neutral-400">
                <span>{roomState?.activePlayerCount || 0} Players in room</span>
                <button
                  type="button"
                  onClick={() => setShowLeaderboard(false)}
                  className="px-5 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-extrabold cursor-pointer transition-all uppercase tracking-wider text-[14px]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
