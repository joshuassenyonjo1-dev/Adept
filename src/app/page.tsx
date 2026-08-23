"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useProfile } from "@/lib/useProfile";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { riseItem, staggerShow } from "@/components/motion/enter";

export default function HomePage() {
  const { profile, hydrated } = useProfile();
  const router = useRouter();

  useEffect(() => {
    if (!hydrated) return;
    if (profile.onboarded) router.replace("/discover");
  }, [hydrated, profile.onboarded, router]);

  return (
    <motion.main
      initial="hidden"
      animate="show"
      variants={staggerShow}
      className="flex min-h-[100dvh] flex-col justify-between px-6 pb-10 pt-16"
    >
      <motion.div variants={riseItem}>
        <p className="eyebrow">Faith crews</p>
        <p className="title-hero mt-2 text-7xl text-white sm:text-8xl">Adept</p>
        <span className="title-rule" />
        <p className="mt-4 max-w-[18rem] text-lg text-white/65 leading-snug">
          Faith party games that actually slap — for cells, youth nights, and Rea energy.
        </p>
      </motion.div>

      <motion.div
        variants={riseItem}
        className="floaty relative my-10 aspect-[4/5] w-full overflow-hidden rounded-[36px] border border-white/10"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(168,85,247,0.5), transparent 40%), linear-gradient(165deg,#2a1548,#0a0a0a 60%)",
        }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
          <span className="text-6xl">⚡</span>
          <p className="title-hero text-4xl text-white">50 games. One hub.</p>
          <p className="text-sm text-white/55">Offline after first load. How-to on every game.</p>
        </div>
      </motion.div>

      <motion.div variants={riseItem} className="flex items-center justify-between gap-3">
        <Link href="/discover" className="text-sm text-white/50 px-2">
          Skip
        </Link>
        <Link
          href="/onboarding"
          className="btn-play rounded-full bg-violet-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-violet-500/40"
        >
          Continue →
        </Link>
      </motion.div>
    </motion.main>
  );
}
