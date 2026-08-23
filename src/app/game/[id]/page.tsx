"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { getGame } from "@/lib/games";
import { GamePlayer } from "@/games/GamePlayer";
import { useProfile } from "@/lib/useProfile";
import { notFound } from "next/navigation";
import { riseItem, staggerShow } from "@/components/motion/enter";
import {
  DIFFICULTIES,
  DIFFICULTY_RULES,
  parseDifficulty,
  type Difficulty,
} from "@/lib/difficulty";

type Count = 3 | 2 | 1 | "go";

function calmMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function GamePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const game = getGame(id);
  const { markPlayed, profile, setDifficulty, hydrated } = useProfile();
  const [phase, setPhase] = useState<"howto" | "play" | "done">("howto");
  const [lastScore, setLastScore] = useState<number | undefined>();
  const [count, setCount] = useState<Count | null>(null);
  const [picked, setPicked] = useState<Difficulty | null>(null);

  // ponytail: setTimeout beat chain — ceiling is one overlay; swap to WAAPI timeline if we add skip/hold.
  useEffect(() => {
    if (count === null) return;
    const wait = count === "go" ? 420 : 620;
    const t = window.setTimeout(() => {
      if (count === 3) setCount(2);
      else if (count === 2) setCount(1);
      else if (count === 1) setCount("go");
      else {
        setCount(null);
        setPhase("play");
      }
    }, wait);
    return () => window.clearTimeout(t);
  }, [count]);

  if (!game) notFound();

  const difficulty = picked ?? parseDifficulty(hydrated ? profile.difficulties?.[game.id] : undefined);

  const chooseDiff = (d: Difficulty) => {
    setPicked(d);
    setDifficulty(game.id, d);
  };

  const finish = (score?: number) => {
    setLastScore(score);
    markPlayed(game.id, score);
    setPhase("done");
  };

  const startPlay = () => {
    if (calmMotion()) {
      setPhase("play");
      return;
    }
    setCount(3);
  };

  return (
    <main className="min-h-[100dvh] px-4 pt-12 pb-10 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <Link href="/discover" className="text-sm text-white/50">
          ← Hub
        </Link>
        <span className="eyebrow text-white/40">{game.genres[0]}</span>
      </div>

      {phase === "howto" && (
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerShow}
          className="flex-1 flex flex-col"
        >
          <motion.div variants={riseItem}>
            <p className="text-6xl leading-none mb-4">{game.emoji}</p>
            <p className="eyebrow">How to play</p>
            <h1 className="title-hero mt-2 text-5xl italic text-white sm:text-6xl">{game.title}</h1>
            <span className="title-rule" />
            <p className="mt-3 text-white/60">{game.tagline}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/50">
              <span className="rounded-full border border-white/15 px-3 py-1">{game.players} players</span>
              <span className="rounded-full border border-white/15 px-3 py-1">{game.minutes}</span>
              <span className="rounded-full border border-white/15 px-3 py-1">{game.energy} energy</span>
            </div>
          </motion.div>

          <motion.section variants={riseItem} className="mt-8 space-y-5 flex-1">
            <div>
              <h2 className="eyebrow text-violet-300 mb-2">Goal</h2>
              <p className="text-white/80 text-sm leading-relaxed">{game.howTo.goal}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-2">Setup</h3>
              <ul className="space-y-1.5 text-sm text-white/65 list-disc pl-5">
                {game.howTo.setup.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-2">Rules</h3>
              <ul className="space-y-1.5 text-sm text-white/65 list-disc pl-5">
                {game.howTo.rules.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            {game.howTo.tips ? (
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-sm text-white/60">
                {game.howTo.tips.join(" ")}
              </div>
            ) : null}
            <div>
              <h3 className="text-sm font-semibold text-white mb-2">Difficulty</h3>
              <div className="grid grid-cols-2 gap-2">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => chooseDiff(d)}
                    className={`rounded-2xl border px-3 py-2.5 text-left ${
                      difficulty === d
                        ? "border-white bg-violet-500/40 text-white"
                        : "border-white/15 bg-white/5 text-white/70"
                    }`}
                  >
                    <p className="text-sm font-semibold">{DIFFICULTY_RULES[d].label}</p>
                    <p className="text-[11px] text-white/50 leading-snug">{DIFFICULTY_RULES[d].blurb}</p>
                  </button>
                ))}
              </div>
            </div>
          </motion.section>

          <motion.button
            variants={riseItem}
            type="button"
            onClick={startPlay}
            className="btn-play mt-8 w-full rounded-full bg-violet-500 py-4 font-semibold shadow-lg shadow-violet-500/40"
          >
            Start playing · {DIFFICULTY_RULES[difficulty].label}
          </motion.button>
        </motion.div>
      )}

      {phase === "play" && (
        <div className="play-shell flex-1">
          <h1 className="title-hero text-3xl italic text-white mb-4">{game.title}</h1>
          <p className="text-xs text-white/40 mb-3 uppercase tracking-wider">
            {DIFFICULTY_RULES[difficulty].label}
          </p>
          <GamePlayer gameId={game.id} difficulty={difficulty} onComplete={finish} />
        </div>
      )}

      {phase === "done" && (
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerShow}
          className="flex-1 flex flex-col items-center justify-center text-center gap-4"
        >
          <motion.p variants={riseItem} className="text-5xl">
            🙌
          </motion.p>
          <motion.h2 variants={riseItem} className="title-hero text-5xl text-white">
            Nice round
          </motion.h2>
          <motion.div variants={riseItem}>
            {lastScore !== undefined ? (
              <p className="text-violet-200 text-lg">{lastScore} points saved</p>
            ) : (
              <p className="text-white/60">Marked as Played on your profile.</p>
            )}
          </motion.div>
          <motion.div variants={riseItem} className="flex gap-3 mt-4">
            <button
              type="button"
              onClick={startPlay}
              className="rounded-full bg-white/10 px-6 py-3 text-sm"
            >
              Play again
            </button>
            <Link href="/me" className="btn-play rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold">
              View library
            </Link>
          </motion.div>
        </motion.div>
      )}

      <AnimatePresence>
        {count !== null ? (
          <motion.div
            className="count-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="status"
            aria-live="assertive"
          >
            <motion.p
              key={String(count)}
              initial={{ opacity: 0, scale: 1.45 }}
              animate={{ opacity: 1, scale: 1 }}
              className="count-num"
            >
              {count === "go" ? "PLAY" : count}
            </motion.p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
