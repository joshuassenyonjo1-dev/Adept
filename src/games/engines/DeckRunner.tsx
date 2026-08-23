"use client";

import { useEffect, useMemo, useState } from "react";
import { pickN } from "@/lib/shuffle";
import {
  DIFFICULTY_RULES,
  filterByDifficulty,
  nextStreak,
  scoreCorrect,
  type Difficulty,
} from "@/lib/difficulty";

type Props<T> = {
  items: T[];
  difficulty?: Difficulty;
  roundSize?: number;
  renderCard: (item: T, index: number, total: number) => React.ReactNode;
  onComplete: (stats: { seen: number; score: number }) => void;
  completeLabel?: string;
  allowSkip?: boolean;
};

export function DeckRunner<T>({
  items,
  difficulty = "medium",
  roundSize,
  renderCard,
  onComplete,
  completeLabel = "Save score & finish",
  allowSkip = true,
}: Props<T>) {
  const rules = DIFFICULTY_RULES[difficulty];
  const size = roundSize ?? rules.roundSize;
  const pool = useMemo(
    () => filterByDifficulty(items as { difficulty?: string }[], difficulty) as T[],
    [items, difficulty],
  );
  const deck = useMemo(() => pickN(pool, size), [pool, size]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [seconds, setSeconds] = useState(rules.seconds);
  const done = i >= deck.length;

  useEffect(() => {
    setSeconds(rules.seconds);
  }, [i, rules.seconds]);

  useEffect(() => {
    if (done || !rules.timed) return;
    const id = window.setInterval(() => {
      setSeconds((s) => {
        if (s > 1) return s - 1;
        window.setTimeout(() => advance(false), 0);
        return 0;
      });
    }, 1000);
    return () => clearInterval(id);
    // ponytail: advance closes over latest streak/score; interval resets each card
  }, [done, rules.timed, i]);

  const advance = (completed: boolean) => {
    const next = nextStreak(streak, completed);
    if (completed) setScore((s) => s + scoreCorrect(difficulty, next));
    setStreak(next);
    setI((x) => x + 1);
  };

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <p className="font-display text-3xl text-white">{score} pts</p>
        <p className="text-white/60">
          {deck.length} prompts · {rules.label}
        </p>
        <button
          type="button"
          onClick={() => onComplete({ seen: deck.length, score })}
          className="rounded-full bg-violet-500 px-8 py-3 font-semibold text-white shadow-lg shadow-violet-500/30"
        >
          {completeLabel}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm text-white/50">
        <span>
          {i + 1} / {deck.length}
        </span>
        <span>
          {score} pts
          {streak > 1 ? ` · ×${streak}` : ""}
          {rules.timed ? ` · ${seconds}s` : ""}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full bg-violet-400 transition-all"
          style={{ width: `${((i + 1) / deck.length) * 100}%` }}
        />
      </div>
      {renderCard(deck[i], i, deck.length)}
      <div className={allowSkip ? "grid grid-cols-2 gap-2" : ""}>
        {allowSkip ? (
          <button
            type="button"
            onClick={() => advance(false)}
            className="rounded-2xl bg-white/10 py-3.5 font-semibold text-white/80"
          >
            Skip
          </button>
        ) : null}
        <button
          type="button"
          onClick={() => advance(true)}
          className="rounded-2xl bg-violet-500 py-3.5 font-semibold text-white"
        >
          Done
        </button>
      </div>
    </div>
  );
}
