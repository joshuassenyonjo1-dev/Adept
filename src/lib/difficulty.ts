export type Difficulty = "easy" | "medium" | "hard" | "insane";

export const DIFFICULTIES: readonly Difficulty[] = ["easy", "medium", "hard", "insane"];

export const DIFFICULTY_RANK: Record<Difficulty, number> = {
  easy: 0,
  medium: 1,
  hard: 2,
  insane: 3,
};

export type DifficultyRules = {
  label: string;
  blurb: string;
  roundSize: number;
  seconds: number;
  timed: boolean;
  skipAllowed: boolean;
  streakBonus: boolean;
};

export const DIFFICULTY_RULES: Record<Difficulty, DifficultyRules> = {
  easy: {
    label: "Easy",
    blurb: "Warm-up. Famous cards. No clock. Skip anytime.",
    roundSize: 8,
    seconds: 25,
    timed: false,
    skipAllowed: true,
    streakBonus: false,
  },
  medium: {
    label: "Medium",
    blurb: "Full round. Light timer. Streaks start paying.",
    roundSize: 12,
    seconds: 18,
    timed: true,
    skipAllowed: true,
    streakBonus: true,
  },
  hard: {
    label: "Hard",
    blurb: "Obscure cards. Tight clock. Misses break streaks.",
    roundSize: 16,
    seconds: 12,
    timed: true,
    skipAllowed: true,
    streakBonus: true,
  },
  insane: {
    label: "Insane",
    blurb: "Trick wording. Brutal timer. Quiz games hide Skip.",
    roundSize: 20,
    seconds: 8,
    timed: true,
    skipAllowed: false,
    streakBonus: true,
  },
};

const BASE_POINTS: Record<Difficulty, number> = {
  easy: 5,
  medium: 10,
  hard: 15,
  insane: 20,
};

export function parseDifficulty(raw: unknown): Difficulty {
  return typeof raw === "string" && DIFFICULTIES.includes(raw as Difficulty)
    ? (raw as Difficulty)
    : "medium";
}

export function itemRank(d?: string): number {
  if (d && d in DIFFICULTY_RANK) return DIFFICULTY_RANK[d as Difficulty];
  return DIFFICULTY_RANK.medium;
}

/** Untagged items stay in every pool (legacy). Tagged items must match the rank. */
export function filterByDifficulty<T extends { difficulty?: string }>(
  items: T[],
  d: Difficulty,
): T[] {
  const want = DIFFICULTY_RANK[d];
  const tagged = items.filter((i) => i.difficulty);
  const untagged = items.filter((i) => !i.difficulty);
  const exact = tagged.filter((i) => itemRank(i.difficulty) === want);
  if (exact.length) return exact;
  // ponytail: empty exact rank widens ±1 so a thin bank still plays; upgrade = tag more cards
  const near = tagged.filter((i) => Math.abs(itemRank(i.difficulty) - want) <= 1);
  if (near.length) return near;
  if (tagged.length) return tagged;
  return untagged.length ? untagged : items;
}

export function scoreCorrect(d: Difficulty, streak: number): number {
  const bonus =
    DIFFICULTY_RULES[d].streakBonus && streak > 1 ? Math.min(streak - 1, 5) * 2 : 0;
  return BASE_POINTS[d] + bonus;
}

export function nextStreak(prev: number, correct: boolean): number {
  return correct ? prev + 1 : 0;
}
