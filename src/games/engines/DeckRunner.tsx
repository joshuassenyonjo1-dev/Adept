"use client";

import { useMemo, useState } from "react";
import { shuffle } from "@/lib/shuffle";

type Props<T> = {
  items: T[];
  roundSize?: number;
  renderCard: (item: T, index: number, total: number) => React.ReactNode;
  onComplete: (stats: { seen: number }) => void;
  completeLabel?: string;
};

export function DeckRunner<T>({
  items,
  roundSize = 12,
  renderCard,
  onComplete,
  completeLabel = "Finish & mark played",
}: Props<T>) {
  const deck = useMemo(() => shuffle(items).slice(0, roundSize), [items, roundSize]);
  const [i, setI] = useState(0);
  const done = i >= deck.length;

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <p className="font-display text-3xl text-white">Round complete</p>
        <p className="text-white/60">You worked through {deck.length} prompts.</p>
        <button
          type="button"
          onClick={() => onComplete({ seen: deck.length })}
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
        <div className="h-1.5 flex-1 mx-3 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-violet-400 transition-all"
            style={{ width: `${((i + 1) / deck.length) * 100}%` }}
          />
        </div>
      </div>
      {renderCard(deck[i], i, deck.length)}
      <button
        type="button"
        onClick={() => setI((x) => x + 1)}
        className="mt-2 w-full rounded-2xl bg-white/10 py-3.5 font-semibold text-white backdrop-blur hover:bg-white/15"
      >
        Next
      </button>
    </div>
  );
}
