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
import {
  DIFFICULTY_RULES,
  filterByDifficulty,
  nextStreak,
  scoreCorrect,
  type Difficulty,
} from "@/lib/difficulty";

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

function Hud({
  i,
  total,
  score,
  streak,
  seconds,
  timed,
}: {
  i: number;
  total: number;
  score: number;
  streak: number;
  seconds: number;
  timed: boolean;
}) {
  return (
    <p className="text-xs text-white/50">
      {i + 1}/{total} · {score} pts
      {streak > 1 ? ` · ×${streak}` : ""}
      {timed ? ` · ${seconds}s` : ""}
    </p>
  );
}

function useCardTimer(
  enabled: boolean,
  seconds: number,
  key: number,
  onExpire: () => void,
) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    setLeft(seconds);
  }, [key, seconds]);
  useEffect(() => {
    if (!enabled) return;
    const id = window.setInterval(() => {
      setLeft((s) => {
        if (s > 1) return s - 1;
        window.setTimeout(onExpire, 0);
        return 0;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [enabled, key]);
  return left;
}

type EngineProps = { onComplete: (s: number) => void; difficulty?: Difficulty };

export function ProverbsEngine({
  onComplete,
  difficulty = "medium",
  items = PROVERBS_RACE,
  label = "wisdom points",
}: EngineProps & { items?: { start: string; end: string; ref: string; difficulty?: string }[]; label?: string }) {
  const rules = DIFFICULTY_RULES[difficulty];
  const pool = useMemo(() => filterByDifficulty(items, difficulty), [items, difficulty]);
  const deck = useMemo(() => pickN(pool, rules.roundSize), [pool, rules.roundSize]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);

  const p = deck[i];
  const options = useMemo(() => {
    if (!p) return [] as string[];
    const wrong = pickN(
      pool.filter((x) => x.end !== p.end).map((x) => x.end),
      3,
    );
    return shuffle([p.end, ...wrong]);
  }, [p, pool]);

  const expire = () => {
    if (picked || i >= deck.length) return;
    resolve(null);
  };
  const seconds = useCardTimer(rules.timed && !picked, rules.seconds, i, expire);

  const resolve = (o: string | null) => {
    if (picked) return;
    setPicked(o ?? "—");
    const ok = o === p.end;
    const next = nextStreak(streak, ok);
    if (ok) setScore((s) => s + scoreCorrect(difficulty, next));
    setStreak(next);
    setTimeout(() => {
      setPicked(null);
      setI((x) => x + 1);
    }, 600);
  };

  if (i >= deck.length) {
    return <ScoreDone score={score} label={`${rules.label} ${label}`} onComplete={onComplete} />;
  }

  return (
    <div className="space-y-4">
      <Hud i={i} total={deck.length} score={score} streak={streak} seconds={seconds} timed={rules.timed} />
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
            onClick={() => resolve(o)}
            className={`rounded-2xl px-4 py-3 text-left text-sm border ${
              picked && o === p.end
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

export function QuotesEngine({
  onComplete,
  difficulty = "medium",
  items = FAITH_QUOTES,
  label = "quote points",
}: EngineProps & { items?: { text: string; source: string; kind: string; difficulty?: string }[]; label?: string }) {
  const rules = DIFFICULTY_RULES[difficulty];
  const pool = useMemo(() => filterByDifficulty(items, difficulty), [items, difficulty]);
  const deck = useMemo(() => pickN(pool, rules.roundSize), [pool, rules.roundSize]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);

  const q = deck[i];
  const options = useMemo(() => {
    if (!q) return [] as string[];
    return shuffle(
      Array.from(
        new Set([
          q.source,
          ...pickN(
            pool.filter((x) => x.source !== q.source).map((x) => x.source),
            3,
          ),
        ]),
      ),
    ).slice(0, 4);
  }, [q, pool]);

  const expire = () => {
    if (picked || i >= deck.length) return;
    resolve(null);
  };
  const seconds = useCardTimer(rules.timed && !picked, rules.seconds, i, expire);

  const resolve = (o: string | null) => {
    if (picked || !q) return;
    setPicked(o ?? "—");
    const ok = o === q.source;
    const next = nextStreak(streak, ok);
    if (ok) setScore((s) => s + scoreCorrect(difficulty, next));
    setStreak(next);
    setTimeout(() => {
      setPicked(null);
      setI((x) => x + 1);
    }, 600);
  };

  if (i >= deck.length) {
    return <ScoreDone score={score} label={`${rules.label} ${label}`} onComplete={onComplete} />;
  }

  return (
    <div className="space-y-4">
      <Hud i={i} total={deck.length} score={score} streak={streak} seconds={seconds} timed={rules.timed} />
      <blockquote className="rounded-3xl bg-white/5 border border-white/10 p-5 text-white text-lg leading-snug">
        “{q.text}”
      </blockquote>
      <div className="grid gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            disabled={!!picked}
            onClick={() => resolve(o)}
            className={`rounded-2xl px-4 py-3 text-left text-sm border ${
              picked && o === q.source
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

export function ParableEngine({
  onComplete,
  difficulty = "medium",
  items = PARABLES,
  label = "parable points",
}: EngineProps & { items?: { title: string; summary: string; clues: string[]; difficulty?: string }[]; label?: string }) {
  const rules = DIFFICULTY_RULES[difficulty];
  const pool = useMemo(() => filterByDifficulty(items, difficulty), [items, difficulty]);
  const deck = useMemo(() => pickN(pool, Math.min(rules.roundSize, 12)), [pool, rules.roundSize]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [showRetell, setShowRetell] = useState(false);

  const clueCount = difficulty === "insane" ? 1 : difficulty === "hard" ? 2 : 4;
  const p = deck[i];
  const titles = useMemo(() => {
    if (!p) return [] as string[];
    return shuffle(
      Array.from(new Set([p.title, ...pickN(items.map((x) => x.title), 3)])),
    ).slice(0, 4);
  }, [p, items]);

  const expire = () => {
    if (picked || showRetell || i >= deck.length) return;
    resolve(null);
  };
  const seconds = useCardTimer(rules.timed && !picked && !showRetell, rules.seconds, i, expire);

  const resolve = (t: string | null) => {
    if (picked || !p) return;
    setPicked(t ?? "—");
    const ok = t === p.title;
    const next = nextStreak(streak, ok);
    if (ok) {
      setScore((s) => s + scoreCorrect(difficulty, next));
      setStreak(next);
      setTimeout(() => setShowRetell(true), 400);
    } else {
      setStreak(0);
      setTimeout(() => {
        setPicked(null);
        setI((x) => x + 1);
      }, 600);
    }
  };

  if (i >= deck.length) {
    return <ScoreDone score={score} label={`${rules.label} ${label}`} onComplete={onComplete} />;
  }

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
      <Hud i={i} total={deck.length} score={score} streak={streak} seconds={seconds} timed={rules.timed} />
      <div className="rounded-3xl bg-white/5 border border-white/10 p-5 space-y-2">
        <p className="text-xs uppercase text-violet-300">Clues</p>
        {p.clues.slice(0, clueCount).map((c) => (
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
            onClick={() => resolve(t)}
            className={`rounded-2xl px-4 py-3 text-left text-sm border ${
              picked && t === p.title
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

export function TimelineEngine({
  onComplete,
  difficulty = "medium",
  items = TIMELINE_EVENTS,
}: EngineProps & { items?: { title: string; order: number; blurb: string; difficulty?: string }[] }) {
  const count = difficulty === "easy" ? 5 : difficulty === "medium" ? 6 : difficulty === "hard" ? 8 : 10;
  const pool = useMemo(() => filterByDifficulty(items, difficulty), [items, difficulty]);
  const source = pool.length >= count ? pool : items;
  const events = useMemo(() => pickN(source, count), [source, count]);
  const correctOrder = useMemo(
    () => [...events].sort((a, b) => a.order - b.order).map((e) => e.title),
    [events],
  );
  const [order, setOrder] = useState(() => shuffle(events.map((e) => e.title)));
  const [submitted, setSubmitted] = useState(false);

  const hits = order.reduce((acc, title, idx) => acc + (title === correctOrder[idx] ? 1 : 0), 0);
  const score = hits * scoreCorrect(difficulty, hits > 1 ? hits : 1);

  if (submitted) {
    return (
      <div className="space-y-4">
        <ScoreDone
          score={score}
          label={`${hits}/${events.length} in place · ${DIFFICULTY_RULES[difficulty].label}`}
          onComplete={onComplete}
        />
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
      <p className="text-sm text-white/60">
        Earliest → latest. {count} events · {DIFFICULTY_RULES[difficulty].label}.
      </p>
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
                {difficulty === "easy" ? <p className="text-white/40 text-xs">{ev.blurb}</p> : null}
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

export function WorshipEngine({ onComplete, difficulty = "medium" }: EngineProps) {
  const rules = DIFFICULTY_RULES[difficulty];
  const pool = useMemo(() => filterByDifficulty(WORSHIP_TUNES, difficulty), [difficulty]);
  const deck = useMemo(() => pickN(pool, rules.roundSize), [pool, rules.roundSize]);
  const [i, setI] = useState(0);
  const [hint, setHint] = useState(1);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [guess, setGuess] = useState("");
  const [msg, setMsg] = useState("");
  const maxHint = difficulty === "insane" ? 1 : difficulty === "hard" ? 2 : 3;

  const expire = () => {
    if (i >= deck.length || msg === "Yes!") return;
    skip();
  };
  const seconds = useCardTimer(rules.timed && msg !== "Yes!", rules.seconds, i, expire);

  const t = deck[i];
  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

  const advance = (ok: boolean, pts: number) => {
    const next = nextStreak(streak, ok);
    if (ok) setScore((s) => s + pts);
    setStreak(next);
    setTimeout(() => {
      setI((x) => x + 1);
      setHint(1);
      setGuess("");
      setMsg("");
    }, 500);
  };

  const skip = () => {
    setMsg(t?.title ?? "");
    setStreak(0);
    setTimeout(() => {
      setI((x) => x + 1);
      setHint(1);
      setGuess("");
      setMsg("");
    }, 800);
  };

  const submit = () => {
    if (!t) return;
    const g = normalize(guess);
    const title = normalize(t.title);
    const ok =
      difficulty === "insane" || difficulty === "hard"
        ? g === title || title.startsWith(g) && g.length >= 8
        : g.includes(title.slice(0, 6)) || g === title;
    if (ok && g.length > 2) {
      const pts = scoreCorrect(difficulty, streak + 1) + (hint === 1 ? 5 : hint === 2 ? 2 : 0);
      setMsg("Yes!");
      advance(true, pts);
    } else {
      setMsg("Not quite — try another hint or guess again.");
    }
  };

  if (i >= deck.length) {
    return <ScoreDone score={score} label={`${rules.label} worship points`} onComplete={onComplete} />;
  }

  const hintText =
    hint === 1 ? t.hint1 : hint === 2 ? t.hint2 : t.title.split(" ").map((w, idx) => (idx === 0 ? w : "____")).join(" ");

  return (
    <div className="space-y-4">
      <Hud i={i} total={deck.length} score={score} streak={streak} seconds={seconds} timed={rules.timed} />
      <div className="rounded-3xl bg-white/5 border border-white/10 p-5 space-y-3">
        <p className="text-xs text-violet-300">
          Hint {hint}/{maxHint}
        </p>
        <p className="text-white text-lg">“{hintText}”</p>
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
          onClick={() => setHint((h) => Math.min(maxHint, h + 1))}
          className="flex-1 rounded-2xl bg-white/10 py-3 text-sm"
        >
          More hint
        </button>
        <button type="button" onClick={submit} className="flex-1 rounded-2xl bg-violet-500 py-3 text-sm font-semibold">
          Guess
        </button>
      </div>
      {rules.skipAllowed ? (
        <button type="button" onClick={skip} className="w-full text-sm text-white/40">
          Reveal & skip
        </button>
      ) : null}
      {msg ? <p className="text-sm text-violet-200">{msg}</p> : null}
    </div>
  );
}

export function CharadesEngine({
  onComplete,
  difficulty = "medium",
  items = CHARADES,
}: EngineProps & { items?: { prompt: string; category: string; difficulty?: string }[] }) {
  const rules = DIFFICULTY_RULES[difficulty];
  const pool = useMemo(() => filterByDifficulty(items, difficulty), [items, difficulty]);
  const deck = useMemo(() => pickN(pool, rules.roundSize), [pool, rules.roundSize]);
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const timerSecs = difficulty === "easy" ? 60 : difficulty === "medium" ? 45 : difficulty === "hard" ? 30 : 20;
  const [seconds, setSeconds] = useState(timerSecs);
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
    return <ScoreDone score={score} label={`${rules.label} charades points`} onComplete={onComplete} />;
  }
  const c = deck[i];

  const next = (got: boolean) => {
    const st = nextStreak(streak, got);
    if (got) setScore((s) => s + scoreCorrect(difficulty, st));
    setStreak(st);
    setRevealed(false);
    setRunning(false);
    setI((x) => x + 1);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-sm text-white/50">
        <span>
          Card {i + 1}/{deck.length}
        </span>
        <span>
          {score} pts{streak > 1 ? ` · ×${streak}` : ""} · {seconds}s
        </span>
      </div>
      {!revealed ? (
        <button
          type="button"
          onClick={() => {
            setRevealed(true);
            setSeconds(timerSecs);
            setRunning(true);
          }}
          className="w-full rounded-3xl bg-white/5 border border-white/10 py-16 text-white/70"
        >
          Tap to reveal (actor only)
        </button>
      ) : (
        <div className="rounded-3xl bg-violet-500/20 border border-violet-300/30 p-6 text-center space-y-2">
          <p className="text-xs uppercase text-violet-200">
            {c.category} · {c.difficulty}
          </p>
          <p className="font-display text-3xl text-white">{c.prompt}</p>
          <p className="text-sm text-white/50">Act it out — no words!</p>
        </div>
      )}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => next(true)}
          className="rounded-2xl bg-emerald-500/80 py-3 font-semibold"
        >
          Got it!
        </button>
        <button type="button" onClick={() => next(false)} className="rounded-2xl bg-white/10 py-3">
          Skip
        </button>
      </div>
    </div>
  );
}

export function BlitzEngine({ onComplete, difficulty = "medium" }: EngineProps) {
  const rules = DIFFICULTY_RULES[difficulty];
  const pool = useMemo(() => filterByDifficulty(BLITZ_CARDS, difficulty), [difficulty]);
  const deck = useMemo(() => pickN(pool, rules.roundSize), [pool, rules.roundSize]);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const expire = () => {
    if (i >= deck.length) return;
    miss();
  };
  const seconds = useCardTimer(rules.timed, rules.seconds, i, expire);

  const scored = () => {
    const next = nextStreak(streak, true);
    setScore((s) => s + scoreCorrect(difficulty, next));
    setStreak(next);
    setShowAnswer(false);
    setI((x) => x + 1);
  };

  const miss = () => {
    setStreak(0);
    setShowAnswer(false);
    setI((x) => x + 1);
  };

  if (i >= deck.length) {
    return <ScoreDone score={score} label={`${rules.label} blitz points`} onComplete={onComplete} />;
  }
  const card = deck[i];

  return (
    <div className="space-y-4">
      <p className="text-xs text-white/50">
        {i + 1}/{deck.length} · {score} pts{streak > 1 ? ` · ×${streak}` : ""} · {card.type.toUpperCase()}
        {rules.timed ? ` · ${seconds}s` : ""}
      </p>
      <div className="rounded-3xl border border-violet-400/40 bg-gradient-to-br from-violet-600/40 to-fuchsia-700/20 p-6 min-h-40 flex items-center justify-center">
        <p className="font-display text-2xl text-white text-center leading-snug">{card.prompt}</p>
      </div>
      {showAnswer && card.answer ? (
        <p className="text-center text-violet-200">Answer: {card.answer}</p>
      ) : null}
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => setShowAnswer(true)} className="rounded-2xl bg-white/10 py-3 text-sm">
          Reveal
        </button>
        <button
          type="button"
          onClick={scored}
          className="rounded-2xl bg-emerald-500/80 py-3 text-sm font-semibold"
        >
          Scored!
        </button>
      </div>
      {rules.skipAllowed ? (
        <button type="button" onClick={miss} className="w-full text-sm text-white/40">
          Miss / skip
        </button>
      ) : null}
    </div>
  );
}
