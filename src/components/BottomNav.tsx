"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

const tabs = [
  { href: "/discover", label: "Discover", icon: DiscoverIcon },
  { href: "/search", label: "Search", icon: SearchIcon },
  { href: "/activity", label: "Activity", icon: BoltIcon },
  { href: "/me", label: "Me", icon: MeIcon },
];

export function BottomNav() {
  const path = usePathname();
  if (path.startsWith("/game") || path.startsWith("/onboarding") || path === "/") {
    return null;
  }

  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 mx-auto max-w-lg px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="flex items-center justify-around rounded-[28px] border border-white/10 bg-black/70 px-2 py-3 backdrop-blur-xl shadow-2xl shadow-violet-900/20">
        {tabs.map((t) => {
          const active = path.startsWith(t.href);
          const Icon = t.icon;
          return (
            <Link
              key={t.href}
              href={t.href}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-col items-center gap-1 min-w-[4.5rem] ${
                active ? "text-violet-300" : "text-white/45"
              }`}
            >
              {active ? (
                <motion.span
                  layoutId="nav-glow"
                  className="nav-glow pointer-events-none absolute -inset-1.5 rounded-2xl bg-violet-500/15"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              ) : null}
              <span className="relative">
                <Icon active={active} />
              </span>
              <span className="relative text-[10px] font-medium tracking-wide">{t.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function DiscoverIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.7}>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </svg>
  );
}

function SearchIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.2 : 1.7}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}

function BoltIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={active ? 0 : 1.7}>
      <path d="M13 2L4 14h7l-1 8 10-14h-7l1-6z" />
    </svg>
  );
}

function MeIcon({ active }: { active: boolean }) {
  return (
    <div
      className={`h-6 w-6 rounded-full border-2 ${
        active ? "border-violet-300 bg-violet-500/40" : "border-white/30 bg-white/10"
      }`}
    />
  );
}
