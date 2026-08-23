"use client";

import { useMemo } from "react";
import { GAMES } from "@/lib/games";
import { GameCard } from "@/components/GameCard";
import { useProfile } from "@/lib/useProfile";

export default function DiscoverPage() {
  const { profile } = useProfile();

  const featured = useMemo(() => {
    const preferred = GAMES.filter((g) => g.genres.some((x) => profile.genres.includes(x)));
    return preferred[0] || GAMES.find((g) => g.id === "adept-blitz") || GAMES[0];
  }, [profile.genres]);

  const rest = GAMES.filter((g) => g.id !== featured.id);

  return (
    <main className="px-4 pt-12 pb-28 space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.2em] text-violet-300/80">Discover</p>
        <h1 className="font-display text-3xl text-white mt-1">Tonight’s table</h1>
        <p className="text-sm text-white/50 mt-1">
          Party games for faith crews — built for Rea’s kind of night.
        </p>
      </header>

      <section>
        <p className="mb-3 text-xs uppercase tracking-wider text-white/40">Featured</p>
        <GameCard game={featured} featured />
      </section>

      <section className="space-y-4">
        <p className="text-xs uppercase tracking-wider text-white/40">All games</p>
        {rest.map((g) => (
          <GameCard key={g.id} game={g} />
        ))}
      </section>
    </main>
  );
}
