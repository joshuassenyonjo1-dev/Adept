"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { GAMES, GENRES } from "@/lib/games";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState<string | null>(null);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    return GAMES.filter((g) => {
      const genreOk = !genre || g.genres.includes(genre as never);
      const textOk =
        !query ||
        g.title.toLowerCase().includes(query) ||
        g.tagline.toLowerCase().includes(query) ||
        g.genres.join(" ").toLowerCase().includes(query);
      return genreOk && textOk;
    });
  }, [q, genre]);

  return (
    <main className="px-4 pt-12 pb-28 space-y-5">
      <h1 className="font-display text-3xl text-white">Search</h1>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Trivia, charades, blitz…"
        className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none focus:border-violet-400"
      />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setGenre(null)}
          className={`rounded-full px-3 py-1.5 text-xs border ${
            !genre ? "border-white bg-violet-500/40" : "border-white/15 bg-white/5 text-white/60"
          }`}
        >
          All
        </button>
        {GENRES.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGenre(g.id)}
            className={`rounded-full px-3 py-1.5 text-xs border ${
              genre === g.id
                ? "border-white bg-violet-500/40"
                : "border-white/15 bg-white/5 text-white/60"
            }`}
          >
            {g.emoji} {g.label}
          </button>
        ))}
      </div>
      <ul className="space-y-2">
        {results.map((g) => (
          <li key={g.id}>
            <Link
              href={`/game/${g.id}`}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
            >
              <span className="text-2xl">{g.emoji}</span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate">{g.title}</p>
                <p className="text-xs text-white/45 truncate">{g.tagline}</p>
              </div>
              <span className="text-white/30">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
