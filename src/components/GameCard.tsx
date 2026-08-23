"use client";

import Link from "next/link";
import { useRef, type CSSProperties, type PointerEvent } from "react";
import type { GameMeta } from "@/lib/games";
import { useProfile } from "@/lib/useProfile";

function calmMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function GameCard({
  game,
  featured = false,
}: {
  game: GameMeta;
  featured?: boolean;
}) {
  const { profile, toggleWant, markPlayed } = useProfile();
  const wanted = profile.want.includes(game.id);
  const played = profile.played.includes(game.id);
  const cardRef = useRef<HTMLElement>(null);

  // ponytail: pointer-driven CSS vars, no rAF — ceiling is one hovered card at a time.
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el || calmMotion()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--tilt-x", `${(-y * 7).toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${(x * 8).toFixed(2)}deg`);
    el.style.setProperty("--glare-x", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--glare-y", `${((y + 0.5) * 100).toFixed(1)}%`);
  };

  const onLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`game-card relative overflow-hidden rounded-[28px] border border-white/10 ${
        featured ? "card-featured min-h-[420px]" : "min-h-[220px]"
      }`}
      style={{
        "--card-accent": game.accent,
        background: `radial-gradient(circle at 20% 20%, ${game.accent}55, transparent 45%), linear-gradient(160deg, #1a1028 0%, #050505 70%)`,
      } as CSSProperties}
    >
      <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
      <div className="card-glare" />
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-3xl mb-2">{game.emoji}</p>
            <h3 className={`title-hero text-white ${featured ? "text-4xl" : "text-2xl"}`}>
              {game.title}
            </h3>
            <p className="mt-2 text-sm text-white/60">{game.tagline}</p>
          </div>
          <span className="rounded-full bg-black/40 px-2 py-1 text-[10px] uppercase tracking-wider text-white/50 border border-white/10">
            {game.energy}
          </span>
        </div>

        <div className="flex items-end justify-between gap-3 mt-6">
          <button
            type="button"
            onClick={() => toggleWant(game.id)}
            className="glass-panel flex h-20 w-20 flex-col items-center justify-center rounded-2xl"
          >
            <span className="text-2xl leading-none">{wanted ? "✓" : "+"}</span>
            <span className="text-[10px] font-bold tracking-widest text-white/80">WANT</span>
          </button>

          <div className="flex flex-col items-end gap-2">
            {played ? (
              <span className="rounded-full bg-rose-500/90 px-3 py-1 text-xs font-semibold text-white">
                Played
              </span>
            ) : (
              <button
                type="button"
                onClick={() => markPlayed(game.id)}
                className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70 border border-white/10"
              >
                Mark played
              </button>
            )}
            <Link
              href={`/game/${game.id}`}
              className="btn-play rounded-full bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/30"
            >
              Play →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
