"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { GenreBubbles } from "@/components/GenreBubbles";
import { useProfile } from "@/lib/useProfile";
import { riseItem, staggerShow } from "@/components/motion/enter";

export default function OnboardingPage() {
  const { profile, setProfile } = useProfile();
  const [selected, setSelected] = useState<string[]>(profile.genres);
  const router = useRouter();

  const toggle = (g: string) => {
    setSelected((prev) => (prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]));
  };

  const continueNext = () => {
    setProfile({
      ...profile,
      genres: selected,
      onboarded: true,
      name: profile.name || "Rea",
      handle: profile.handle || "@rea",
    });
    router.push("/discover");
  };

  return (
    <motion.main
      initial="hidden"
      animate="show"
      variants={staggerShow}
      className="min-h-[100dvh] px-5 pt-14 pb-10 flex flex-col"
    >
      <motion.button
        variants={riseItem}
        type="button"
        onClick={() => router.back()}
        className="text-white/50 text-sm mb-4 w-fit"
      >
        ← Back
      </motion.button>
      <motion.div variants={riseItem}>
        <p className="eyebrow">Onboarding</p>
        <h1 className="title-hero mt-2 text-5xl text-white leading-[0.9] max-w-[16rem]">
          Pick your favorite genres
        </h1>
        <span className="title-rule" />
        <p className="mt-3 text-sm text-white/50">We’ll highlight games that match your vibe.</p>
      </motion.div>
      <motion.div variants={riseItem} className="flex-1 mt-4">
        <GenreBubbles selected={selected} onToggle={toggle} />
      </motion.div>
      <motion.div variants={riseItem} className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            setProfile({ ...profile, onboarded: true });
            router.push("/discover");
          }}
          className="text-sm text-white/50 px-2"
        >
          Skip
        </button>
        <button
          type="button"
          onClick={continueNext}
          className="btn-play rounded-full bg-violet-500 px-8 py-3.5 font-semibold shadow-lg shadow-violet-500/40"
        >
          Continue →
        </button>
      </motion.div>
    </motion.main>
  );
}
