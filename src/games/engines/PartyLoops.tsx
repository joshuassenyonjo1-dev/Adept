"use client";

import { useMemo, useState } from "react";
import { pickN, shuffle } from "@/lib/shuffle";
import type { ArmorBoss, ArmorPiece } from "@/games/content/armorLoadout";
import type { CourtCase } from "@/games/content/miracleCourt";
import type { DjBrief, DjTrack } from "@/games/content/worshipDj";
import type { ImpostorCard } from "@/games/content/impostorDisciple";
import type { SortCard } from "@/games/content/fruitVsFlesh";
import type { DraftCard } from "@/games/content/discipleDraft";
import { scoreSetlist } from "./scoreSetlist";

export { scoreSetlist } from "./scoreSetlist";

function Done({
  score,
  label,
  onComplete,
}: {
  score: number;
  label: string;
  onComplete: (score: number) => void;
}) {
  return (
    <div className="text-center space-y-4 py-8">
      <p className="font-display text-4xl text-white">{score}</p>
      <p className="text-white/60">{label}</p>
      <button
        type="button"
        onClick={() => onComplete(score)}
        className="rounded-full bg-violet-500 px-8 py-3 font-semibold"
      >
        Save & finish
      </button>
    </div>
  );
}

export function LoadoutEngine({
  pieces,
  bosses,
  onComplete,
}: {
  pieces: ArmorPiece[];
  bosses: ArmorBoss[];
  onComplete: (s: number) => void;
}) {
  const wave = useMemo(() => pickN(bosses, 8), [bosses]);
  const [kit, setKit] = useState<string[]>([]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [swapping, setSwapping] = useState(false);

  if (kit.length < 3) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-white/60">Pick 3 pieces. You will face 8 bosses.</p>
        <div className="grid gap-2">
          {pieces.map((p) => {
            const on = kit.includes(p.name);
            return (
              <button
                key={p.name}
                type="button"
                onClick={() =>
                  setKit((k) => (on ? k.filter((x) => x !== p.name) : k.length >= 3 ? k : [...k, p.name]))
                }
                className={`rounded-2xl px-4 py-3 text-left border ${
                  on ? "border-amber-300 bg-amber-500/25" : "border-white/10 bg-white/5"
                }`}
              >
                <p className="text-white font-semibold text-sm">{p.name}</p>
                <p className="text-white/50 text-xs mt-1">{p.how}</p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (i >= wave.length) {
    return <Done score={score} label="stand-firm points" onComplete={onComplete} />;
  }

  const boss = wave[i];

  if (swapping) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-white/60">Swap one piece, then face the boss again.</p>
        {pieces.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => {
              setKit((k) => {
                if (k.includes(p.name)) return k;
                const next = [...k];
                next[0] = p.name;
                return next;
              });
              setSwapping(false);
            }}
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-white"
          >
            {p.name}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-white/50">
        Boss {i + 1}/{wave.length} · {score} pts
      </p>
      <div className="rounded-3xl border border-rose-400/30 bg-rose-500/15 p-5 space-y-2">
        <p className="text-rose-200 text-xs uppercase tracking-wider">{boss.name}</p>
        <p className="text-white font-semibold">{boss.attack}</p>
        <p className="text-white/50 text-sm">{boss.hint}</p>
      </div>
      <p className="text-xs text-amber-200/80">Your kit: {kit.join(" · ")}</p>
      <p className="text-sm text-white/60">Say aloud how one piece answers this attack. Then lock it in.</p>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => {
            setScore((s) => s + 10);
            setI((x) => x + 1);
          }}
          className="rounded-2xl bg-emerald-500/80 py-3 font-semibold"
        >
          Loadout holds
        </button>
        <button type="button" onClick={() => setSwapping(true)} className="rounded-2xl bg-white/10 py-3">
          Swap a piece
        </button>
      </div>
    </div>
  );
}

export function CourtEngine({
  cases,
  onComplete,
}: {
  cases: CourtCase[];
  onComplete: (s: number) => void;
}) {
  const deck = useMemo(() => pickN(cases, 8), [cases]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [side, setSide] = useState<string | null>(null);

  if (i >= deck.length) {
    return <Done score={score} label="courtroom points" onComplete={onComplete} />;
  }
  const c = deck[i];

  return (
    <div className="space-y-4">
      <p className="text-xs text-white/50">
        Case {i + 1}/{deck.length} · {score} pts
      </p>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 space-y-2">
        <p className="text-amber-200 text-xs uppercase">{c.title}</p>
        <p className="text-white text-sm">{c.facts}</p>
      </div>
      <div className="rounded-2xl border border-rose-400/20 bg-rose-500/10 p-4">
        <p className="text-rose-200 text-xs uppercase mb-1">Prosecution</p>
        <p className="text-white/80 text-sm">{c.prosecution}</p>
      </div>
      <div className="rounded-2xl border border-sky-400/20 bg-sky-500/10 p-4">
        <p className="text-sky-200 text-xs uppercase mb-1">Defense</p>
        <p className="text-white/80 text-sm">{c.defense}</p>
      </div>
      {!side ? (
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              setSide("prosecution");
              setScore((s) => s + 5);
            }}
            className="rounded-2xl bg-rose-500/70 py-3 text-sm font-semibold"
          >
            Side with prosecution
          </button>
          <button
            type="button"
            onClick={() => {
              setSide("defense");
              setScore((s) => s + 8);
            }}
            className="rounded-2xl bg-sky-500/70 py-3 text-sm font-semibold"
          >
            Side with defense
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-white/70">{c.note}</p>
          <button
            type="button"
            onClick={() => {
              setSide(null);
              setI((x) => x + 1);
            }}
            className="w-full rounded-2xl bg-violet-500 py-3 font-semibold"
          >
            Next case
          </button>
        </div>
      )}
    </div>
  );
}

export function SetlistEngine({
  tracks,
  briefs,
  onComplete,
}: {
  tracks: DjTrack[];
  briefs: DjBrief[];
  onComplete: (s: number) => void;
}) {
  const brief = useMemo(() => pickN(briefs, 1)[0], [briefs]);
  const pool = useMemo(() => pickN(tracks, 10), [tracks]);
  const [picks, setPicks] = useState<DjTrack[]>([]);
  const [result, setResult] = useState<{ score: number; notes: string[] } | null>(null);

  if (!brief) return null;

  if (result) {
    return (
      <div className="space-y-4">
        <Done score={result.score} label="setlist points" onComplete={onComplete} />
        <ul className="text-sm text-white/60 space-y-1">
          {result.notes.map((n) => (
            <li key={n}>· {n}</li>
          ))}
        </ul>
        <p className="text-xs text-white/40">Your set: {picks.map((p) => p.title).join(" → ")}</p>
      </div>
    );
  }

  const toggle = (t: DjTrack) => {
    setPicks((cur) => {
      if (cur.some((x) => x.title === t.title)) return cur.filter((x) => x.title !== t.title);
      if (cur.length >= 5) return cur;
      return [...cur, t];
    });
  };

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-emerald-400/20 bg-emerald-500/10 p-4 space-y-1">
        <p className="text-emerald-200 text-xs uppercase">{brief.title}</p>
        {brief.rules.map((r) => (
          <p key={r} className="text-white/80 text-sm">
            · {r}
          </p>
        ))}
      </div>
      <p className="text-xs text-white/50">Tap 5 tracks in set order ({picks.length}/5)</p>
      <div className="grid gap-2">
        {pool.map((t) => {
          const idx = picks.findIndex((x) => x.title === t.title);
          return (
            <button
              key={t.title}
              type="button"
              onClick={() => toggle(t)}
              className={`rounded-2xl px-4 py-3 text-left border ${
                idx >= 0 ? "border-emerald-300 bg-emerald-500/20" : "border-white/10 bg-white/5"
              }`}
            >
              <p className="text-white text-sm font-medium">
                {idx >= 0 ? `${idx + 1}. ` : ""}
                {t.title}
              </p>
              <p className="text-white/40 text-xs">
                {t.tempo} · {t.vibe} · {t.theme} · {t.lang}
              </p>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        disabled={picks.length < 4}
        onClick={() => setResult(scoreSetlist(brief, picks))}
        className="w-full rounded-full bg-violet-500 py-3.5 font-semibold disabled:opacity-40"
      >
        Drop the set
      </button>
    </div>
  );
}

export function ImpostorEngine({
  scenes,
  onComplete,
}: {
  scenes: ImpostorCard[];
  onComplete: (s: number) => void;
}) {
  const scene = useMemo(() => pickN(scenes, 1)[0], [scenes]);
  const seats = 5;
  const impostorAt = useMemo(() => Math.floor(Math.random() * seats), []);
  const [seat, setSeat] = useState(0);
  const [peek, setPeek] = useState(false);
  const [phase, setPhase] = useState<"deal" | "talk" | "reveal">("deal");
  const [guess, setGuess] = useState<number | null>(null);

  if (!scene) return null;

  if (phase === "reveal") {
    const hit = guess === impostorAt;
    return (
      <Done
        score={hit ? 20 : 5}
        label={hit ? "caught the impostor" : `it was seat ${impostorAt + 1}`}
        onComplete={onComplete}
      />
    );
  }

  if (phase === "talk") {
    return (
      <div className="space-y-4">
        <p className="text-sm text-white/70">Discuss the scene. Who sounded off?</p>
        <p className="text-white/40 text-xs">Scene vibe: {scene.scene}</p>
        <div className="grid grid-cols-5 gap-2">
          {Array.from({ length: seats }, (_, n) => (
            <button
              key={n}
              type="button"
              onClick={() => setGuess(n)}
              className={`rounded-2xl py-3 text-sm border ${
                guess === n ? "border-white bg-violet-500/40" : "border-white/10 bg-white/5"
              }`}
            >
              {n + 1}
            </button>
          ))}
        </div>
        <button
          type="button"
          disabled={guess === null}
          onClick={() => setPhase("reveal")}
          className="w-full rounded-full bg-violet-500 py-3 font-semibold disabled:opacity-40"
        >
          Reveal impostor
        </button>
      </div>
    );
  }

  const isImp = seat === impostorAt;

  return (
    <div className="space-y-4">
      <p className="text-xs text-white/50">
        Pass the phone · Seat {seat + 1}/{seats}
      </p>
      {!peek ? (
        <button
          type="button"
          onClick={() => setPeek(true)}
          className="w-full rounded-3xl border border-white/10 bg-white/5 py-16 text-white/70"
        >
          Seat {seat + 1} — tap privately
        </button>
      ) : (
        <div className="rounded-3xl border border-violet-400/30 bg-violet-500/15 p-6 space-y-2">
          <p className="text-xs uppercase tracking-wider text-violet-200">{isImp ? "Impostor" : "Disciple"}</p>
          <p className="text-white text-lg font-semibold">{isImp ? scene.impostor : scene.innocent}</p>
          <p className="text-white/50 text-sm">{isImp ? "Blend in. Your details are slightly wrong." : "Play it true."}</p>
        </div>
      )}
      {peek ? (
        <button
          type="button"
          onClick={() => {
            setPeek(false);
            if (seat + 1 >= seats) setPhase("talk");
            else setSeat((s) => s + 1);
          }}
          className="w-full rounded-2xl bg-white/10 py-3 font-semibold"
        >
          Hide & pass
        </button>
      ) : null}
    </div>
  );
}

export function ClassifyEngine({
  items,
  left,
  right,
  onComplete,
}: {
  items: SortCard[];
  left: string;
  right: string;
  onComplete: (s: number) => void;
}) {
  const deck = useMemo(() => pickN(items, 16), [items]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [flash, setFlash] = useState<string | null>(null);

  if (i >= deck.length) {
    return <Done score={score} label="discernment points" onComplete={onComplete} />;
  }
  const card = deck[i];

  const pick = (bucket: SortCard["bucket"]) => {
    if (flash) return;
    const ok = bucket === card.bucket;
    setFlash(ok ? "ok" : "no");
    if (ok) setScore((s) => s + 10);
    window.setTimeout(() => {
      setFlash(null);
      setI((x) => x + 1);
    }, 450);
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-white/50">
        {i + 1}/{deck.length} · {score} pts
      </p>
      <div
        className={`rounded-3xl border p-6 min-h-36 flex items-center ${
          flash === "ok"
            ? "border-emerald-400 bg-emerald-500/20"
            : flash === "no"
              ? "border-rose-400 bg-rose-500/20"
              : "border-white/10 bg-white/5"
        }`}
      >
        <p className="text-white text-lg font-semibold">{card.text}</p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => pick("fruit")} className="rounded-2xl bg-emerald-500/80 py-4 font-semibold">
          {left}
        </button>
        <button type="button" onClick={() => pick("flesh")} className="rounded-2xl bg-rose-500/70 py-4 font-semibold">
          {right}
        </button>
      </div>
    </div>
  );
}

export function DraftEngine({
  cards,
  onComplete,
}: {
  cards: DraftCard[];
  onComplete: (s: number) => void;
}) {
  const packs = useMemo(() => {
    const pool = shuffle(cards);
    return [0, 1, 2, 3, 4].map((n) => pool.slice(n * 3, n * 3 + 3));
  }, [cards]);
  const [round, setRound] = useState(0);
  const [hand, setHand] = useState<DraftCard[]>([]);

  if (round >= packs.length) {
    return (
      <div className="space-y-4">
        <p className="font-display text-2xl text-white">Your week hand</p>
        <div className="space-y-2">
          {hand.map((c) => (
            <div key={c.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-violet-200 text-xs uppercase">{c.lane}</p>
              <p className="text-white font-semibold">{c.title}</p>
              <p className="text-white/50 text-sm">{c.blurb}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-white/60">Do the first card before Sunday. Tell one person.</p>
        <button
          type="button"
          onClick={() => onComplete(hand.length * 10)}
          className="w-full rounded-full bg-violet-500 py-3.5 font-semibold"
        >
          Lock the draft
        </button>
      </div>
    );
  }

  const pack = packs[round] ?? [];

  return (
    <div className="space-y-4">
      <p className="text-xs text-white/50">
        Pack {round + 1}/5 · pick one
      </p>
      {pack.map((c) => (
        <button
          key={c.title}
          type="button"
          onClick={() => {
            setHand((h) => [...h, c]);
            setRound((r) => r + 1);
          }}
          className="w-full rounded-3xl border border-white/10 bg-white/5 p-4 text-left"
        >
          <p className="text-violet-200 text-xs uppercase">{c.lane}</p>
          <p className="text-white font-semibold">{c.title}</p>
          <p className="text-white/50 text-sm">{c.blurb}</p>
        </button>
      ))}
    </div>
  );
}
