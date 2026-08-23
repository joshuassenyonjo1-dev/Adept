"use client";

import { TRUTH_OR_DARE } from "@/games/content/truthOrDare";
import { WOULD_YOU_RATHER } from "@/games/content/wouldYouRather";
import { TESTIMONY_PROMPTS } from "@/games/content/testimonyPrompts";
import { FRUIT_CARDS } from "@/games/content/fruits";
import { CHAOS_CHALLENGES } from "@/games/content/chaosChallenges";
import { KINDNESS_PROMPTS } from "@/games/content/kindnessPrompts";
import { BEATITUDES } from "@/games/content/beatitudes";
import { DeckRunner } from "./engines/DeckRunner";
import { TriviaEngine } from "./engines/TriviaEngine";
import {
  ProverbsEngine,
  QuotesEngine,
  ParableEngine,
  TimelineEngine,
  WorshipEngine,
  CharadesEngine,
  BlitzEngine,
} from "./engines/MoreEngines";

export function GamePlayer({
  gameId,
  onComplete,
}: {
  gameId: string;
  onComplete: (score?: number) => void;
}) {
  switch (gameId) {
    case "truth-or-dare":
      return (
        <DeckRunner
          items={[...TRUTH_OR_DARE]}
          roundSize={14}
          onComplete={() => onComplete()}
          renderCard={(card) => (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 min-h-48 flex flex-col justify-center gap-3">
              <span
                className={`self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                  card.type === "truth"
                    ? "bg-sky-500/30 text-sky-200"
                    : "bg-fuchsia-500/30 text-fuchsia-200"
                }`}
              >
                {card.type}
              </span>
              <p className="text-xl text-white font-semibold leading-snug">{card.text}</p>
            </div>
          )}
        />
      );
    case "would-you-rather":
      return (
        <DeckRunner
          items={[...WOULD_YOU_RATHER]}
          roundSize={12}
          onComplete={() => onComplete()}
          renderCard={(card) => (
            <div className="space-y-3">
              <p className="text-center text-white/50 text-sm">Would you rather…</p>
              <div className="rounded-3xl bg-violet-500/25 border border-violet-300/30 p-5">
                <p className="text-white font-medium">{card.a}</p>
              </div>
              <p className="text-center text-white/40 text-xs">OR</p>
              <div className="rounded-3xl bg-fuchsia-500/20 border border-fuchsia-300/30 p-5">
                <p className="text-white font-medium">{card.b}</p>
              </div>
              <p className="text-center text-white/40 text-xs">Pick a side. Defend in one sentence.</p>
            </div>
          )}
        />
      );
    case "testimony-icebreakers":
      return (
        <DeckRunner
          items={[...TESTIMONY_PROMPTS]}
          roundSize={10}
          onComplete={() => onComplete()}
          renderCard={(prompt) => (
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/30 to-transparent p-6 min-h-48 flex items-center">
              <p className="text-xl text-white font-semibold leading-snug">{prompt}</p>
            </div>
          )}
        />
      );
    case "fruits-challenge":
      return (
        <DeckRunner
          items={FRUIT_CARDS}
          roundSize={12}
          onComplete={() => onComplete()}
          renderCard={(card) => (
            <div className="rounded-3xl border border-emerald-400/20 bg-emerald-500/10 p-6 space-y-3">
              <p className="text-emerald-300 text-sm font-bold uppercase tracking-wider">{card.fruit}</p>
              <p className="text-white text-lg font-semibold">{card.prompt}</p>
            </div>
          )}
        />
      );
    case "holy-chaos":
      return (
        <DeckRunner
          items={[...CHAOS_CHALLENGES]}
          roundSize={10}
          onComplete={() => onComplete()}
          renderCard={(c) => (
            <div className="rounded-3xl border border-rose-400/30 bg-rose-500/15 p-6 min-h-48 flex items-center">
              <p className="text-xl text-white font-semibold leading-snug">{c}</p>
            </div>
          )}
        />
      );
    case "kindness-prompts":
      return (
        <DeckRunner
          items={[...KINDNESS_PROMPTS]}
          roundSize={10}
          onComplete={() => onComplete()}
          renderCard={(c) => (
            <div className="rounded-3xl border border-pink-400/20 bg-pink-500/10 p-6 min-h-48 flex flex-col justify-center gap-2">
              <p className="text-pink-200 text-xs uppercase tracking-wider">Commission</p>
              <p className="text-xl text-white font-semibold">{c}</p>
            </div>
          )}
        />
      );
    case "beatitudes-live":
      return (
        <DeckRunner
          items={[...BEATITUDES]}
          roundSize={8}
          onComplete={() => onComplete()}
          renderCard={(b) => (
            <div className="rounded-3xl border border-teal-400/20 bg-teal-500/10 p-6 space-y-3">
              <p className="text-teal-200 text-sm">Blessed are {b.who}</p>
              <p className="text-white/70 text-sm">→ {b.blessing}</p>
              <p className="text-white text-lg font-semibold pt-2 border-t border-white/10">{b.liveIt}</p>
            </div>
          )}
        />
      );
    case "scripture-trivia":
      return <TriviaEngine onComplete={(s) => onComplete(s)} />;
    case "proverbs-race":
      return <ProverbsEngine onComplete={(s) => onComplete(s)} />;
    case "faith-quotes":
      return <QuotesEngine onComplete={(s) => onComplete(s)} />;
    case "parable-match":
      return <ParableEngine onComplete={(s) => onComplete(s)} />;
    case "bible-timeline":
      return <TimelineEngine onComplete={(s) => onComplete(s)} />;
    case "worship-tune":
      return <WorshipEngine onComplete={(s) => onComplete(s)} />;
    case "bible-charades":
      return <CharadesEngine onComplete={(s) => onComplete(s)} />;
    case "adept-blitz":
      return <BlitzEngine onComplete={(s) => onComplete(s)} />;
    default:
      return <p className="text-white/60">Unknown game.</p>;
  }
}
