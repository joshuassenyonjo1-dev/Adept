"use client";

import { useEffect, useMemo, useState } from "react";
import { pickN, shuffle } from "@/lib/shuffle";
import { PROVERBS_RACE } from "@/games/content/proverbs";
import { FAITH_QUOTES } from "@/games/content/quotes";
import { PARABLES } from "@/games/content/parables";
import { TIMELINE_EVENTS } from "@/games/content/timeline";
import { WORSHIP_TUNES } from "@/games/content/worshipTunes";
import { BLITZ_CARDS } from "@/games/content/blitz";
import { CHARADES } from "@/games/content/charades";

function ScoreDone({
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

export function ProverbsEngine({ onComplete }: { onComplete: (s: number) => void }) {
  const deck = useMemo(() => pickN(PROVERBS_RACE, 12), []);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);

  const p = deck[i];
  const options = useMemo(() => {
    if (!p) return [] as string[];
    const wrong = pickN(
      PROVERBS_RACE.filter((x) => x.end !== p.end).map((x) => x.end),
      3,
    );
    return shuffle([p.end, ...wrong]);
  }, [p]);

  if (i >= deck.length) {
    return <ScoreDone score={score} label="wisdom points" onComplete={onComplete} />;
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-white/50">
        {i + 1}/{deck.length} · {score} pts
      </p>
      <div className="rounded-3xl bg-white/5 border border-white/10 p-5">
        <p className="text-lg text-white font-semibold">{p.start}</p>
        <p className="text-sm text-violet-300 mt-2">…finish it</p>
      </div>
      <div className="grid gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            disabled={!!picked}
            onClick={() => {
              setPicked(o);
              if (o === p.end) setScore((s) => s + 10);
              setTimeout(() => {
                setPicked(null);
                setI((x) => x + 1);
              }, 600);
            }}
            className={`rounded-2xl px-4 py-3 text-left text-sm border ${
              picked === o && o === p.end
                ? "border-emerald-400 bg-emerald-500/30"
                : picked === o
                  ? "border-rose-400 bg-rose-500/20"
                  : "border-white/10 bg-white/5"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
      {picked ? <p className="text-xs text-white/40">{p.ref}</p> : null}
    </div>
  );
}

export function QuotesEngine({ onComplete }: { onComplete: (s: number) => void }) {
  const deck = useMemo(() => pickN(FAITH_QUOTES, 12), []);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  if (i >= deck.length) {
    return <ScoreDone score={score} label="quote points" onComplete={onComplete} />;
  }
  const q = deck[i];
  const options = shuffle(
    Array.from(
      new Set([
        q.source,
        ...pickN(
          FAITH_QUOTES.filter((x) => x.source !== q.source).map((x) => x.source),
          3,
        ),
      ]),
    ),
  ).slice(0, 4);

  return (
    <div className="space-y-4">
      <p className="text-xs text-white/50">
        {i + 1}/{deck.length} · {score} pts
      </p>
      <blockquote className="rounded-3xl bg-white/5 border border-white/10 p-5 text-white text-lg leading-snug">
        “{q.text}”
      </blockquote>
      <div className="grid gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            disabled={!!picked}
            onClick={() => {
              setPicked(o);
              if (o === q.source) setScore((s) => s + 10);
              setTimeout(() => {
                setPicked(null);
                setI((x) => x + 1);
              }, 600);
            }}
            className={`rounded-2xl px-4 py-3 text-left text-sm border ${
              picked === o && o === q.source
                ? "border-emerald-400 bg-emerald-500/30"
                : picked === o
                  ? "border-rose-400 bg-rose-500/20"
                  : "border-white/10 bg-white/5"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ParableEngine({ onComplete }: { onComplete: (s: number) => void }) {
  const deck = useMemo(() => pickN(PARABLES, 8), []);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [showRetell, setShowRetell] = useState(false);

  if (i >= deck.length) {
    return <ScoreDone score={score} label="parable points" onComplete={onComplete} />;
  }
  const p = deck[i];
  const titles = shuffle(
    Array.from(new Set([p.title, ...pickN(PARABLES.map((x) => x.title), 3)])),
  ).slice(0, 4);

  if (showRetell) {
    return (
      <div className="space-y-4">
        <p className="text-violet-300 text-sm">Bonus retell</p>
        <h3 className="font-display text-2xl text-white">{p.title}</h3>
        <p className="text-white/70 text-sm">{p.summary}</p>
        <p className="text-white/50 text-sm">
          Say the heart of this parable in one breath to your group, then continue.
        </p>
        <button
          type="button"
          onClick={() => {
            setScore((s) => s + 5);
            setShowRetell(false);
            setPicked(null);
            setI((x) => x + 1);
          }}
          className="w-full rounded-2xl bg-violet-500 py-3 font-semibold"
        >
          Retold — next
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-white/50">
        {i + 1}/{deck.length} · {score} pts
      </p>
      <div className="rounded-3xl bg-white/5 border border-white/10 p-5 space-y-2">
        <p className="text-xs uppercase text-violet-300">Clues</p>
        {p.clues.map((c) => (
          <p key={c} className="text-white/90">
            · {c}
          </p>
        ))}
      </div>
      <div className="grid gap-2">
        {titles.map((t) => (
          <button
            key={t}
            type="button"
            disabled={!!picked}
            onClick={() => {
              setPicked(t);
              if (t === p.title) {
                setScore((s) => s + 10);
                setTimeout(() => setShowRetell(true), 400);
              } else {
                setTimeout(() => {
                  setPicked(null);
                  setI((x) => x + 1);
                }, 600);
              }
            }}
            className={`rounded-2xl px-4 py-3 text-left text-sm border ${
              picked === t && t === p.title
                ? "border-emerald-400 bg-emerald-500/30"
                : picked === t
                  ? "border-rose-400 bg-rose-500/20"
                  : "border-white/10 bg-white/5"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

export function TimelineEngine({ onComplete }: { onComplete: (s: number) => void }) {
  const events = useMemo(() => pickN(TIMELINE_EVENTS, 6), []);
  const correctOrder = useMemo(
    () => [...events].sort((a, b) => a.order - b.order).map((e) => e.title),
    [events],
  );
  const [order, setOrder] = useState(() => shuffle(events.map((e) => e.title)));
  const [submitted, setSubmitted] = useState(false);

  const score = order.reduce((acc, title, idx) => acc + (title === correctOrder[idx] ? 10 : 0), 0);

  if (submitted) {
    return (
      <div className="space-y-4">
        <ScoreDone score={score} label={`of ${events.length * 10} possible`} onComplete={onComplete} />
        <div className="rounded-2xl bg-white/5 p-4 text-sm text-white/60 space-y-1">
          <p className="text-white/80 font-medium">Correct order</p>
          {correctOrder.map((t, i) => (
            <p key={t}>
              {i + 1}. {t}
            </p>
          ))}
        </div>
      </div>
    );
  }

  const move = (idx: number, dir: -1 | 1) => {
    const j = idx + dir;
    if (j < 0 || j >= order.length) return;
    const next = [...order];
    [next[idx], next[j]] = [next[j], next[idx]];
    setOrder(next);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-white/60">Earliest → latest. Use arrows to reorder.</p>
      <div className="space-y-2">
        {order.map((title, idx) => {
          const ev = events.find((e) => e.title === title)!;
          return (
            <div
              key={title}
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-3"
            >
              <span className="text-white/40 text-xs w-5">{idx + 1}</span>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">{title}</p>
                <p className="text-white/40 text-xs">{ev.blurb}</p>
              </div>
              <div className="flex flex-col gap-1">
                <button type="button" className="text-white/50 px-2" onClick={() => move(idx, -1)}>
                  ↑
                </button>
                <button type="button" className="text-white/50 px-2" onClick={() => move(idx, 1)}>
                  ↓
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => setSubmitted(true)}
        className="w-full rounded-full bg-violet-500 py-3.5 font-semibold"
      >
        Check order
      </button>
    </div>
  );
}

export function WorshipEngine({ onComplete }: { onComplete: (s: number) => void }) {
  const deck = useMemo(() => pickN(WORSHIP_TUNES, 10), []);
  const [i, setI] = useState(0);
  const [hint, setHint] = useState(1);
  const [score, setScore] = useState(0);
  const [guess, setGuess] = useState("");
  const [msg, setMsg] = useState("");

  if (i >= deck.length) {
    return <ScoreDone score={score} label="worship points" onComplete={onComplete} />;
  }
  const t = deck[i];
  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

  const submit = () => {
    if (normalize(guess).includes(normalize(t.title).slice(0, 6)) || normalize(guess) === normalize(t.title)) {
      setScore((s) => s + (hint === 1 ? 15 : hint === 2 ? 10 : 5));
      setMsg("Yes!");
      setTimeout(() => {
        setI((x) => x + 1);
        setHint(1);
        setGuess("");
        setMsg("");
      }, 500);
    } else {
      setMsg("Not quite — try another hint or guess again.");
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-white/50">
        {i + 1}/{deck.length} · {score} pts
      </p>
      <div className="rounded-3xl bg-white/5 border border-white/10 p-5 space-y-3">
        <p className="text-xs text-violet-300">Hint {hint}</p>
        <p className="text-white text-lg">“{hint === 1 ? t.hint1 : hint === 2 ? t.hint2 : t.title.split(" ").map((w, idx) => (idx === 0 ? w : "____")).join(" ")}”</p>
      </div>
      <input
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        placeholder="Song title…"
        className="w-full rounded-2xl bg-black/40 border border-white/15 px-4 py-3 text-white outline-none focus:border-violet-400"
      />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setHint((h) => Math.min(3, h + 1))}
          className="flex-1 rounded-2xl bg-white/10 py-3 text-sm"
        >
          More hint
        </button>
        <button type="button" onClick={submit} className="flex-1 rounded-2xl bg-violet-500 py-3 text-sm font-semibold">
          Guess
        </button>
      </div>
      <button
        type="button"
        onClick={() => {
          setMsg(t.title);
          setTimeout(() => {
            setI((x) => x + 1);
            setHint(1);
            setGuess("");
            setMsg("");
          }, 800);
        }}
        className="w-full text-sm text-white/40"
      >
        Reveal & skip
      </button>
      {msg ? <p className="text-sm text-violet-200">{msg}</p> : null}
    </div>
  );
}

export function CharadesEngine({ onComplete }: { onComplete: (s: number) => void }) {
  const deck = useMemo(() => pickN(CHARADES, 12), []);
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, i]);

  if (i >= deck.length) {
    return <ScoreDone score={score} label="charades points" onComplete={onComplete} />;
  }
  const c = deck[i];

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-sm text-white/50">
        <span>
          Card {i + 1}/{deck.length}
        </span>
        <span>
          {score} pts · {seconds}s
        </span>
      </div>
      {!revealed ? (
        <button
          type="button"
          onClick={() => {
            setRevealed(true);
            setSeconds(60);
            setRunning(true);
          }}
          className="w-full rounded-3xl bg-white/5 border border-white/10 py-16 text-white/70"
        >
          Tap to reveal (actor only)
        </button>
      ) : (
        <div className="rounded-3xl bg-violet-500/20 border border-violet-300/30 p-6 text-center space-y-2">
          <p className="text-xs uppercase text-violet-200">{c.category} · {c.difficulty}</p>
          <p className="font-display text-3xl text-white">{c.prompt}</p>
          <p className="text-sm text-white/50">Act it out — no words!</p>
        </div>
      )}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => {
            setScore((s) => s + 1);
            setRevealed(false);
            setRunning(false);
            setI((x) => x + 1);
          }}
          className="rounded-2xl bg-emerald-500/80 py-3 font-semibold"
        >
          Got it!
        </button>
        <button
          type="button"
          onClick={() => {
            setRevealed(false);
            setRunning(false);
            setI((x) => x + 1);
          }}
          className="rounded-2xl bg-white/10 py-3"
        >
          Skip
        </button>
      </div>
    </div>
  );
}

export function BlitzEngine({ onComplete }: { onComplete: (s: number) => void }) {
  const deck = useMemo(() => pickN(BLITZ_CARDS, 14), []);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  if (i >= deck.length) {
    return <ScoreDone score={score} label="blitz points" onComplete={onComplete} />;
  }
  const card = deck[i];

  return (
    <div className="space-y-4">
      <p className="text-xs text-white/50">
        {i + 1}/{deck.length} · {score} pts · {card.type.toUpperCase()}
      </p>
      <div className="rounded-3xl border border-violet-400/40 bg-gradient-to-br from-violet-600/40 to-fuchsia-700/20 p-6 min-h-40 flex items-center justify-center">
        <p className="font-display text-2xl text-white text-center leading-snug">{card.prompt}</p>
      </div>
      {showAnswer && card.answer ? (
        <p className="text-center text-violet-200">Answer: {card.answer}</p>
      ) : null}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setShowAnswer(true)}
          className="rounded-2xl bg-white/10 py-3 text-sm"
        >
          Reveal
        </button>
        <button
          type="button"
          onClick={() => {
            setScore((s) => s + 10);
            setShowAnswer(false);
            setI((x) => x + 1);
          }}
          className="rounded-2xl bg-emerald-500/80 py-3 text-sm font-semibold"
        >
          Scored!
        </button>
      </div>
      <button
        type="button"
        onClick={() => {
          setShowAnswer(false);
          setI((x) => x + 1);
        }}
        className="w-full text-sm text-white/40"
      >
        Miss / skip
      </button>
    </div>
  );
}
