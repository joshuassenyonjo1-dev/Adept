import type { DjBrief, DjTrack } from "../content/worshipDj";

export function scoreSetlist(brief: DjBrief, picks: DjTrack[]): { score: number; notes: string[] } {
  const notes: string[] = [];
  let score = 0;
  if (picks.length < 4) return { score: 0, notes: ["Need at least 4 tracks"] };

  const tempos = new Set(picks.map((p) => p.tempo));
  const vibes = new Set(picks.map((p) => p.vibe));
  const themes = new Set(picks.map((p) => p.theme));
  const sw = picks.filter((p) => p.lang === "SW" || p.lang === "mix").length;

  if (brief.needTempos?.every((t) => tempos.has(t))) {
    score += 10;
    notes.push("Tempo mix locked");
  } else if (brief.needTempos) notes.push("Missing a required tempo");

  if (brief.needVibes?.every((v) => vibes.has(v))) {
    score += 10;
    notes.push("Vibe coverage");
  } else if (brief.needVibes) notes.push("Missing a required vibe");

  if (brief.needThemes?.some((t) => themes.has(t))) {
    score += 10;
    notes.push("Theme hit");
  } else if (brief.needThemes) notes.push("Theme missed");

  if (brief.minSwahili && sw >= brief.minSwahili) {
    score += 10;
    notes.push("Swahili / mix in the set");
  } else if (brief.minSwahili) notes.push(`Need ${brief.minSwahili}+ SW/mix tracks`);

  if (brief.openFast && picks[0]?.tempo === "fast") {
    score += 10;
    notes.push("Opened hot");
  } else if (brief.openFast) notes.push("Opener should be fast");

  if (brief.closeSlow && picks[picks.length - 1]?.tempo === "slow") {
    score += 10;
    notes.push("Closed in the secret place");
  } else if (brief.closeSlow) notes.push("Closer should be slow");

  return { score, notes };
}
