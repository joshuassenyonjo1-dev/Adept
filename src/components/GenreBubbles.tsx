"use client";

import type { CSSProperties } from "react";
import { motion } from "motion/react";
import type { Genre } from "@/lib/games";
import { GENRES } from "@/lib/games";

const layout: Record<Genre, { x: string; y: string; size: string }> = {
  Adventure: { x: "8%", y: "6%", size: "7.5rem" },
  Party: { x: "42%", y: "2%", size: "6.5rem" },
  Trivia: { x: "70%", y: "12%", size: "6rem" },
  Family: { x: "18%", y: "38%", size: "6.2rem" },
  Worship: { x: "55%", y: "34%", size: "7rem" },
  Icebreakers: { x: "78%", y: "48%", size: "5.8rem" },
  Strategy: { x: "6%", y: "68%", size: "5.5rem" },
  Chaos: { x: "40%", y: "66%", size: "6.8rem" },
};

export function GenreBubbles({
  selected,
  onToggle,
}: {
  selected: string[];
  onToggle: (g: string) => void;
}) {
  return (
    <div className="relative mx-auto h-[420px] w-full max-w-md">
      {GENRES.map((g, i) => {
        const pos = layout[g.id];
        const on = selected.includes(g.id);
        return (
          <span
            key={g.id}
            className="bubble-float absolute"
            style={
              {
                left: pos.x,
                top: pos.y,
                width: pos.size,
                height: pos.size,
                "--float-delay": `${i * 0.35}s`,
                "--float-dur": `${5.4 + (i % 3) * 0.8}s`,
              } as CSSProperties
            }
          >
            <motion.button
              type="button"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.05, type: "spring", stiffness: 260, damping: 18 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => onToggle(g.id)}
              className={`flex h-full w-full flex-col items-center justify-center rounded-full border-2 backdrop-blur-md transition ${
                on
                  ? "border-white bg-violet-500/35 text-white shadow-[0_0_30px_rgba(168,85,247,0.45)]"
                  : "border-white/10 bg-white/5 text-white/70"
              }`}
            >
              <span className="text-2xl">{g.emoji}</span>
              <span className="mt-1 text-xs font-semibold">{g.label}</span>
            </motion.button>
          </span>
        );
      })}
    </div>
  );
}
