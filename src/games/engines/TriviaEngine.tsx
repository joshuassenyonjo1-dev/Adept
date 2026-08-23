"use client";

import { useMemo, useState } from "react";
import { pickN } from "@/lib/shuffle";
import { SCRIPTURE_TRIVIA, type TriviaItem } from "@/games/content/scriptureTrivia";

export function TriviaEngine({
  onComplete,
}: {
  onComplete: (score: number) => void;
}) {
  const categories = useMemo(() => {
    const set = new Set(SCRIPTURE_TRIVIA.map((q) => q.category));
    return ["Mixed", ...Array.from(set).sort()];
  }, []);
  const [cat, setCat] = useState("Mixed");
  const [started, setStarted] = useState(false);
  const rounds = 3;
  const perRound = 8;

  const questions = useMemo(() => {
    if (!started) return [] as TriviaItem[];
    const pool =
      cat === "Mixed"
        ? SCRIPTURE_TRIVIA
        : SCRIPTURE_TRIVIA.filter((q) => q.category === cat);
    return pickN(pool, rounds * perRound);
  }, [cat, started]);

  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);

  if (!started) {
    return (
      <div className="space-y-4">
        <p className="text-white/70 text-sm">Pick a category, then crush 3 rounds.</p>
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
          {questions.length} questions · {rounds} rounds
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

  const choose = (choice: string) => {
    if (picked) return;
    setPicked(choice);
    if (choice === q.answer) {
      setScore((s) => s + (q.difficulty === "hard" ? 15 : q.difficulty === "medium" ? 10 : 5));
    }
    window.setTimeout(() => {
      setPicked(null);
      setIdx((i) => i + 1);
    }, 700);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs text-white/50">
        <span>
          Round {roundNum}/{rounds}
        </span>
        <span>{score} pts</span>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
        <p className="text-xs uppercase tracking-wider text-violet-300/80 mb-2">
          {q.category} · {q.difficulty}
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
      {picked && q.explanation ? (
        <p className="text-xs text-white/50">{q.explanation}</p>
      ) : null}
    </div>
  );
}
