import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { GAMES } from "../lib/games.ts";
import { scoreSetlist } from "./engines/scoreSetlist.ts";
import { DJ_BRIEFS, DJ_TRACKS } from "./content/worshipDj.ts";
import { ARMOR_BOSSES, ARMOR_PIECES } from "./content/armorLoadout.ts";
import { MIRACLE_COURT } from "./content/miracleCourt.ts";
import { PAUL_RACE } from "./content/paulRace.ts";
import { PSALM_REMIX } from "./content/psalmRemix.ts";
import { PROPHECY_DECODER } from "./content/prophecyDecoder.ts";
import { SILENT_GOSPEL } from "./content/silentGospel.ts";
import { WHO_SAID_IT } from "./content/whoSaidIt.ts";
import { LEVITICAL_ODD } from "./content/leviticalOdd.ts";
import { PRAYER_WALK } from "./content/prayerWalk.ts";
import { TENTMAKING } from "./content/tentmaking.ts";
import { REVELATION_MATCH } from "./content/revelationMatch.ts";
import { IMPOSTOR_DISCIPLE } from "./content/impostorDisciple.ts";
import { FRUIT_VS_FLESH } from "./content/fruitVsFlesh.ts";
import { XREF_HUNT } from "./content/xrefHunt.ts";
import { CHURCH_FATHERS } from "./content/churchFathers.ts";
import { PARABLE_REMIX } from "./content/parableRemix.ts";
import { TONGUE_TWISTERS } from "./content/tongueTwisters.ts";
import { EARLY_CHURCH } from "./content/earlyChurch.ts";
import { DISCIPLE_DRAFT } from "./content/discipleDraft.ts";
import { HOLY_HOT_POTATO } from "./content/holyHotPotato.ts";
import { FIVE_LOAVES } from "./content/fiveLoaves.ts";
import { TWELVE_SPIES } from "./content/twelveSpies.ts";
import { NEHEMIAH_WALL } from "./content/nehemiahWall.ts";
import { ESTHER_TABLE } from "./content/estherTable.ts";
import { MANNA_BUDGET } from "./content/mannaBudget.ts";
import { SABBATH_RESET } from "./content/sabbathReset.ts";
import { MISSION_PASSPORT } from "./content/missionPassport.ts";
import { PSALM_MOOD } from "./content/psalmMood.ts";
import { SHEPHERD_VOICE } from "./content/shepherdVoice.ts";
import { TABERNACLE_TOUR } from "./content/tabernacleTour.ts";
import { JORDAN_CROSSING } from "./content/jordanCrossing.ts";
import { UPPER_ROOM } from "./content/upperRoom.ts";
import { JONAH_FORECAST } from "./content/jonahForecast.ts";
import { HOLY_FOOL } from "./content/holyFool.ts";

const decks: [string, { length: number }][] = [
  ["armor bosses", ARMOR_BOSSES],
  ["miracle court", MIRACLE_COURT],
  ["paul race", PAUL_RACE],
  ["psalm remix", PSALM_REMIX],
  ["prophecy", PROPHECY_DECODER],
  ["silent gospel", SILENT_GOSPEL],
  ["who said it", WHO_SAID_IT],
  ["levitical", LEVITICAL_ODD],
  ["dj tracks", DJ_TRACKS],
  ["prayer walk", PRAYER_WALK],
  ["tentmaking", TENTMAKING],
  ["revelation", REVELATION_MATCH],
  ["impostor", IMPOSTOR_DISCIPLE],
  ["fruit vs flesh", FRUIT_VS_FLESH],
  ["xref", XREF_HUNT],
  ["fathers", CHURCH_FATHERS],
  ["parable remix", PARABLE_REMIX],
  ["twisters", TONGUE_TWISTERS],
  ["early church", EARLY_CHURCH],
  ["draft", DISCIPLE_DRAFT],
  ["hot potato", HOLY_HOT_POTATO],
  ["five loaves", FIVE_LOAVES],
  ["spies", TWELVE_SPIES],
  ["nehemiah", NEHEMIAH_WALL],
  ["esther", ESTHER_TABLE],
  ["manna", MANNA_BUDGET],
  ["sabbath", SABBATH_RESET],
  ["passport", MISSION_PASSPORT],
  ["psalm mood", PSALM_MOOD],
  ["shepherd", SHEPHERD_VOICE],
  ["tabernacle", TABERNACLE_TOUR],
  ["jordan", JORDAN_CROSSING],
  ["upper room", UPPER_ROOM],
  ["jonah", JONAH_FORECAST],
  ["holy fool", HOLY_FOOL],
];

assert.ok(ARMOR_PIECES.length >= 6, "need the six armor pieces");
assert.ok(GAMES.length >= 50, `catalog ${GAMES.length} < 50`);
assert.equal(new Set(GAMES.map((g) => g.id)).size, GAMES.length, "duplicate game ids");
const playerSrc = readFileSync(new URL("./GamePlayer.tsx", import.meta.url), "utf8");
const wired = new Set([...playerSrc.matchAll(/case "([^"]+)":/g)].map((m) => m[1]));
for (const id of GAMES.map((g) => g.id)) {
  assert.ok(wired.has(id), `GamePlayer missing case ${id}`);
}

const player = readFileSync(new URL("./GamePlayer.tsx", import.meta.url), "utf8");
const cases = [...player.matchAll(/case "([^"]+)":/g)].map((m) => m[1]);
for (const g of GAMES) {
  assert.ok(cases.includes(g.id), `GamePlayer missing ${g.id}`);
}
assert.equal(cases.length, GAMES.length, "GamePlayer case count != catalog");
for (const [name, deck] of decks) {
  assert.ok(deck.length >= 40, `${name} is ${deck.length}`);
}

const brief = DJ_BRIEFS.find((b) => b.openFast && b.closeSlow);
assert.ok(brief);
const fast = DJ_TRACKS.find((t) => t.tempo === "fast");
const slow = DJ_TRACKS.find((t) => t.tempo === "slow");
const mid = DJ_TRACKS.find((t) => t.tempo === "mid");
assert.ok(fast && slow && mid);
const hit = scoreSetlist(brief, [fast, mid, mid, mid, slow]);
assert.ok(hit.score >= 20, `open/close set scored ${hit.score}`);
const miss = scoreSetlist(brief, [slow, mid, mid, mid, fast]);
assert.ok(miss.score < hit.score, "wrong opener/closer should score lower");

console.log(`catalog.check ok · ${GAMES.length} games · ${decks.length} new decks`);
