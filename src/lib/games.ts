export type Genre =
  | "Party"
  | "Trivia"
  | "Family"
  | "Worship"
  | "Adventure"
  | "Icebreakers"
  | "Strategy"
  | "Chaos";

export type GameMeta = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  genres: Genre[];
  players: string;
  minutes: string;
  energy: "chill" | "medium" | "high";
  accent: string;
  emoji: string;
  howTo: {
    goal: string;
    setup: string[];
    rules: string[];
    tips?: string[];
  };
};

export const GENRES: { id: Genre; label: string; emoji: string }[] = [
  { id: "Party", label: "Party", emoji: "🎉" },
  { id: "Trivia", label: "Trivia", emoji: "🧠" },
  { id: "Family", label: "Family", emoji: "👨‍👩‍👧‍👦" },
  { id: "Worship", label: "Worship", emoji: "🎵" },
  { id: "Adventure", label: "Adventure", emoji: "🗺️" },
  { id: "Icebreakers", label: "Icebreakers", emoji: "🧊" },
  { id: "Strategy", label: "Strategy", emoji: "♟️" },
  { id: "Chaos", label: "Chaos", emoji: "⚡" },
];

export const GAMES: GameMeta[] = [
  {
    id: "truth-or-dare",
    title: "Faith Truth or Dare",
    tagline: "Heart-open truths. Joyful dares. Zero cringe gospel.",
    description:
      "Christian-appropriate truth prompts and energetic dares for youth nights, cells, and crew hangs.",
    genres: ["Party", "Icebreakers"],
    players: "3–20",
    minutes: "15–40",
    energy: "medium",
    accent: "#A855F7",
    emoji: "🔥",
    howTo: {
      goal: "Build trust and joy through honest sharing and playful obedience-style dares.",
      setup: [
        "Sit in a circle (or pass the phone).",
        "Pick a starting player.",
        "Optional: keep score for boldest truth / best dare.",
      ],
      rules: [
        "On your turn choose Truth or Dare.",
        "Complete it within ~60 seconds.",
        "Anyone can pass once per game—then you must do the other type.",
        "Keep it kind, reverent, and fun. No humiliation.",
      ],
      tips: ["Celebrate vulnerability. Clap for courage."],
    },
  },
  {
    id: "bible-charades",
    title: "Bible Charades",
    tagline: "Act it out. No words. Holy laughter guaranteed.",
    description:
      "Mime Bible stories, parables, miracles, and church-life moments while your team guesses.",
    genres: ["Party", "Family"],
    players: "4–16",
    minutes: "15–35",
    energy: "high",
    accent: "#38BDF8",
    emoji: "🎭",
    howTo: {
      goal: "Score points by guessing the prompt before time runs out.",
      setup: ["Split into 2 teams.", "One phone for the actor.", "Agree on round length (default 60s)."],
      rules: [
        "Actor sees the prompt; no talking, spelling, or mouthing words.",
        "Team shouts guesses.",
        "Correct guess = 1 point; skip = 0 and next card.",
        "Play to a target score or card count.",
      ],
    },
  },
  {
    id: "scripture-trivia",
    title: "Scripture Trivia",
    tagline: "Hundreds of Bible Qs. Categories. Real bragging rights.",
    description:
      "Multi-round Bible trivia across people, places, OT/NT, and more—pulled from Adept’s deep question bank.",
    genres: ["Trivia", "Family"],
    players: "1–20",
    minutes: "10–40",
    energy: "medium",
    accent: "#FF6B00",
    emoji: "📖",
    howTo: {
      goal: "Answer correctly across rounds and climb the scoreboard.",
      setup: ["Solo or pass-and-play.", "Pick categories or Mixed.", "Choose round length."],
      rules: [
        "Read the question; pick from 4 choices.",
        "Correct = points (harder can show verse notes).",
        "Complete all rounds to see your final score.",
      ],
    },
  },
  {
    id: "would-you-rather",
    title: "Would You Rather",
    tagline: "Faith-life dilemmas. Pick a side. Defend it.",
    description:
      "Christian life tradeoffs that spark conversation—not controversy for controversy’s sake.",
    genres: ["Icebreakers", "Party"],
    players: "2–30",
    minutes: "10–30",
    energy: "chill",
    accent: "#F472B6",
    emoji: "⚖️",
    howTo: {
      goal: "Choose A or B, then share why in one sentence.",
      setup: ["Show the phone to the room.", "Optional: stand left/right for A/B."],
      rules: [
        "Everyone picks silently, then reveal.",
        "1–2 people explain each side.",
        "No dunking on the other choice—curiosity only.",
      ],
    },
  },
  {
    id: "proverbs-race",
    title: "Proverbs Wisdom Race",
    tagline: "Finish the proverb. Race the clock. Get wise.",
    description:
      "See the start of a Proverb—type or tap the ending before time’s up.",
    genres: ["Trivia", "Strategy"],
    players: "1–8",
    minutes: "8–20",
    energy: "medium",
    accent: "#FBBF24",
    emoji: "🦉",
    howTo: {
      goal: "Complete as many proverb endings as you can.",
      setup: ["One device or pass-and-play.", "15 seconds per proverb."],
      rules: [
        "Read the opening line.",
        "Choose the correct ending from options.",
        "Streaks boost your wisdom score.",
      ],
    },
  },
  {
    id: "worship-tune",
    title: "Worship Name That Tune",
    tagline: "Hints drop. Guess the song. Lead the chorus.",
    description:
      "Guess worship & hymn titles from lyric fragments—East African favorites welcome.",
    genres: ["Worship", "Party"],
    players: "2–20",
    minutes: "10–25",
    energy: "medium",
    accent: "#34D399",
    emoji: "🎤",
    howTo: {
      goal: "Name the song with as few hints as possible.",
      setup: ["One guesser or teams.", "Hints unlock one at a time."],
      rules: [
        "Start with hint 1.",
        "Correct early = more points.",
        "Wrong guesses cost nothing but pride—try again or reveal.",
      ],
    },
  },
  {
    id: "testimony-icebreakers",
    title: "Testimony Icebreakers",
    tagline: "Prompts that unlock real stories—gently.",
    description:
      "Warm, structured prompts for sharing what God has done and what you’re believing for.",
    genres: ["Icebreakers", "Family"],
    players: "3–15",
    minutes: "15–45",
    energy: "chill",
    accent: "#C084FC",
    emoji: "✨",
    howTo: {
      goal: "Everyone shares once; listen like it’s holy ground.",
      setup: ["Circle up.", "Set a 60–90s soft timer per share."],
      rules: [
        "Draw a prompt.",
        "Share honestly; pass if too tender—draw again.",
        "No fixing. Pray a sentence after each share if you want.",
      ],
    },
  },
  {
    id: "fruits-challenge",
    title: "Fruits of the Spirit Challenge",
    tagline: "Love, joy, peace… lived out in tiny missions.",
    description:
      "Draw a fruit and complete a micro-challenge that practices that Spirit-fruit in the room.",
    genres: ["Adventure", "Family"],
    players: "3–20",
    minutes: "15–35",
    energy: "medium",
    accent: "#4ADE80",
    emoji: "🍇",
    howTo: {
      goal: "Practice each fruit through action, not just recall.",
      setup: ["Pass the phone.", "Optional team score for completed challenges."],
      rules: [
        "Draw a Fruit card.",
        "Complete the challenge (or adapt kindly).",
        "Group affirms: ‘That’s [Fruit]!’",
      ],
    },
  },
  {
    id: "bible-timeline",
    title: "Bible Timeline",
    tagline: "Put the story in order. From Creation to Paul.",
    description:
      "Drag-rank (or tap-order) major Bible events into the right sequence.",
    genres: ["Strategy", "Trivia"],
    players: "1–6",
    minutes: "8–20",
    energy: "chill",
    accent: "#60A5FA",
    emoji: "⏳",
    howTo: {
      goal: "Order shuffled events correctly for max score.",
      setup: ["Solo or collaborate.", "You’ll get a subset of events each round."],
      rules: [
        "Tap events into your order from earliest to latest.",
        "Submit to check.",
        "Points for each event in the correct position.",
      ],
    },
  },
  {
    id: "holy-chaos",
    title: "Holy Chaos",
    tagline: "Relays, mimes, and mayhem—still Jesus-centered.",
    description:
      "High-energy party challenges: hops, balloons, shepherd sprints, Jericho marches.",
    genres: ["Chaos", "Party", "Family"],
    players: "6–30",
    minutes: "15–40",
    energy: "high",
    accent: "#F87171",
    emoji: "🌪️",
    howTo: {
      goal: "Survive the chaos with joy; optional team points.",
      setup: ["Clear space.", "Soft object/balloon if you have one.", "Safety first."],
      rules: [
        "Draw a chaos challenge.",
        "Host reads; group does it.",
        "Complete = cheer. Fail = laugh and retry once.",
      ],
      tips: ["Adapt physical challenges for mobility needs."],
    },
  },
  {
    id: "parable-match",
    title: "Parable Match",
    tagline: "Clues in. Title out. Retell the heart of the story.",
    description:
      "Match clue sets to the right parable, then retell the point in one breath.",
    genres: ["Trivia", "Strategy"],
    players: "2–12",
    minutes: "10–25",
    energy: "medium",
    accent: "#A78BFA",
    emoji: "🌱",
    howTo: {
      goal: "Identify the parable and nail its meaning.",
      setup: ["Teams or solo.", "Clues reveal progressively."],
      rules: [
        "Study the clues.",
        "Pick the parable title.",
        "Bonus: say the main point in one sentence.",
      ],
    },
  },
  {
    id: "kindness-prompts",
    title: "Kindness Commission",
    tagline: "Light prompts. Real love. No oversharing required.",
    description:
      "Prayer-request-adjacent kindness missions that stay light and actionable.",
    genres: ["Icebreakers", "Family", "Adventure"],
    players: "2–20",
    minutes: "10–30",
    energy: "chill",
    accent: "#FB7185",
    emoji: "💗",
    howTo: {
      goal: "Leave with at least one kindness you’ll actually do.",
      setup: ["Draw cards.", "Optional: pair up as accountability buddies."],
      rules: [
        "Draw a kindness prompt.",
        "Do it now if possible, or schedule it.",
        "Check in before the night ends.",
      ],
    },
  },
  {
    id: "faith-quotes",
    title: "Faith Quote Guess",
    tagline: "Verses, hymns, and classic lines—who said it?",
    description:
      "Guess the source of Scripture snippets, hymns, and church-culture lines.",
    genres: ["Trivia", "Worship"],
    players: "1–15",
    minutes: "8–20",
    energy: "medium",
    accent: "#F59E0B",
    emoji: "💬",
    howTo: {
      goal: "Identify the source before options run out.",
      setup: ["Pass-and-play or shout-out mode."],
      rules: [
        "Read the quote.",
        "Pick from multiple sources.",
        "Streaks earn combo points.",
      ],
    },
  },
  {
    id: "beatitudes-live",
    title: "Beatitudes Living",
    tagline: "Blessed are… now go live it in the room.",
    description:
      "Each Beatitude comes with a live-it micro-scenario for the group.",
    genres: ["Adventure", "Icebreakers"],
    players: "3–20",
    minutes: "15–35",
    energy: "medium",
    accent: "#2DD4BF",
    emoji: "🕊️",
    howTo: {
      goal: "Experience the Beatitudes as practice, not only memory.",
      setup: ["Read Matthew 5 vibe.", "One card at a time."],
      rules: [
        "Reveal who is blessed and the promise.",
        "Do the live-it prompt together.",
        "Reflect 20 seconds: where is this hard?",
      ],
    },
  },
  {
    id: "adept-blitz",
    title: "Adept Blitz",
    tagline: "Our signature chaos: emoji, blanks, trivia, rapid-fire.",
    description:
      "The Adept original—fast rounds mixing emoji Bible, fill-in-blanks, acts, and rapid lists. Built for youth nights that go hard.",
    genres: ["Chaos", "Trivia", "Party"],
    players: "2–30",
    minutes: "10–30",
    energy: "high",
    accent: "#A855F7",
    emoji: "⚡",
    howTo: {
      goal: "Rack up blitz points across mixed mini-games.",
      setup: ["One host with the phone.", "Teams optional.", "Keep score aloud."],
      rules: [
        "Each card is a micro-challenge.",
        "Correct / complete before the timer = points.",
        "Act cards are judged by crowd cheer.",
        "Highest score wins bragging rights + prayer of thanks.",
      ],
      tips: ["This is Adept’s DNA from big-screen church nights—now pocket-sized."],
    },
  },
];

export function getGame(id: string) {
  return GAMES.find((g) => g.id === id);
}
