"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { GAMES, GENRES } from "@/lib/games";
import { riseItem, staggerShow } from "@/components/motion/enter";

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
    <motion.main
      initial="hidden"
      animate="show"
      variants={staggerShow}
      className="px-4 pt-12 pb-28 space-y-5"
    >
      <motion.header variants={riseItem}>
        <p className="eyebrow">Find a table</p>
        <h1 className="title-hero mt-2 text-5xl text-white">Search</h1>
        <span className="title-rule" />
      </motion.header>
      <motion.input
        variants={riseItem}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Trivia, charades, blitz…"
        className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none focus:border-violet-400"
      />
      <motion.div variants={riseItem} className="flex flex-wrap gap-2">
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
      </motion.div>
      <ul className="space-y-2">
        {results.map((g) => (
          <li key={g.id}>
            <Link
              href={`/game/${g.id}`}
              className="row-lift flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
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
    </motion.main>
  );
}
