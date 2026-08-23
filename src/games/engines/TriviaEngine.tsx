"use client";

import { useEffect, useMemo, useState } from "react";
import { pickN } from "@/lib/shuffle";
import { SCRIPTURE_TRIVIA, type TriviaItem } from "@/games/content/scriptureTrivia";
import {
  DIFFICULTY_RULES,
  filterByDifficulty,
  nextStreak,
  scoreCorrect,
  type Difficulty,
} from "@/lib/difficulty";

export function TriviaEngine({
  onComplete,
  difficulty = "medium",
  items = SCRIPTURE_TRIVIA,
}: {
  onComplete: (score: number) => void;
  difficulty?: Difficulty;
  items?: TriviaItem[];
}) {
  const rules = DIFFICULTY_RULES[difficulty];
  const categories = useMemo(() => {
    const set = new Set(items.map((q) => q.category));
    return ["Mixed", ...Array.from(set).sort()];
  }, [items]);
  const [cat, setCat] = useState("Mixed");
  const [started, setStarted] = useState(false);
  const perRound = difficulty === "easy" ? 6 : difficulty === "insane" ? 10 : 8;
  const rounds = difficulty === "easy" ? 2 : difficulty === "insane" ? 4 : 3;

  const questions = useMemo(() => {
    if (!started) return [] as TriviaItem[];
    const byCat =
      cat === "Mixed" ? items : items.filter((q) => q.category === cat);
    const exact = filterByDifficulty(byCat, difficulty);
    // ponytail: Insane wants 40 Qs; widen to Hard if the obscure bank is still thin
    const pool =
      difficulty === "insane" && exact.length < rounds * perRound
        ? [...exact, ...filterByDifficulty(byCat, "hard")]
        : exact;
    return pickN(pool, rounds * perRound);
  }, [cat, started, difficulty, rounds, perRound, items]);

  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(rules.seconds);

  useEffect(() => {
    setSeconds(rules.seconds);
  }, [idx, rules.seconds]);

  useEffect(() => {
    if (!started || picked || idx >= questions.length || !rules.timed) return;
    const id = window.setInterval(() => {
      setSeconds((s) => {
        if (s > 1) return s - 1;
        window.setTimeout(() => choose(null), 0);
        return 0;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [started, picked, idx, questions.length, rules.timed]);

  const choose = (choice: string | null) => {
    if (picked) return;
    const q = questions[idx];
    if (!q) return;
    const mark = choice ?? "—";
    setPicked(mark);
    const ok = choice === q.answer;
    const next = nextStreak(streak, ok);
    if (ok) setScore((s) => s + scoreCorrect(difficulty, next));
    setStreak(next);
    window.setTimeout(() => {
      setPicked(null);
      setIdx((i) => i + 1);
    }, ok ? 650 : 900);
  };

  if (!started) {
    return (
      <div className="space-y-4">
        <p className="text-white/70 text-sm">
          {rules.label}: {rounds} rounds × {perRound} Qs
          {rules.timed ? ` · ${rules.seconds}s each` : ""}. Streaks stack points.
        </p>
        <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full px-3 py-1.5 text-sm border ${
                cat === c
                  ? "border-white bg-violet-500/40 text-white"
                  : "border-white/15 bg-white/5 text-white/70"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setStarted(true);
            setIdx(0);
            setScore(0);
            setStreak(0);
            setPicked(null);
          }}
          className="w-full rounded-full bg-violet-500 py-3.5 font-semibold"
        >
          Start trivia
        </button>
      </div>
    );
  }

  if (idx >= questions.length) {
    return (
      <div className="text-center space-y-4 py-8">
        <p className="font-display text-4xl text-white">{score} pts</p>
        <p className="text-white/60">
          {questions.length} questions · {rounds} rounds · {rules.label}
        </p>
        <button
          type="button"
          onClick={() => onComplete(score)}
          className="rounded-full bg-violet-500 px-8 py-3 font-semibold"
        >
          Save score & finish
        </button>
      </div>
    );
  }

  const q = questions[idx];
  const roundNum = Math.floor(idx / perRound) + 1;

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs text-white/50">
        <span>
          Round {roundNum}/{rounds}
          {difficulty !== "easy" ? ` · ${q.category}` : ""}
        </span>
        <span>
          {score} pts
          {streak > 1 ? ` · ×${streak}` : ""}
          {rules.timed ? ` · ${seconds}s` : ""}
        </span>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
        <p className="text-xs uppercase tracking-wider text-violet-300/80 mb-2">
          {q.difficulty}
          {difficulty === "insane" ? " · no hints" : ""}
        </p>
        <p className="text-lg font-semibold text-white leading-snug">{q.question}</p>
      </div>
      <div className="grid gap-2">
        {q.choices.map((c) => {
          const correct = picked && c === q.answer;
          const wrong = picked === c && c !== q.answer;
          return (
            <button
              key={c}
              type="button"
              onClick={() => choose(c)}
              className={`rounded-2xl px-4 py-3 text-left text-sm font-medium border transition ${
                correct
                  ? "border-emerald-400 bg-emerald-500/30 text-white"
                  : wrong
                    ? "border-rose-400 bg-rose-500/20 text-white"
                    : "border-white/10 bg-white/5 text-white/90 hover:bg-white/10"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>
      {picked && q.explanation && difficulty !== "insane" ? (
        <p className="text-xs text-white/50">
          {q.verse ? `${q.verse} · ` : ""}
          {q.explanation}
        </p>
      ) : null}
    </div>
  );
}
