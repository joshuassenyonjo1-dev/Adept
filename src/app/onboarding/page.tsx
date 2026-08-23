"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GenreBubbles } from "@/components/GenreBubbles";
import { useProfile } from "@/lib/useProfile";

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
    <main className="min-h-[100dvh] px-5 pt-14 pb-10 flex flex-col">
      <button type="button" onClick={() => router.back()} className="text-white/50 text-sm mb-4 w-fit">
        ← Back
      </button>
      <h1 className="font-display text-3xl text-white leading-tight max-w-[16rem]">
        Pick your favorite genres
      </h1>
      <p className="mt-2 text-sm text-white/50">We’ll highlight games that match your vibe.</p>
      <div className="flex-1 mt-4">
        <GenreBubbles selected={selected} onToggle={toggle} />
      </div>
      <div className="flex items-center justify-between">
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
          className="rounded-full bg-violet-500 px-8 py-3.5 font-semibold shadow-lg shadow-violet-500/40"
        >
          Continue →
        </button>
      </div>
    </main>
  );
}
