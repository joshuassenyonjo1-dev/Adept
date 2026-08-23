"use client";

import { TRUTH_OR_DARE } from "@/games/content/truthOrDare";
import { WOULD_YOU_RATHER } from "@/games/content/wouldYouRather";
import { TESTIMONY_PROMPTS } from "@/games/content/testimonyPrompts";
import { FRUIT_CARDS } from "@/games/content/fruits";
import { CHAOS_CHALLENGES } from "@/games/content/chaosChallenges";
import { KINDNESS_PROMPTS } from "@/games/content/kindnessPrompts";
import { BEATITUDES } from "@/games/content/beatitudes";
import { ARMOR_BOSSES, ARMOR_PIECES } from "@/games/content/armorLoadout";
import { MIRACLE_COURT } from "@/games/content/miracleCourt";
import { PAUL_RACE } from "@/games/content/paulRace";
import { PSALM_REMIX } from "@/games/content/psalmRemix";
import { PROPHECY_DECODER } from "@/games/content/prophecyDecoder";
import { SILENT_GOSPEL } from "@/games/content/silentGospel";
import { WHO_SAID_IT } from "@/games/content/whoSaidIt";
import { LEVITICAL_ODD } from "@/games/content/leviticalOdd";
import { DJ_BRIEFS, DJ_TRACKS } from "@/games/content/worshipDj";
import { PRAYER_WALK } from "@/games/content/prayerWalk";
import { TENTMAKING } from "@/games/content/tentmaking";
import { REVELATION_MATCH } from "@/games/content/revelationMatch";
import { IMPOSTOR_DISCIPLE } from "@/games/content/impostorDisciple";
import { FRUIT_VS_FLESH } from "@/games/content/fruitVsFlesh";
import { XREF_HUNT } from "@/games/content/xrefHunt";
import { CHURCH_FATHERS } from "@/games/content/churchFathers";
import { PARABLE_REMIX } from "@/games/content/parableRemix";
import { TONGUE_TWISTERS } from "@/games/content/tongueTwisters";
import { EARLY_CHURCH } from "@/games/content/earlyChurch";
import { DISCIPLE_DRAFT } from "@/games/content/discipleDraft";
import { HOLY_HOT_POTATO } from "@/games/content/holyHotPotato";
import { FIVE_LOAVES } from "@/games/content/fiveLoaves";
import { TWELVE_SPIES } from "@/games/content/twelveSpies";
import { NEHEMIAH_WALL } from "@/games/content/nehemiahWall";
import { ESTHER_TABLE } from "@/games/content/estherTable";
import { MANNA_BUDGET } from "@/games/content/mannaBudget";
import { SABBATH_RESET } from "@/games/content/sabbathReset";
import { MISSION_PASSPORT } from "@/games/content/missionPassport";
import { PSALM_MOOD } from "@/games/content/psalmMood";
import { SHEPHERD_VOICE } from "@/games/content/shepherdVoice";
import { TABERNACLE_TOUR } from "@/games/content/tabernacleTour";
import { JORDAN_CROSSING } from "@/games/content/jordanCrossing";
import { UPPER_ROOM } from "@/games/content/upperRoom";
import { JONAH_FORECAST } from "@/games/content/jonahForecast";
import { HOLY_FOOL } from "@/games/content/holyFool";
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
import {
  ClassifyEngine,
  CourtEngine,
  DraftEngine,
  ImpostorEngine,
  LoadoutEngine,
  SetlistEngine,
} from "./engines/PartyLoops";
import type { Difficulty } from "@/lib/difficulty";
import type { TriviaItem } from "@/games/content/scriptureTrivia";

function asText(item: unknown): string {
  if (typeof item === "string") return item;
  if (item && typeof item === "object" && "prompt" in item) return String((item as { prompt: string }).prompt);
  if (item && typeof item === "object" && "text" in item) return String((item as { text: string }).text);
  return String(item);
}

export function GamePlayer({
  gameId,
  difficulty = "medium",
  onComplete,
}: {
  gameId: string;
  difficulty?: Difficulty;
  onComplete: (score?: number) => void;
}) {
  const finish = (score?: number) => onComplete(score);
  const deckDone = (s: { score: number }) => onComplete(s.score);

  switch (gameId) {
    case "truth-or-dare":
      return (
        <DeckRunner
          items={[...TRUTH_OR_DARE]}
          difficulty={difficulty}
          onComplete={deckDone}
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
          difficulty={difficulty}
          onComplete={deckDone}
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
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(prompt) => (
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/30 to-transparent p-6 min-h-48 flex items-center">
              <p className="text-xl text-white font-semibold leading-snug">{asText(prompt)}</p>
            </div>
          )}
        />
      );
    case "fruits-challenge":
      return (
        <DeckRunner
          items={FRUIT_CARDS}
          difficulty={difficulty}
          onComplete={deckDone}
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
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(c) => (
            <div className="rounded-3xl border border-rose-400/30 bg-rose-500/15 p-6 min-h-48 flex items-center">
              <p className="text-xl text-white font-semibold leading-snug">{asText(c)}</p>
            </div>
          )}
        />
      );
    case "kindness-prompts":
      return (
        <DeckRunner
          items={[...KINDNESS_PROMPTS]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(c) => (
            <div className="rounded-3xl border border-pink-400/20 bg-pink-500/10 p-6 min-h-48 flex flex-col justify-center gap-2">
              <p className="text-pink-200 text-xs uppercase tracking-wider">Commission</p>
              <p className="text-xl text-white font-semibold">{asText(c)}</p>
            </div>
          )}
        />
      );
    case "beatitudes-live":
      return (
        <DeckRunner
          items={[...BEATITUDES]}
          difficulty={difficulty}
          onComplete={deckDone}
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
      return <TriviaEngine difficulty={difficulty} onComplete={finish} />;
    case "proverbs-race":
      return <ProverbsEngine difficulty={difficulty} onComplete={finish} />;
    case "faith-quotes":
      return <QuotesEngine difficulty={difficulty} onComplete={finish} />;
    case "parable-match":
      return <ParableEngine difficulty={difficulty} onComplete={finish} />;
    case "bible-timeline":
      return <TimelineEngine difficulty={difficulty} onComplete={finish} />;
    case "worship-tune":
      return <WorshipEngine difficulty={difficulty} onComplete={finish} />;
    case "bible-charades":
      return <CharadesEngine difficulty={difficulty} onComplete={finish} />;
    case "adept-blitz":
      return <BlitzEngine difficulty={difficulty} onComplete={finish} />;
    case "armor-loadout":
      return <LoadoutEngine pieces={ARMOR_PIECES} bosses={ARMOR_BOSSES} onComplete={finish} />;
    case "miracle-court":
      return <CourtEngine cases={MIRACLE_COURT} onComplete={finish} />;
    case "paul-race":
      return <TimelineEngine items={PAUL_RACE} difficulty={difficulty} onComplete={finish} />;
    case "psalm-remix":
      return <ProverbsEngine items={PSALM_REMIX} difficulty={difficulty} onComplete={finish} label="psalm points" />;
    case "prophecy-decoder":
      return <TriviaEngine items={PROPHECY_DECODER as TriviaItem[]} difficulty={difficulty} onComplete={finish} />;
    case "silent-gospel":
      return <CharadesEngine items={SILENT_GOSPEL} difficulty={difficulty} onComplete={finish} />;
    case "who-said-it":
      return <QuotesEngine items={WHO_SAID_IT} difficulty={difficulty} onComplete={finish} label="speaker points" />;
    case "levitical-odd":
      return <TriviaEngine items={LEVITICAL_ODD as TriviaItem[]} difficulty={difficulty} onComplete={finish} />;
    case "worship-dj":
      return <SetlistEngine tracks={DJ_TRACKS} briefs={DJ_BRIEFS} onComplete={finish} />;
    case "prayer-walk":
      return (
        <DeckRunner
          items={[...PRAYER_WALK]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(c) => (
            <div className="rounded-3xl border border-teal-400/20 bg-teal-500/10 p-6 min-h-48 flex flex-col justify-center gap-2">
              <p className="text-teal-200 text-xs uppercase tracking-wider">Walk · nothing stored</p>
              <p className="text-xl text-white font-semibold">{c}</p>
            </div>
          )}
        />
      );
    case "tentmaking":
      return (
        <DeckRunner
          items={[...TENTMAKING]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(card) => (
            <div className="space-y-3">
              <p className="text-center text-white/50 text-sm">Marketplace call</p>
              <div className="rounded-3xl bg-amber-500/20 border border-amber-300/30 p-5">
                <p className="text-white font-medium">{card.a}</p>
              </div>
              <p className="text-center text-white/40 text-xs">OR</p>
              <div className="rounded-3xl bg-rose-500/15 border border-rose-300/30 p-5">
                <p className="text-white font-medium">{card.b}</p>
              </div>
            </div>
          )}
        />
      );
    case "revelation-match":
      return <ParableEngine items={REVELATION_MATCH} difficulty={difficulty} onComplete={finish} label="sign points" />;
    case "impostor-disciple":
      return <ImpostorEngine scenes={IMPOSTOR_DISCIPLE} onComplete={finish} />;
    case "fruit-vs-flesh":
      return (
        <ClassifyEngine items={FRUIT_VS_FLESH} left="Fruit" right="Flesh" onComplete={finish} />
      );
    case "xref-hunt":
      return <TriviaEngine items={XREF_HUNT as TriviaItem[]} difficulty={difficulty} onComplete={finish} />;
    case "church-fathers":
      return <TriviaEngine items={CHURCH_FATHERS as TriviaItem[]} difficulty={difficulty} onComplete={finish} />;
    case "parable-remix":
      return <ParableEngine items={PARABLE_REMIX} difficulty={difficulty} onComplete={finish} label="remix points" />;
    case "tongue-twister":
      return (
        <DeckRunner
          items={[...TONGUE_TWISTERS]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(t) => (
            <div className="rounded-3xl border border-fuchsia-400/20 bg-fuchsia-500/10 p-6 space-y-3">
              <p className="text-white text-xl font-semibold leading-snug">{t.text}</p>
              <p className="text-white/50 text-sm">Tip: {t.tip}</p>
            </div>
          )}
        />
      );
    case "early-church":
      return (
        <DeckRunner
          items={[...EARLY_CHURCH]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(card) => (
            <div className="space-y-3">
              <p className="text-center text-white/50 text-sm">Would the early church…</p>
              <div className="rounded-3xl bg-slate-500/25 border border-white/15 p-5">
                <p className="text-white font-medium">{card.a}</p>
              </div>
              <p className="text-center text-white/40 text-xs">OR</p>
              <div className="rounded-3xl bg-violet-500/20 border border-violet-300/30 p-5">
                <p className="text-white font-medium">{card.b}</p>
              </div>
            </div>
          )}
        />
      );
    case "disciple-draft":
      return <DraftEngine cards={DISCIPLE_DRAFT} onComplete={finish} />;
    case "holy-hot-potato":
      return (
        <DeckRunner
          items={[...HOLY_HOT_POTATO]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(c) => (
            <div className="rounded-3xl border border-rose-400/30 bg-rose-500/15 p-6 min-h-48 flex items-center">
              <p className="text-xl text-white font-semibold">{c}</p>
            </div>
          )}
        />
      );
    case "five-loaves":
      return (
        <DeckRunner
          items={[...FIVE_LOAVES]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(c) => (
            <div className="rounded-3xl border border-amber-400/20 bg-amber-500/10 p-6 space-y-3">
              <p className="text-amber-200 text-xs uppercase">Constraint</p>
              <p className="text-white/80 text-sm">{c.constraint}</p>
              <p className="text-white text-lg font-semibold pt-2 border-t border-white/10">{c.mission}</p>
            </div>
          )}
        />
      );
    case "twelve-spies":
      return (
        <DeckRunner
          items={[...TWELVE_SPIES]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(s) => (
            <div className="space-y-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-white/50 text-xs uppercase mb-1">Intel</p>
                <p className="text-white font-medium">{s.intel}</p>
              </div>
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-4">
                <p className="text-emerald-200 text-xs uppercase">Faith report</p>
                <p className="text-white/80 text-sm">{s.faithRead}</p>
              </div>
              <div className="rounded-2xl border border-rose-400/20 bg-rose-500/10 p-4">
                <p className="text-rose-200 text-xs uppercase">Fear report</p>
                <p className="text-white/80 text-sm">{s.fearRead}</p>
              </div>
            </div>
          )}
        />
      );
    case "nehemiah-wall":
      return (
        <DeckRunner
          items={[...NEHEMIAH_WALL]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(c) => (
            <div className="rounded-3xl border border-stone-400/20 bg-stone-500/10 p-6 min-h-48 flex items-center">
              <p className="text-xl text-white font-semibold">{c}</p>
            </div>
          )}
        />
      );
    case "esther-table":
      return <TriviaEngine items={ESTHER_TABLE as TriviaItem[]} difficulty={difficulty} onComplete={finish} />;
    case "manna-budget":
      return (
        <DeckRunner
          items={[...MANNA_BUDGET]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(m) => (
            <div className="space-y-3">
              <p className="text-white text-sm">{m.situation}</p>
              <div className="rounded-2xl bg-emerald-500/15 border border-emerald-300/30 p-4">
                <p className="text-emerald-200 text-xs uppercase">Generous</p>
                <p className="text-white font-medium">{m.generous}</p>
              </div>
              <div className="rounded-2xl bg-amber-500/15 border border-amber-300/30 p-4">
                <p className="text-amber-200 text-xs uppercase">Tight</p>
                <p className="text-white font-medium">{m.tight}</p>
              </div>
            </div>
          )}
        />
      );
    case "sabbath-reset":
      return (
        <DeckRunner
          items={[...SABBATH_RESET]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(c) => (
            <div className="rounded-3xl border border-sky-400/20 bg-sky-500/10 p-6 min-h-48 flex items-center">
              <p className="text-xl text-white font-semibold">{c}</p>
            </div>
          )}
        />
      );
    case "mission-passport":
      return (
        <DeckRunner
          items={[...MISSION_PASSPORT]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(p) => (
            <div className="rounded-3xl border border-orange-400/20 bg-orange-500/10 p-6 space-y-2">
              <p className="text-orange-200 text-xs uppercase">{p.place}</p>
              <p className="text-white font-medium">{p.story}</p>
              <p className="text-white/60 text-sm pt-2 border-t border-white/10">{p.ask}</p>
            </div>
          )}
        />
      );
    case "psalm-mood":
      return <TriviaEngine items={PSALM_MOOD as TriviaItem[]} difficulty={difficulty} onComplete={finish} />;
    case "shepherd-voice":
      return <QuotesEngine items={SHEPHERD_VOICE} difficulty={difficulty} onComplete={finish} label="voice points" />;
    case "tabernacle-tour":
      return <ParableEngine items={TABERNACLE_TOUR} difficulty={difficulty} onComplete={finish} label="tour points" />;
    case "jordan-crossing":
      return (
        <DeckRunner
          items={[...JORDAN_CROSSING]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(c) => (
            <div className="rounded-3xl border border-sky-400/30 bg-sky-500/15 p-6 min-h-48 flex items-center">
              <p className="text-xl text-white font-semibold">{c}</p>
            </div>
          )}
        />
      );
    case "upper-room":
      return (
        <DeckRunner
          items={[...UPPER_ROOM]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(c) => (
            <div className="rounded-3xl border border-pink-400/20 bg-pink-500/10 p-6 min-h-48 flex items-center">
              <p className="text-xl text-white font-semibold">{c}</p>
            </div>
          )}
        />
      );
    case "jonah-forecast":
      return (
        <DeckRunner
          items={[...JONAH_FORECAST]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(card) => (
            <div className="space-y-3">
              <p className="text-center text-white/50 text-sm">Forecast</p>
              <div className="rounded-3xl bg-sky-500/20 border border-sky-300/30 p-5">
                <p className="text-white font-medium">{card.a}</p>
              </div>
              <p className="text-center text-white/40 text-xs">OR</p>
              <div className="rounded-3xl bg-indigo-500/20 border border-indigo-300/30 p-5">
                <p className="text-white font-medium">{card.b}</p>
              </div>
            </div>
          )}
        />
      );
    case "holy-fool":
      return (
        <DeckRunner
          items={[...HOLY_FOOL]}
          difficulty={difficulty}
          onComplete={deckDone}
          renderCard={(s) => (
            <div className="rounded-3xl border border-orange-400/20 bg-orange-500/10 p-6 space-y-3">
              <p className="text-orange-200 text-xs uppercase">Scene</p>
              <p className="text-white font-semibold">{s.scene}</p>
              <p className="text-white/70 text-sm">Prop: {s.prop}</p>
              <p className="text-white/80 text-sm pt-2 border-t border-white/10">Twist: {s.twist}</p>
            </div>
          )}
        />
      );
    default:
      return <p className="text-white/60">Unknown game.</p>;
  }
}
