"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { getGame } from "@/lib/games";
import { useProfile } from "@/lib/useProfile";
import { riseItem, staggerShow } from "@/components/motion/enter";

export default function ActivityPage() {
  const { profile } = useProfile();

  return (
    <motion.main
      initial="hidden"
      animate="show"
      variants={staggerShow}
      className="px-4 pt-12 pb-28 space-y-5"
    >
      <motion.header variants={riseItem}>
        <p className="eyebrow">This device</p>
        <h1 className="title-hero mt-2 text-5xl text-white">Activity</h1>
        <span className="title-rule" />
        <p className="mt-3 text-sm text-white/50">Your offline play history — stored on this device.</p>
      </motion.header>
      {profile.activity.length === 0 ? (
        <motion.div
          variants={riseItem}
          className="rounded-3xl border border-dashed border-white/15 p-8 text-center text-white/40 text-sm"
        >
          Play a game to light this up.
        </motion.div>
      ) : (
        <ul className="space-y-2">
          {profile.activity.map((a) => {
            const g = getGame(a.gameId);
            return (
              <motion.li key={a.id} variants={riseItem}>
                <Link
                  href={`/game/${a.gameId}`}
                  className="row-lift flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <span className="text-xl">{g?.emoji ?? "🎮"}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{g?.title ?? a.gameId}</p>
                    <p className="text-xs text-white/45">
                      {a.label} · {new Date(a.at).toLocaleString()}
                    </p>
                  </div>
                  <span className="text-violet-300 text-xs">
                    {a.type === "want" ? "WANT" : a.type === "score" ? `${a.score}` : "PLAYED"}
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      )}
    </motion.main>
  );
}
