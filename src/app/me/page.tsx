"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { GAMES, getGame } from "@/lib/games";
import { useProfile } from "@/lib/useProfile";
import { riseItem, staggerShow } from "@/components/motion/enter";

export default function MePage() {
  const { profile, setProfile } = useProfile();
  const wantGames = profile.want.map((id) => getGame(id)).filter(Boolean);
  const playedGames = profile.played.map((id) => getGame(id)).filter(Boolean);

  return (
    <motion.main
      initial="hidden"
      animate="show"
      variants={staggerShow}
      className="px-4 pt-12 pb-28 space-y-6"
    >
      <motion.header variants={riseItem} className="flex items-center gap-4">
        <div className="relative h-16 w-16 rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-600 flex items-center justify-center text-2xl title-hero shadow-[0_0_28px_rgba(168,85,247,0.45)]">
          {profile.name.slice(0, 1)}
        </div>
        <div className="flex-1">
          <input
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            className="bg-transparent title-hero text-3xl text-white outline-none w-full"
          />
          <input
            value={profile.handle}
            onChange={(e) => setProfile({ ...profile, handle: e.target.value })}
            className="bg-transparent text-sm text-white/45 outline-none w-full"
          />
        </div>
      </motion.header>

      <motion.div variants={riseItem} className="grid grid-cols-4 gap-2 text-center">
        {[
          ["Want", profile.want.length],
          ["Played", profile.played.length],
          ["Games", GAMES.length],
          ["Genres", profile.genres.length],
        ].map(([label, n]) => (
          <div key={label as string} className="rounded-2xl bg-white/5 border border-white/10 py-3">
            <p className="text-[10px] text-amber-300/80">●</p>
            <p className="title-hero text-2xl text-white">{n as number}</p>
            <p className="text-[10px] text-white/45 uppercase tracking-wide">{label as string}</p>
          </div>
        ))}
      </motion.div>

      <motion.section variants={riseItem}>
        <h2 className="eyebrow text-white/40 mb-3">Want</h2>
        {wantGames.length === 0 ? (
          <p className="text-sm text-white/40">Tap + WANT on a game card.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {wantGames.map((g) => (
              <Link
                key={g!.id}
                href={`/game/${g!.id}`}
                className="row-lift rounded-2xl border border-white/10 bg-white/5 p-3"
                style={{
                  background: `linear-gradient(160deg, ${g!.accent}33, #111 80%)`,
                }}
              >
                <p className="text-2xl">{g!.emoji}</p>
                <p className="mt-1 text-sm font-semibold text-white leading-tight">{g!.title}</p>
              </Link>
            ))}
          </div>
        )}
      </motion.section>

      <motion.section variants={riseItem}>
        <h2 className="eyebrow text-white/40 mb-3">Played</h2>
        {playedGames.length === 0 ? (
          <p className="text-sm text-white/40">Finish a round to fill this shelf.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {playedGames.map((g) => (
              <Link
                key={g!.id}
                href={`/game/${g!.id}`}
                className="row-lift rounded-2xl border border-white/10 p-3 relative"
                style={{
                  background: `linear-gradient(160deg, ${g!.accent}44, #0a0a0a 75%)`,
                }}
              >
                <span className="absolute top-2 right-2 rounded-full bg-rose-500/90 px-2 py-0.5 text-[10px] font-semibold">
                  Played
                </span>
                <p className="text-2xl">{g!.emoji}</p>
                <p className="mt-1 text-sm font-semibold text-white leading-tight pr-10">{g!.title}</p>
                {profile.scores[g!.id] !== undefined ? (
                  <p className="text-xs text-violet-200 mt-1">Best {profile.scores[g!.id]}</p>
                ) : null}
              </Link>
            ))}
          </div>
        )}
      </motion.section>

      <p className="text-xs text-white/30 leading-relaxed">
        Offline mode: profile, Want/Played, scores, and activity live in localStorage. Install the PWA
        for home-screen play without a network after first visit.
      </p>
    </motion.main>
  );
}
