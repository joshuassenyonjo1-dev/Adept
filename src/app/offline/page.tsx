"use client";

import Link from "next/link";

export default function OfflinePage() {
  return (
    <main className="min-h-[100dvh] flex flex-col items-center justify-center px-6 text-center gap-4">
      <p className="text-5xl">📴</p>
      <h1 className="title-hero text-5xl text-white">You’re offline</h1>
      <span className="title-rule mx-auto" />
      <p className="text-white/60 text-sm max-w-xs">
        Adept keeps games in cache after your first visit. Open Discover if you’ve loaded the hub before.
      </p>
      <Link href="/discover" className="btn-play rounded-full bg-violet-500 px-6 py-3 text-sm font-semibold">
        Try Discover
      </Link>
    </main>
  );
}
