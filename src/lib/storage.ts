import { parseDifficulty, type Difficulty } from "./difficulty";

const KEY = "adept-hub-v1";

export type LibraryStatus = "want" | "played" | null;

export type ActivityItem = {
  id: string;
  gameId: string;
  type: "played" | "want" | "score";
  label: string;
  at: number;
  score?: number;
};

export type ProfileState = {
  name: string;
  handle: string;
  genres: string[];
  onboarded: boolean;
  want: string[];
  played: string[];
  scores: Record<string, number>;
  activity: ActivityItem[];
  lastPlayed: Record<string, number>;
  difficulties: Record<string, Difficulty>;
};

const defaultState = (): ProfileState => ({
  name: "Rea",
  handle: "@rea",
  genres: [],
  onboarded: false,
  want: [],
  played: [],
  scores: {},
  activity: [],
  lastPlayed: {},
  difficulties: {},
});

function canUse() {
  return typeof window !== "undefined";
}

export function loadProfile(): ProfileState {
  if (!canUse()) return defaultState();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch {
    return defaultState();
  }
}

export function saveProfile(state: ProfileState) {
  if (!canUse()) return;
  localStorage.setItem(KEY, JSON.stringify(state));
  window.dispatchEvent(new Event("adept-profile"));
}

export function updateProfile(patch: Partial<ProfileState> | ((s: ProfileState) => ProfileState)) {
  const cur = loadProfile();
  const next = typeof patch === "function" ? patch(cur) : { ...cur, ...patch };
  saveProfile(next);
  return next;
}

export function toggleWant(gameId: string) {
  return updateProfile((s) => {
    const has = s.want.includes(gameId);
    const want = has ? s.want.filter((id) => id !== gameId) : [...s.want, gameId];
    const activity: ActivityItem[] = has
      ? s.activity
      : [
          {
            id: `${Date.now()}-want`,
            gameId,
            type: "want" as const,
            label: "Added to Want",
            at: Date.now(),
          },
          ...s.activity,
        ].slice(0, 40);
    return { ...s, want, activity };
  });
}

export function markPlayed(gameId: string, score?: number) {
  return updateProfile((s) => {
    const played = s.played.includes(gameId) ? s.played : [...s.played, gameId];
    const want = s.want.filter((id) => id !== gameId);
    const scores =
      score === undefined
        ? s.scores
        : { ...s.scores, [gameId]: Math.max(score, s.scores[gameId] ?? 0) };
    const activity: ActivityItem[] = [
      {
        id: `${Date.now()}-played`,
        gameId,
        type: (score === undefined ? "played" : "score") as ActivityItem["type"],
        label: score === undefined ? "Marked played" : `Scored ${score}`,
        at: Date.now(),
        score,
      },
      ...s.activity,
    ].slice(0, 40);
    return {
      ...s,
      played,
      want,
      scores,
      activity,
      lastPlayed: { ...s.lastPlayed, [gameId]: Date.now() },
    };
  });
}

export function libraryStatus(s: ProfileState, gameId: string): LibraryStatus {
  if (s.played.includes(gameId)) return "played";
  if (s.want.includes(gameId)) return "want";
  return null;
}

export function getDifficulty(gameId: string, state?: ProfileState): Difficulty {
  const s = state ?? loadProfile();
  return parseDifficulty(s.difficulties?.[gameId]);
}

export function setDifficulty(gameId: string, difficulty: Difficulty) {
  return updateProfile((s) => ({
    ...s,
    difficulties: { ...s.difficulties, [gameId]: difficulty },
  }));
}
