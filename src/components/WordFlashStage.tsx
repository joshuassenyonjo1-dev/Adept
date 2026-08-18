import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WordFlashData } from '../types';

interface WordFlashStageProps {
  flashData?: WordFlashData;
  questionStartTime?: number | null;
  isRoundOver?: boolean;
}

export const WordFlashStage: React.FC<WordFlashStageProps> = ({
  flashData,
  questionStartTime,
  isRoundOver = false,
}) => {
  const [elapsedMs, setElapsedMs] = useState<number>(0);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!questionStartTime || isRoundOver) {
      setElapsedMs(10000);
      return;
    }

    const start = questionStartTime;
    const updateTime = () => {
      const currentElapsed = Date.now() - start;
      setElapsedMs(currentElapsed);
      if (currentElapsed < 10500) {
        animFrameRef.current = requestAnimationFrame(updateTime);
      }
    };

    animFrameRef.current = requestAnimationFrame(updateTime);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [questionStartTime, isRoundOver]);

  if (!flashData) return null;

  const totalDuration = (flashData.durationSeconds || 10) * 1000;
  const isFlashing = elapsedMs < totalDuration && !isRoundOver;
  const progressPercent = Math.min(100, (elapsedMs / totalDuration) * 100);

  // Determine currently active word events
  const activeEvents = flashData.events.filter(
    (ev) => elapsedMs >= ev.startMs && elapsedMs <= ev.startMs + ev.durationMs
  );

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-between relative overflow-hidden my-2">
      {/* Top Banner: KEEP YOUR EYES ON "..." */}
      <div className="w-full max-w-4xl flex items-center justify-center px-2 py-1 z-20 text-center">
        <span className="text-white font-extrabold text-[clamp(22px,2.8vmin,32px)] uppercase tracking-wider">
          KEEP YOUR EYES ON{' '}
          <span className="text-amber-400 font-black underline underline-offset-4 decoration-amber-500">
            "{flashData.targetWord.toUpperCase()}"
          </span>
        </span>
      </div>

      {/* Progress Bar */}
      {isFlashing && (
        <div className="w-full max-w-4xl h-2.5 bg-neutral-900 rounded-full overflow-hidden mt-1 z-20">
          <motion.div
            className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-400"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}

      {/* Rapid Flash Canvas Area */}
      <div className="w-full flex-1 min-h-[46vh] max-h-[62vh] relative my-3 overflow-hidden">
        {/* Subtle grid pattern background */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 107, 0, 0.4) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Ambient Center Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Active Popping Words */}
        <AnimatePresence>
          {isFlashing &&
            activeEvents.map((ev) => {
              const isTarget = ev.word.toLowerCase() === flashData.targetWord.toLowerCase();
              return (
                <motion.div
                  key={ev.id}
                  initial={{ scale: 0.2, opacity: 0, y: 15 }}
                  animate={{ scale: [0.8, 1.25, 1.15], opacity: 1, y: 0 }}
                  exit={{ scale: 0.4, opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    left: `${ev.x}%`,
                    top: `${ev.y}%`,
                    transform: 'translate(-50%, -50%)',
                    color: ev.color || (isTarget ? '#FF6B00' : '#38BDF8'),
                  }}
                  className="font-black select-none tracking-wide text-center drop-shadow-[0_0_30px_rgba(255,255,255,0.6)]"
                >
                  <span className="text-[clamp(36px,5.5vmin,72px)] uppercase leading-none block font-extrabold tracking-wide">
                    {ev.word}
                  </span>
                </motion.div>
              );
            })}
        </AnimatePresence>

        {/* Post-Flash Call to Action */}
        {!isFlashing && !isRoundOver && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10"
          >
            <span className="text-amber-400 text-[clamp(28px,4.5vmin,48px)] font-black leading-tight mb-2">
              Time's Up!
            </span>
            <p className="text-white text-[clamp(22px,3.2vmin,34px)] font-extrabold max-w-2xl leading-snug">
              How many times did{' '}
              <span className="text-amber-400 font-black">"{flashData.targetWord}"</span> appear?
            </p>
            <p className="text-neutral-400 text-[clamp(18px,2.2vmin,24px)] font-semibold mt-3">
              Type your answer on your phone now!
            </p>
          </motion.div>
        )}
      </div>

      {/* Clean bottom spacer */}
      <div className="h-2" />
    </div>
  );
};
