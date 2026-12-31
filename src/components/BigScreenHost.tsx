import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import {
  Play,
  Smartphone,
  Trophy,
  Zap,
  Home,
  SkipForward,
  Loader2,
  Wind,
  Layers,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/soundEffects';
import { useGameSocket } from '../hooks/useGameSocket';
import { StyledQRCode } from './StyledQRCode';
import { WordFlashStage } from './WordFlashStage';
import { GAME_MODES, getModeInfo } from '../data/allGameModes';
import { GameMode } from '../types';
import { getHostRoomCode } from '../utils/roomCode';
import { CookieConsentBanner } from './CookieConsentBanner';
import {
  getCookieConsent,
  setCookieConsent,
  setSeenQuestionIds,
  addSeenQuestionIds,
  CookieConsentStatus,
} from '../utils/questionHistoryCookie';

interface BigScreenHostProps {
  roomCode?: string;
}

export const BigScreenHost: React.FC<BigScreenHostProps> = ({ roomCode: propRoomCode }) => {
  const [activeRoomCode, setActiveRoomCode] = useState<string>(() => (propRoomCode || getHostRoomCode() || 'MAIN').toUpperCase());
  const [showGamePin, setShowGamePin] = useState<boolean>(false);
  const [cookieConsent, setCookieConsentState] = useState<CookieConsentStatus>(() => getCookieConsent());

  useEffect(() => {
    if (propRoomCode && propRoomCode.toUpperCase() !== activeRoomCode) {
      setActiveRoomCode(propRoomCode.toUpperCase());
    }
  }, [propRoomCode]);

  const {
    roomState,
    countdown,
    winnerNotice,
    sendHostReady,
    nextRound,
    resetGame,
    disconnectAllPhones,
    skipToModes,
    setGameMode,
  } = useGameSocket({
    roomId: activeRoomCode,
    isHost: true,
  });

  // Calculate dynamic responsive QR code size based on available screen space & aspect ratio
  const [qrSize, setQrSize] = useState<number>(380);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      
      const availableH = h * 0.52;
      const availableW = w * 0.42;
      const targetSize = Math.min(availableW, availableH);
      setQrSize(Math.max(180, Math.min(620, Math.floor(targetSize))));
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      confetti.reset();
    };
  }, []);

  // Player URL carrying the specific room code so phones connect directly to THIS host instance
  const playerUrl = typeof window !== 'undefined'
    ? `${window.location.origin}?mode=player&room=${encodeURIComponent(activeRoomCode)}&connect=qr`
    : 'https://ai.studio';

  const activeCount = roomState?.activePlayerCount || 0;
  const phoneText = activeCount === 1 ? '1 Phone' : `${activeCount} Phones`;

  // Sorted player list for ranking / leaderboard display
  const sortedPlayers = [...(roomState?.players || roomState?.leaderboard || [])].sort((a, b) => {
    const scoreA = roomState?.scores?.[a.id]?.score ?? a.score ?? 0;
    const scoreB = roomState?.scores?.[b.id]?.score ?? b.score ?? 0;
    if (scoreB !== scoreA) {
      return scoreB - scoreA;
    }
    return (a.joinedAt || 0) - (b.joinedAt || 0);
  });

  const firstPlacePlayer = sortedPlayers[0];
  const firstPlacePoints = firstPlacePlayer
    ? (roomState?.scores?.[firstPlacePlayer.id]?.score ?? firstPlacePlayer.score ?? 0)
    : 0;

  // Exactly-once trigger for round-end confetti burst and brief chime on the big screen
  const lastConfettiQuestionIdRef = useRef<string | null>(null);

  const [isReturningHome, setIsReturningHome] = useState<boolean>(false);

  useEffect(() => {
    if (isReturningHome) {
      confetti.reset();
      return;
    }

    if (roomState?.state === 'ROUND_OVER') {
      const qId = roomState?.currentQuestion?.id || roomState?.lastResult?.question?.id || `q_${roomState?.currentQuestionIndex}`;

      if (lastConfettiQuestionIdRef.current !== qId) {
        lastConfettiQuestionIdRef.current = qId;

        // Confetti burst: strictly once per round end
        confetti({
          particleCount: 150,
          spread: 110,
          origin: { y: 0.5 },
          colors: ['#FF6B00', '#FFA500', '#FFFFFF', '#F97316', '#38BDF8', '#34D399'],
        });

        // Brief chime: strictly once per round end
        sounds.playRoundEndChime();
      }
    } else {
      lastConfettiQuestionIdRef.current = null;
    }
  }, [
    roomState?.state,
    roomState?.currentQuestionIndex,
    roomState?.currentQuestion?.id,
    isReturningHome,
  ]);

  const handleReturnHome = async () => {
    setIsReturningHome(true);
    confetti.reset();
    try {
      await resetGame();
    } finally {
      setTimeout(() => {
        setIsReturningHome(false);
      }, 400);
    }
  };

  const handleAcceptCookies = () => {
    setCookieConsent('accepted');
    setCookieConsentState('accepted');
    if (roomState?.usedQuestionIds && roomState.usedQuestionIds.length > 0) {
      setSeenQuestionIds(roomState.usedQuestionIds);
    }
    if (roomState?.currentQuestion?.id) {
      addSeenQuestionIds([roomState.currentQuestion.id]);
    }
  };

  const handleDeclineCookies = () => {
    setCookieConsent('declined');
    setCookieConsentState('declined');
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
          {roomState && !isLobby && (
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

      {/* Ambient Drifting Radial Glow */}
      <div className="absolute top-1/2 left-1/2 w-[92vmin] h-[92vmin] rounded-full ambient-glow-primary pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 w-[78vmin] h-[78vmin] rounded-full ambient-glow-secondary pointer-events-none" />

      {/* CONNECTING STATE (While waiting for WebSocket room state) */}
      {!isReturningHome && !roomState && (
        <div className="z-20 my-auto flex flex-col items-center justify-center text-center space-y-[2.5vh]">
          <Loader2 className="w-[6.4vmin] h-[6.4vmin] min-w-[43px] min-h-[43px] text-orange-500 animate-spin" />
          <h2 className="text-[clamp(26px,4vmin,40px)] font-extrabold text-white">
            Connecting...
          </h2>
        </div>
      )}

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
            {/* Left Column: Phones Connected + Stylized QR Code + Room Pin + Start Round */}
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

              {/* Stylized Orange QR Code */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center justify-center my-auto cursor-pointer"
              >
                <StyledQRCode url={playerUrl} size={qrSize} />
                <div className="mt-3 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setShowGamePin((prev) => !prev)}
                    className="text-[clamp(14px,1.8vmin,20px)] font-bold text-neutral-400 hover:text-orange-400 uppercase tracking-wider transition-colors cursor-pointer select-none py-1 px-3 rounded-lg hover:bg-neutral-900"
                  >
                    {showGamePin ? (
                      <span className="text-orange-400 font-black tracking-widest tabular-nums text-[clamp(16px,2.2vmin,26px)]">
                        {roomState?.gamePin || activeRoomCode}
                      </span>
                    ) : (
                      'GAME PIN'
                    )}
                  </button>
                </div>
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
                {activeCount > 0 && (
                  <button
                    type="button"
                    onClick={disconnectAllPhones}
                    id="disconnect-all-phones-button"
                    className="mt-1 text-[clamp(13px,1.5vmin,16px)] font-semibold text-neutral-400 hover:text-neutral-200 transition-colors underline cursor-pointer bg-transparent border-0 py-1 px-2"
                  >
                    Disconnect All Phones
                  </button>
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
          {/* Top Indicator Bar with centered Connected Phones Indicator */}
          <div className="w-full grid grid-cols-3 items-center px-4 pb-2 border-b border-neutral-900">
            {/* Catchy ADEPT Brand Title */}
            <div className="flex items-center gap-[0.8vw] select-none justify-self-start">
              <Wind className="w-[3.2vmin] h-[3.2vmin] min-w-[22px] min-h-[22px] text-orange-500 stroke-[2.5]" />
              <span className="font-black text-[clamp(20px,2.5vmin,28px)] tracking-[0.18em] text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 uppercase">
                ADEPT
              </span>
            </div>

            {/* Connected Phones Indicator (Centered perfectly across the screen) */}
            <div className="flex items-center justify-center gap-[0.8vw] text-white font-bold text-[clamp(18px,2.2vmin,24px)] justify-self-center">
              <Smartphone className="w-[2.6vmin] h-[2.6vmin] min-w-[18px] min-h-[18px] text-orange-500 animate-pulse" />
              <span className="text-orange-500 font-extrabold">{phoneText}</span>
              <span className="text-neutral-400">Connected</span>
            </div>

            {/* Right spacer for balanced 3-column symmetry */}
            <div className="justify-self-end" />
          </div>

          {/* Main 3-Column Section: Left (1st Place), Center (QR Code + Modes), Right (Scrollable Player List) */}
          <div className="flex-1 w-full grid grid-cols-[1fr_auto_1fr] items-center justify-between gap-[2vw] min-h-0 py-2 px-[1vw]">
            {/* Left of QR Code: 1st PLACE [Name] */}
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="flex flex-col items-center justify-center space-y-[0.8vh]">
                <span className="text-orange-500 font-black text-[clamp(24px,3.2vmin,38px)] uppercase tracking-wider">
                  1st PLACE
                </span>
                {firstPlacePlayer ? (
                  <span className="text-white font-extrabold text-[clamp(20px,2.6vmin,32px)] tracking-wide">
                    {firstPlacePlayer.deviceName}
                  </span>
                ) : (
                  <span className="text-neutral-500 font-bold text-[clamp(18px,2.2vmin,24px)] tracking-wide">
                    —
                  </span>
                )}
              </div>
            </div>

            {/* Center: Big QR Code above Game Mode Selection */}
            <div className="flex flex-col items-center justify-center gap-[2vh] min-h-0">
              {/* Big QR Code */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center justify-center cursor-pointer"
              >
                <StyledQRCode url={playerUrl} size={qrSize} />
                <div className="mt-2 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setShowGamePin((prev) => !prev)}
                    className="text-[clamp(13px,1.6vmin,18px)] font-bold text-neutral-400 hover:text-orange-400 uppercase tracking-wider transition-colors cursor-pointer select-none py-1 px-3 rounded-lg hover:bg-neutral-900"
                  >
                    {showGamePin ? (
                      <span className="text-orange-400 font-black tracking-widest tabular-nums text-[clamp(15px,2vmin,24px)]">
                        {roomState?.gamePin || activeRoomCode}
                      </span>
                    ) : (
                      'GAME PIN'
                    )}
                  </button>
                </div>
              </motion.div>

              {/* Mode Selection Pills */}
              <div className="flex flex-col items-center space-y-2.5 w-full">
                <span className="text-neutral-400 font-extrabold text-[clamp(14px,1.8vmin,18px)] uppercase tracking-widest">
                  SELECT GAME MODE
                </span>
                <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-2xl">
                  {GAME_MODES.map((mode) => {
                    const isSelected = currentMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setGameMode(mode.id)}
                        id={`mode-select-btn-${mode.id.toLowerCase()}`}
                        className={`px-3.5 py-1.5 rounded-xl font-extrabold text-[clamp(13px,1.5vmin,16px)] transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-orange-500 text-black shadow-[0_0_25px_rgba(249,115,22,0.6)] scale-105'
                            : 'bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800'
                        }`}
                      >
                        <span>{mode.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right of QR Code: Scrollable list of [Name] (spacing) [Number of points] in right order (not in a tile or card) */}
            <div className="h-full flex flex-col items-center justify-center text-center px-4 min-h-0">
              {sortedPlayers.length > 0 ? (
                <div className="w-full max-h-[38vh] overflow-y-auto flex flex-col items-center gap-[1.2vh] pr-2">
                  {sortedPlayers.map((player, idx) => {
                    const points = roomState?.scores?.[player.id]?.score ?? player.score ?? 0;
                    return (
                      <div
                        key={player.id || idx}
                        className="w-full max-w-[clamp(200px,22vw,340px)] flex items-center justify-between gap-6 text-white font-extrabold text-[clamp(18px,2.3vmin,28px)] tracking-wide"
                      >
                        <span className="truncate text-left">{player.deviceName}</span>
                        <span className="text-orange-400 text-right tabular-nums shrink-0">{points}</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-neutral-500 font-semibold text-[clamp(15px,1.8vmin,20px)] italic">
                  No players connected
                </div>
              )}
            </div>
          </div>

          {/* Action Button: Big button of Start Round */}
          <div className="w-full max-w-[clamp(280px,34vw,520px)] flex flex-col items-center justify-center gap-1.5 pb-2">
            <button
              type="button"
              onClick={activeCount > 0 ? sendHostReady : undefined}
              disabled={activeCount === 0}
              id="start-mode-round-button"
              className={`w-full font-extrabold text-[clamp(20px,2.5vmin,30px)] py-[1.6vh] px-[2.2vw] rounded-[2.2vmin] transition-all flex items-center justify-center gap-[1vw] uppercase tracking-wider ${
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
                key={String(countdown)}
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
                key={String(countdown)}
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
                  GET YOUR FINGERS READY ON YOUR PHONES!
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

            {/* Connected Phones Indicator */}
            <div className="w-1/3 flex items-center justify-center gap-[0.8vw] text-white font-bold text-[clamp(18px,2.2vmin,24px)]">
              <Smartphone className="w-[2.6vmin] h-[2.6vmin] min-w-[18px] min-h-[18px] text-orange-500 animate-pulse" />
              <span className="text-orange-500 font-extrabold">{phoneText}</span>
              <span className="text-neutral-400">Connected</span>
            </div>

            <div className="w-1/3" />
          </div>

          {/* EMOJI GUESS MODE DISPLAY (Actual question emojis to guess) */}
          {hasEmojis && (
            <div className="my-auto max-w-[85vw] flex flex-col items-center justify-center space-y-[4vh]">
              <span className="text-[clamp(75px,14vmin,160px)] tracking-widest select-none filter drop-shadow-[0_0_30px_rgba(255,255,255,0.4)]">
                {roomState.currentQuestion.emojis}
              </span>
              <h2 className="text-[clamp(28px,4.5vmin,46px)] font-black text-white leading-tight">
                Guess the Biblical character referenced from the emojis above!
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

          {/* TRUE OR FALSE MODE DISPLAY */}
          {!hasEmojis && !isWordCount && roomState.currentQuestion.mode === 'TRUE_FALSE' && (
            <div className="my-auto max-w-[85vw] flex flex-col items-center justify-center space-y-[3vh]">
              <span className="text-orange-400 font-bold uppercase tracking-widest text-[clamp(17px,2.2vmin,24px)]">
                True or False
              </span>
              <h2 className="text-[clamp(32px,5.2vmin,54px)] font-extrabold text-white leading-tight max-w-5xl">
                "{roomState.currentQuestion.question}"
              </h2>
            </div>
          )}

          {/* ORDER MODE DISPLAY */}
          {!hasEmojis && !isWordCount && roomState.currentQuestion.mode === 'ORDER' && roomState.currentQuestion.orderItems && (
            <div className="my-auto w-full max-w-[80vw] flex flex-col items-center justify-center space-y-[3.2vh]">
              <span className="text-orange-400 font-bold uppercase tracking-widest text-[clamp(17px,2.2vmin,24px)]">
                Put In Order
              </span>
              <div className="w-full max-w-4xl flex flex-col items-start space-y-[2.6vh] text-left">
                {roomState.currentQuestion.orderItems.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-[1.8vw] w-full">
                    <div className="w-[5.6vmin] h-[5.6vmin] min-w-[42px] min-h-[42px] max-w-[64px] max-h-[64px] rounded-full bg-neutral-900 border-2 border-orange-500/70 flex items-center justify-center text-orange-500 font-black text-[clamp(22px,3vmin,34px)] shrink-0 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                      {idx + 1}
                    </div>
                    <h2 className="text-[clamp(26px,4.2vmin,44px)] font-extrabold text-white leading-snug">
                      {item}
                    </h2>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AUTOCOMPLETE MODE DISPLAY */}
          {!hasEmojis && !isWordCount && roomState.currentQuestion.mode === 'AUTOCOMPLETE' && (
            <div className="my-auto max-w-[92vw] flex flex-col items-center justify-center space-y-[3.5vh]">
              <span className="text-orange-400 font-bold uppercase tracking-widest text-[clamp(17px,2.2vmin,24px)]">
                Complete The Word
              </span>
              <div className="flex flex-wrap items-center justify-center gap-x-[1.6vw] gap-y-[1.5vh] font-mono font-black text-[clamp(30px,6.2vmin,72px)] leading-none uppercase select-none">
                {roomState.currentQuestion.question.split(' ').map((char, idx) => (
                  <span
                    key={idx}
                    className={char === '_' ? 'text-orange-500/80' : 'text-white'}
                  >
                    {char}
                  </span>
                ))}
              </div>
              {(roomState.currentQuestion.autocompleteCategory || roomState.currentQuestion.category) && (
                <span className="text-neutral-400 font-bold uppercase tracking-widest text-[clamp(16px,2.1vmin,24px)]">
                  Category:{' '}
                  <span className="text-white">
                    {roomState.currentQuestion.autocompleteCategory || roomState.currentQuestion.category}
                  </span>
                </span>
              )}
            </div>
          )}

          {/* ODD ONE OUT MODE DISPLAY */}
          {!hasEmojis && !isWordCount && roomState.currentQuestion.mode === 'ODD_ONE_OUT' && roomState.currentQuestion.oddOneOutItems && (
            <div className="my-auto w-full max-w-[82vw] flex flex-col items-center justify-center space-y-[3.8vh]">
              <span className="text-orange-400 font-bold uppercase tracking-widest text-[clamp(17px,2.2vmin,24px)]">
                Spot The Odd One Out
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[8vw] gap-y-[3vh] text-left">
                {roomState.currentQuestion.oddOneOutItems.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-[1.5vw]">
                    <span className="w-[1.6vmin] h-[1.6vmin] min-w-[10px] min-h-[10px] max-w-[16px] max-h-[16px] rounded-full bg-orange-500 shrink-0 shadow-[0_0_12px_rgba(249,115,22,0.5)]" />
                    <h2 className="text-[clamp(30px,5vmin,56px)] font-extrabold text-white leading-snug">
                      {item}
                    </h2>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* UNSCRAMBLE MODE DISPLAY */}
          {!hasEmojis && !isWordCount && roomState.currentQuestion.mode === 'UNSCRAMBLE' && (
            <div className="my-auto max-w-[92vw] flex flex-col items-center justify-center space-y-[3.5vh]">
              <span className="text-orange-400 font-bold uppercase tracking-widest text-[clamp(17px,2.2vmin,24px)]">
                Correct The Word
              </span>
              <div className="flex flex-wrap items-center justify-center gap-x-[1.6vw] gap-y-[1.5vh] font-mono font-black text-[clamp(32px,6.5vmin,76px)] leading-none uppercase select-none text-white">
                {roomState.currentQuestion.question.split(' ').map((char, idx) => (
                  <span key={idx}>{char}</span>
                ))}
              </div>
              {(roomState.currentQuestion.autocompleteCategory || roomState.currentQuestion.category) && (
                <span className="text-neutral-400 font-bold uppercase tracking-widest text-[clamp(16px,2.1vmin,24px)]">
                  Category:{' '}
                  <span className="text-white">
                    {roomState.currentQuestion.autocompleteCategory || roomState.currentQuestion.category}
                  </span>
                </span>
              )}
            </div>
          )}

          {/* CLASSIC TRIVIA QUESTION DISPLAY */}
          {!hasEmojis &&
            !isWordCount &&
            roomState.currentQuestion.mode !== 'FILL_IN_THE_BLANKS' &&
            roomState.currentQuestion.mode !== 'TRUE_FALSE' &&
            roomState.currentQuestion.mode !== 'ORDER' &&
            roomState.currentQuestion.mode !== 'AUTOCOMPLETE' &&
            roomState.currentQuestion.mode !== 'ODD_ONE_OUT' &&
            roomState.currentQuestion.mode !== 'UNSCRAMBLE' && (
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

            {(winnerNotice?.winner?.timeTakenMs || roomState.lastResult?.winner?.timeTakenMs) && (
              <div className="flex items-center gap-[0.6vw] text-orange-400 font-bold text-[clamp(18px,2.4vmin,26px)]">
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

      <CookieConsentBanner
        visible={cookieConsent === 'unset'}
        onAccept={handleAcceptCookies}
        onDecline={handleDeclineCookies}
      />
    </div>
  );
};

