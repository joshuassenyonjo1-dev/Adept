"use client";

import { use, useState } from "react";
import Link from "next/link";
import { getGame } from "@/lib/games";
import { GamePlayer } from "@/games/GamePlayer";
import { useProfile } from "@/lib/useProfile";
import { notFound } from "next/navigation";

export default function GamePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const game = getGame(id);
  const { markPlayed } = useProfile();
  const [phase, setPhase] = useState<"howto" | "play" | "done">("howto");
  const [lastScore, setLastScore] = useState<number | undefined>();

  if (!game) notFound();

  const finish = (score?: number) => {
    setLastScore(score);
    markPlayed(game.id, score);
    setPhase("done");
  };

  return (
    <main className="min-h-[100dvh] px-4 pt-12 pb-10 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <Link href="/discover" className="text-sm text-white/50">
          ← Hub
        </Link>
        <span className="text-xs uppercase tracking-wider text-white/40">{game.genres[0]}</span>
      </div>

      {phase === "howto" && (
        <div className="flex-1 flex flex-col">
          <p className="text-4xl mb-2">{game.emoji}</p>
          <h1 className="font-display text-3xl text-white">{game.title}</h1>
          <p className="mt-2 text-white/60">{game.tagline}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/50">
            <span className="rounded-full border border-white/15 px-3 py-1">{game.players} players</span>
            <span className="rounded-full border border-white/15 px-3 py-1">{game.minutes}</span>
            <span className="rounded-full border border-white/15 px-3 py-1">{game.energy} energy</span>
          </div>

          <section className="mt-8 space-y-5 flex-1">
            <div>
              <h2 className="text-xs uppercase tracking-wider text-violet-300 mb-2">How to play</h2>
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
          </section>

          <button
            type="button"
            onClick={() => setPhase("play")}
            className="mt-8 w-full rounded-full bg-violet-500 py-4 font-semibold shadow-lg shadow-violet-500/40"
          >
            Start playing
          </button>
        </div>
      )}

      {phase === "play" && (
        <div className="flex-1">
          <h1 className="font-display text-2xl text-white mb-4">{game.title}</h1>
          <GamePlayer gameId={game.id} onComplete={finish} />
        </div>
      )}

      {phase === "done" && (
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
          <p className="text-5xl">🙌</p>
          <h2 className="font-display text-3xl text-white">Nice round</h2>
          {lastScore !== undefined ? (
            <p className="text-violet-200 text-lg">{lastScore} points saved</p>
          ) : (
            <p className="text-white/60">Marked as Played on your profile.</p>
          )}
          <div className="flex gap-3 mt-4">
            <button
              type="button"
              onClick={() => setPhase("play")}
              className="rounded-full bg-white/10 px-6 py-3 text-sm"
            >
              Play again
            </button>
            <Link href="/me" className="rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold">
              View library
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
