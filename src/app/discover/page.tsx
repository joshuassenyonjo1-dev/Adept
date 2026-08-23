"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { GAMES } from "@/lib/games";
import { GameCard } from "@/components/GameCard";
import { useProfile } from "@/lib/useProfile";
import { riseItem, staggerShow } from "@/components/motion/enter";

export default function DiscoverPage() {
  const { profile } = useProfile();

  const featured = useMemo(() => {
    const preferred = GAMES.filter((g) => g.genres.some((x) => profile.genres.includes(x)));
    return preferred[0] || GAMES.find((g) => g.id === "adept-blitz") || GAMES[0];
  }, [profile.genres]);

  const rest = GAMES.filter((g) => g.id !== featured.id);

  return (
    <motion.main
      initial="hidden"
      animate="show"
      variants={staggerShow}
      className="px-4 pt-12 pb-28 space-y-6"
    >
      <motion.header variants={riseItem}>
        <p className="eyebrow">Discover</p>
        <h1 className="title-hero mt-2 text-[3.15rem] text-white sm:text-6xl">Tonight’s table</h1>
        <span className="title-rule" />
        <p className="mt-3 text-sm text-white/50">
          Party games for faith crews — built for Rea’s kind of night.
        </p>
      </motion.header>

      <motion.section variants={riseItem}>
        <p className="mb-3 eyebrow text-white/40">Featured</p>
        <GameCard game={featured} featured />
      </motion.section>

      <motion.section variants={riseItem} className="space-y-4">
        <p className="eyebrow text-white/40">All games</p>
        {rest.map((g) => (
          <GameCard key={g.id} game={g} />
        ))}
      </motion.section>
    </motion.main>
  );
}
