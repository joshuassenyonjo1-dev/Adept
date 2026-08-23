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
      goal: "Build trust and joy through honest sharing and playful dares. Score for every card you complete; streaks pay on Medium+.",
      setup: [
        "Sit in a circle (or pass the phone).",
        "Pick Easy / Medium / Hard / Insane — last pick is remembered.",
        "Hard+ draws deeper, more demanding cards and starts a timer.",
      ],
      rules: [
        "On your turn do the card (truth or dare as shown).",
        "Tap Done when you finish — Skip breaks your streak.",
        "Anyone can pass once per night if a card is too tender — then draw again.",
        "Keep it kind, reverent, and fun. No humiliation.",
      ],
      tips: ["Celebrate vulnerability. Clap for courage. Insane is for crews who already trust each other."],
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
      goal: "Score by guessing the prompt before the clock dies. Streaks stack.",
      setup: [
        "Split into 2 teams. One phone for the actor.",
        "Pick difficulty — Easy is 60s, Insane is 20s and obscure cards.",
      ],
      rules: [
        "Actor taps to reveal; no talking, spelling, or mouthing words.",
        "Team shouts guesses. Got it! scores; Skip breaks the streak.",
        "Hard+ pulls lesser-known people, places, and parables.",
      ],
    },
  },
  {
    id: "scripture-trivia",
    title: "Scripture Trivia",
    tagline: "300+ Bible Qs. Four difficulties. Real quiz-bowl bragging rights.",
    description:
      "Multi-round Bible trivia across people, places, OT/NT, prophets, parables, and obscure corners—Easy is Sunday school, Insane is annotation-nerd.",
    genres: ["Trivia", "Family"],
    players: "1–20",
    minutes: "10–40",
    energy: "medium",
    accent: "#FF6B00",
    emoji: "📖",
    howTo: {
      goal: "Quiz-bowl the Bible. Hard+ is actually hard — obscure names, trick wording, tight clock.",
      setup: [
        "Solo or pass-and-play.",
        "Pick difficulty (remembered), then Mixed or a category.",
        "Easy = 2×6 Qs. Medium = 3×8. Hard = 3×8 timed. Insane = 4×10, no verse hints.",
      ],
      rules: [
        "Four choices. Correct answers score more on higher difficulties.",
        "Streaks add combo points. A miss or timeout resets the streak.",
        "Verse notes show after you answer — except on Insane.",
      ],
      tips: ["Insane is for the friend who annotates their Bible in three colors."],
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
      goal: "Choose A or B, then defend it in one sentence. Hard+ is vocation and ethics, not gotchas.",
      setup: ["Show the phone to the room.", "Optional: stand left/right for A/B.", "Pick a difficulty."],
      rules: [
        "Everyone picks silently, then reveal.",
        "1–2 people explain each side. Tap Done when the room has spoken.",
        "No dunking on the other choice — curiosity only.",
        "Medium+ runs a soft timer so debates don’t swallow the night.",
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
      goal: "Finish the proverb before the clock — streaks boost wisdom points.",
      setup: ["One device or pass-and-play.", "Difficulty sets bank, timer, and round length."],
      rules: [
        "Read the opening line. Tap the correct ending.",
        "Hard+ uses lesser-known Proverbs (Agur, numerical sayings).",
        "A miss or timeout resets your streak. Ref shows after you answer.",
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
      goal: "Name the song with as few hints as possible. Early guesses pay more.",
      setup: ["One guesser or teams.", "Difficulty caps how many hints you get."],
      rules: [
        "Start with hint 1. Hard has two hints; Insane has one and stricter matching.",
        "Type the title. Correct early = bonus on top of difficulty points.",
        "Reveal & skip is hidden on Insane. Streaks stack.",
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
      goal: "Everyone shares; listen like it’s holy ground. Done scores; Skip is always allowed.",
      setup: ["Circle up.", "Pick difficulty — Hard+ draws mid-story and costly-obedience prompts."],
      rules: [
        "Draw a prompt. Share honestly.",
        "Too tender? Skip and draw again — no shame.",
        "No fixing. Pray a sentence after each share if you want.",
        "Medium+ soft-times the share so the circle keeps moving.",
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
      goal: "Practice each fruit through a real micro-mission, not a memory verse.",
      setup: ["Pass the phone.", "Difficulty filters how costly the mission is."],
      rules: [
        "Draw a Fruit card. Complete it (or adapt kindly).",
        "Tap Done to score. Group affirms: ‘That’s [Fruit]!’",
        "Hard+ asks for week-long or public practice.",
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
      goal: "Order shuffled events earliest → latest. Points per event in the right slot.",
      setup: [
        "Solo or collaborate.",
        "Easy = 5 famous events with blurbs. Insane = 10 close-together, obscure ones, no blurbs.",
      ],
      rules: [
        "Use arrows to reorder.",
        "Submit to check. Only exact positions score.",
        "Difficulty also changes which part of the canon you see.",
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
      goal: "Survive the chaos with joy. Done scores; adapt anything that isn’t safe.",
      setup: ["Clear space.", "Soft object/balloon if you have one.", "Safety first.", "Pick difficulty."],
      rules: [
        "Host reads the challenge. The group does it.",
        "Complete = Done. Fail = laugh, retry once, or Skip.",
        "Insane cards are multi-step timed mayhem.",
      ],
      tips: ["Adapt physical challenges for mobility needs. Nobody is the joke."],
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
      goal: "Identify the parable from clues, then retell its heart in one breath.",
      setup: ["Teams or solo.", "Hard shows 2 clues; Insane shows 1."],
      rules: [
        "Study the clues. Pick the title before time’s up.",
        "Correct = points + a bonus retell (+5).",
        "Wrong or timeout moves on and breaks the streak.",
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
      goal: "Leave with at least one kindness you’ll actually do. Done scores the commission.",
      setup: ["Draw cards.", "Optional: pair up as accountability buddies.", "Pick difficulty."],
      rules: [
        "Do it now if possible, or schedule it out loud.",
        "Hard+ is costlier (time, money, reconciliation) — still safe.",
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
      goal: "Name the source before the clock. Streaks earn combo points.",
      setup: ["Pass-and-play or shout-out mode.", "Difficulty picks the quote bank."],
      rules: [
        "Read the quote. Pick from four sources.",
        "Hard+ mixes lesser-known verses and classic lines that look alike.",
        "Timeout or miss resets the streak.",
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
      setup: ["Matthew 5 energy.", "One card at a time.", "Difficulty changes how costly the live-it is."],
      rules: [
        "Reveal who is blessed and the promise.",
        "Do the live-it prompt together. Tap Done.",
        "Reflect 20 seconds: where is this hard for you?",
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
      goal: "Rack up blitz points across emoji, blanks, trivia, acts, and rapid lists.",
      setup: ["One host with the phone.", "Teams optional.", "Difficulty sets timer, mix, and depth."],
      rules: [
        "Each card is a micro-challenge. Reveal if you need the answer.",
        "Scored! before the timer = points + streak. Miss resets.",
        "Act cards are judged by crowd cheer.",
        "Insane hides Skip. Highest score wins bragging rights + a prayer of thanks.",
      ],
      tips: ["This is Adept’s DNA from big-screen church nights — now pocket-sized."],
    },
  },
  {
    id: "armor-loadout",
    title: "Armor of God Loadout",
    tagline: "Pick three pieces. Face the week's bosses.",
    description:
      "Boss-rush Ephesians 6: kit up, then talk through comparison, panic, gossip, and dry prayer like a raid.",
    genres: ["Adventure", "Strategy"],
    players: "1–12",
    minutes: "12–25",
    energy: "medium",
    accent: "#F59E0B",
    emoji: "🛡️",
    howTo: {
      goal: "Name how truth, righteousness, peace, faith, salvation, and the Word actually counter a live attack.",
      setup: ["One phone.", "Everyone can shout kit advice.", "8 bosses per run."],
      rules: [
        "Pick 3 armor pieces before the wave.",
        "On each boss, say aloud how one piece answers the attack.",
        "Loadout holds = points. Or swap one piece and keep going.",
      ],
      tips: ["This is metaphor, not horror. Laugh, then tell the truth."],
    },
  },
  {
    id: "miracle-court",
    title: "Miracle Courtroom",
    tagline: "Prosecution vs defense. The Bible event is on the stand.",
    description:
      "Playful courtroom for Red Sea, Lazarus, manna, and more. Skeptic jab, faith reading, then a gentle note.",
    genres: ["Party", "Trivia"],
    players: "3–20",
    minutes: "15–35",
    energy: "medium",
    accent: "#FB923C",
    emoji: "⚖️",
    howTo: {
      goal: "Argue a case, vote a side, then hear the teaching note.",
      setup: ["Split prosecution / defense or just shout.", "Host reads facts."],
      rules: [
        "Hear facts, then both closings.",
        "Pick a side — defense scores a bit more because faith is the house take.",
        "Read the note. No dunking on honest questions.",
      ],
    },
  },
  {
    id: "paul-race",
    title: "Apostolic Journeys",
    tagline: "Order the map. Damascus to Rome, no GPS.",
    description:
      "Tap-rank Acts stops and letters so Paul’s race actually has a sequence.",
    genres: ["Adventure", "Strategy"],
    players: "1–8",
    minutes: "8–20",
    energy: "medium",
    accent: "#38BDF8",
    emoji: "🗺️",
    howTo: {
      goal: "Put journey events earliest → latest.",
      setup: ["Solo or argue as a crew.", "You’ll get a shuffled subset."],
      rules: ["Use arrows to reorder.", "Submit to score positions.", "Wrong order still teaches the map."],
    },
  },
  {
    id: "psalm-remix",
    title: "Psalm Remix",
    tagline: "Finish the line. Keep the poetry.",
    description:
      "See the opening of a Psalm—tap the ending before the room starts humming it.",
    genres: ["Worship", "Trivia"],
    players: "1–15",
    minutes: "8–20",
    energy: "medium",
    accent: "#C084FC",
    emoji: "📜",
    howTo: {
      goal: "Complete as many Psalm endings as you can.",
      setup: ["Pass-and-play or shout.", "Difficulty sets the clock."],
      rules: ["Read the opening.", "Pick the true ending.", "Streaks stack points."],
    },
  },
  {
    id: "prophecy-decoder",
    title: "Prophecy Decoder",
    tagline: "Symbol in. Hopeful meaning out. No scare tactics.",
    description:
      "Decode statue metals, lampstands, dry bones, and Revelation images toward worship and justice—not fear.",
    genres: ["Trivia", "Strategy"],
    players: "1–16",
    minutes: "10–30",
    energy: "medium",
    accent: "#A78BFA",
    emoji: "🔮",
    howTo: {
      goal: "Match prophetic images to their meaning.",
      setup: ["Pick a category or Mixed.", "Difficulty changes rounds and timer."],
      rules: ["Four choices.", "Correct answers stack streaks.", "Read the verse note when it shows."],
    },
  },
  {
    id: "silent-gospel",
    title: "Silent Gospel",
    tagline: "Mute movie. Gospel scenes. No words.",
    description:
      "Act Nativity-to-Emmaus (and church-life cutaways) as silent film. Teams guess the title.",
    genres: ["Party", "Family"],
    players: "4–16",
    minutes: "15–35",
    energy: "high",
    accent: "#F472B6",
    emoji: "🎬",
    howTo: {
      goal: "Guess the silent scene before time runs out.",
      setup: ["Actor only sees the phone.", "Agree teams."],
      rules: ["No talking, spelling, or mouthing.", "Got it! scores.", "Skip if the room is lost."],
    },
  },
  {
    id: "who-said-it",
    title: "Deep Cut Speakers",
    tagline: "Who said it — Bible, fathers, hymns, culture.",
    description:
      "Not just John 3:16. African fathers, desert lines, and hymn first-lines.",
    genres: ["Trivia", "Icebreakers"],
    players: "1–15",
    minutes: "8–20",
    energy: "medium",
    accent: "#FBBF24",
    emoji: "🗣️",
    howTo: {
      goal: "Name the speaker or source.",
      setup: ["Shout-out or pass-and-play."],
      rules: ["Read the line.", "Pick from four sources.", "Streaks pay."],
    },
  },
  {
    id: "levitical-odd",
    title: "Levitical Odd Law",
    tagline: "Weird Torah. Real holiness. Gleaning still slaps.",
    description:
      "Left-field Leviticus and festival law—tassels, jubilee, clean/unclean—with the justice why.",
    genres: ["Trivia", "Family"],
    players: "1–16",
    minutes: "10–30",
    energy: "medium",
    accent: "#84CC16",
    emoji: "🪔",
    howTo: {
      goal: "Get the odd law right and catch the heart behind it.",
      setup: ["Category or Mixed."],
      rules: ["Four choices.", "Read the explanation—this is the point.", "No mocking the text."],
    },
  },
  {
    id: "worship-dj",
    title: "Worship DJ",
    tagline: "Build a set under constraints. Drop it.",
    description:
      "Five-song setlists with tempo, Swahili, cross-Sunday, and close-slow briefs. East African sifa welcome.",
    genres: ["Worship", "Strategy"],
    players: "1–8",
    minutes: "8–20",
    energy: "medium",
    accent: "#34D399",
    emoji: "🎧",
    howTo: {
      goal: "Satisfy the brief with a 4–5 song set in order.",
      setup: ["One phone as the booth.", "Argue like a worship team."],
      rules: [
        "Read the brief.",
        "Tap tracks in set order (max 5).",
        "Drop the set — scoring checks tempo, vibe, theme, language.",
      ],
    },
  },
  {
    id: "prayer-walk",
    title: "Prayer Walk",
    tagline: "Prompts for the gate, market, hostel. Nothing stored.",
    description:
      "Offline prayer-walk cards for estate roads, school gates, choir lofts. No answers saved.",
    genres: ["Adventure", "Icebreakers"],
    players: "1–20",
    minutes: "15–45",
    energy: "chill",
    accent: "#2DD4BF",
    emoji: "🚶",
    howTo: {
      goal: "Pray the place in front of you, then move.",
      setup: ["Walk or sit by a window.", "Optional pairs."],
      rules: [
        "Draw a prompt.",
        "Pray 30–60s. Do not type secrets into the phone.",
        "Next place or next card.",
      ],
      tips: ["Adept does not store what you pray."],
    },
  },
  {
    id: "tentmaking",
    title: "Tentmaking",
    tagline: "Marketplace faith. Both sides can be holy.",
    description:
      "Job, hustle, bribe culture, internships, family money—Paul-the-tentmaker dilemmas for campus and CBD.",
    genres: ["Icebreakers", "Strategy"],
    players: "2–20",
    minutes: "10–30",
    energy: "chill",
    accent: "#FB7185",
    emoji: "🧵",
    howTo: {
      goal: "Pick a side and defend it in one sentence.",
      setup: ["Stand left/right or just raise hands."],
      rules: ["Reveal together.", "No dunking.", "Curiosity over winning."],
    },
  },
  {
    id: "revelation-match",
    title: "Revelation Signs",
    tagline: "Lamb, city, tree of life. Hope first.",
    description:
      "Clue-match Revelation imagery toward worship and new creation—not scare reels.",
    genres: ["Trivia", "Worship"],
    players: "2–12",
    minutes: "10–25",
    energy: "medium",
    accent: "#818CF8",
    emoji: "🏙️",
    howTo: {
      goal: "Name the image, then retell why it is good news.",
      setup: ["Teams or solo."],
      rules: ["Study clues.", "Pick the title.", "Bonus: say the hope in one breath."],
    },
  },
  {
    id: "impostor-disciple",
    title: "Impostor Disciple",
    tagline: "Four true. One almost-right. Among the twelve.",
    description:
      "Pass-the-phone roles: most get the real Bible detail, one gets a near-miss. Discuss, vote, reveal.",
    genres: ["Party", "Chaos"],
    players: "5",
    minutes: "10–25",
    energy: "high",
    accent: "#F43F5E",
    emoji: "🕵️",
    howTo: {
      goal: "Catch the impostor without wrecking the scene.",
      setup: ["Exactly 5 seats, one phone.", "Others look away on reveal."],
      rules: [
        "Each seat taps privately — Disciple or Impostor.",
        "Hide & pass.",
        "Discuss the scene, vote a seat, then reveal.",
      ],
    },
  },
  {
    id: "fruit-vs-flesh",
    title: "Fruit vs Flesh",
    tagline: "Speed-sort Galatians 5. No excuses.",
    description:
      "Rapid classify: love/joy/peace or the works of the flesh, including modern youth tells.",
    genres: ["Chaos", "Trivia"],
    players: "1–20",
    minutes: "6–15",
    energy: "high",
    accent: "#4ADE80",
    emoji: "⚔️",
    howTo: {
      goal: "Sort each card before your brain negotiates.",
      setup: ["One tapper or relay."],
      rules: ["Fruit left, flesh right.", "Correct = points.", "Wrong flashes and moves on."],
    },
  },
  {
    id: "xref-hunt",
    title: "Cross-Reference Hunt",
    tagline: "This OT line shows up where?",
    description:
      "Echo hunt: Isaiah in the Gospels, Psalms on the cross, Torah in Paul.",
    genres: ["Trivia", "Strategy"],
    players: "1–12",
    minutes: "10–30",
    energy: "medium",
    accent: "#67E8F9",
    emoji: "🔗",
    howTo: {
      goal: "Pick the pairing verse or book.",
      setup: ["Category or Mixed."],
      rules: ["Read the hook.", "Four choices.", "Explanation shows the thread."],
    },
  },
  {
    id: "church-fathers",
    title: "Church Fathers",
    tagline: "Hippo, Alexandria, Carthage, Axum.",
    description:
      "Early church and African fathers: Athanasius, Perpetua, Augustine, Frumentius, desert wisdom.",
    genres: ["Trivia", "Family"],
    players: "1–16",
    minutes: "10–30",
    energy: "medium",
    accent: "#D6B07C",
    emoji: "🏺",
    howTo: {
      goal: "Get the history right without turning it into a lecture.",
      setup: ["Category or Mixed."],
      rules: ["Four choices.", "Read the note — these are our older siblings."],
    },
  },
  {
    id: "parable-remix",
    title: "Parable Remix Court",
    tagline: "Matatu retell → original title.",
    description:
      "Modern Nairobi/Kampala/hostel clues; you name the parable and its point.",
    genres: ["Trivia", "Party"],
    players: "2–16",
    minutes: "10–25",
    energy: "medium",
    accent: "#F59E0B",
    emoji: "🚐",
    howTo: {
      goal: "Identify the parable from a street retell.",
      setup: ["Teams love this."],
      rules: ["Read modern clues.", "Pick the original title.", "Retell the heart in one breath."],
    },
  },
  {
    id: "tongue-twister",
    title: "Scripture Twisters",
    tagline: "Say it fast. Don’t blaspheme the consonants.",
    description:
      "Verse-ish tongue twisters and recitation races for youth nights that need volume.",
    genres: ["Party", "Chaos"],
    players: "3–20",
    minutes: "8–20",
    energy: "high",
    accent: "#E879F9",
    emoji: "👅",
    howTo: {
      goal: "Clean recitation before the timer (or the room) dies laughing.",
      setup: ["Stand or sit. Pass the phone."],
      rules: ["Read the twister.", "Use the tip.", "Done if you survive it twice."],
    },
  },
  {
    id: "early-church",
    title: "Would the Early Church",
    tagline: "Acts sitting-room vs our group chat.",
    description:
      "A/B scenarios: would the first believers do this like we do? Defend without nostalgia cosplay.",
    genres: ["Icebreakers", "Strategy"],
    players: "2–25",
    minutes: "10–30",
    energy: "chill",
    accent: "#94A3B8",
    emoji: "🏛️",
    howTo: {
      goal: "Pick A or B, then one sentence why.",
      setup: ["Left/right in the room optional."],
      rules: ["No dunking on ‘modern’.", "Curiosity. Then maybe change a habit."],
    },
  },
  {
    id: "disciple-draft",
    title: "Disciple Draft",
    tagline: "Five packs. Build a week hand.",
    description:
      "Card-draft prayer, justice, craft, rest, hospitality. Lock a practice before Sunday.",
    genres: ["Strategy", "Adventure"],
    players: "1–8",
    minutes: "8–20",
    energy: "chill",
    accent: "#A855F7",
    emoji: "🃏",
    howTo: {
      goal: "Draft 5 micro-practices and actually do the first one.",
      setup: ["Solo or snake-draft aloud."],
      rules: ["Each pack: pick one of three.", "Show the week hand.", "Tell one person the first card."],
    },
  },
  {
    id: "holy-hot-potato",
    title: "Holy Hot Potato",
    tagline: "Pass the phone. Ten seconds. Shout.",
    description:
      "Physical-ish pass-and-yell prompts that stay kind and mobility-aware.",
    genres: ["Chaos", "Party"],
    players: "6–30",
    minutes: "10–25",
    energy: "high",
    accent: "#FB7185",
    emoji: "🥔",
    howTo: {
      goal: "Survive the pass without dropping joy.",
      setup: ["Circle. Soft pass. Safety first."],
      rules: ["Read. Do the 10-second act.", "Pass. Adapt seated if needed."],
    },
  },
  {
    id: "five-loaves",
    title: "Five Loaves Kitchen",
    tagline: "Scarcity constraint. Still feed the room.",
    description:
      "Loaves-and-fish missions: little time, little snack, little airtime — still love people.",
    genres: ["Family", "Adventure"],
    players: "3–20",
    minutes: "12–30",
    energy: "medium",
    accent: "#FBBF24",
    emoji: "🍞",
    howTo: {
      goal: "Complete the mission under the constraint.",
      setup: ["Use what’s actually in the room."],
      rules: ["Honor the constraint.", "Do the mission (or schedule it tonight).", "Cheer the multiply."],
    },
  },
  {
    id: "twelve-spies",
    title: "Twelve Spies Intel",
    tagline: "Faith report or fear report. Same land.",
    description:
      "Numbers 13 energy: a situation, two reads. Which spy are you?",
    genres: ["Icebreakers", "Adventure"],
    players: "3–20",
    minutes: "12–30",
    energy: "medium",
    accent: "#22C55E",
    emoji: "🍇",
    howTo: {
      goal: "Name the fear without living in it.",
      setup: ["Two corners: faith / fear."],
      rules: ["Hear intel.", "Stand or speak your read.", "Joshua/Caleb energy is invited, not forced."],
    },
  },
  {
    id: "nehemiah-wall",
    title: "Nehemiah Wall",
    tagline: "Rebuild one brick in the room.",
    description:
      "Co-op prompts to rebuild trust, habits, and community—trowel in one hand.",
    genres: ["Family", "Adventure"],
    players: "3–20",
    minutes: "15–40",
    energy: "chill",
    accent: "#78716C",
    emoji: "🧱",
    howTo: {
      goal: "Leave with a brick actually laid.",
      setup: ["Pairs work well."],
      rules: ["Draw a rebuild prompt.", "Do it now or name the hour.", "Check the wall before you leave."],
    },
  },
  {
    id: "esther-table",
    title: "Esther’s Table",
    tagline: "Who sat where. Who risked when.",
    description:
      "Court intrigue trivia: Vashti, Mordecai, Haman, Hadassah, Purim timing.",
    genres: ["Trivia", "Strategy"],
    players: "1–16",
    minutes: "10–25",
    energy: "medium",
    accent: "#E11D48",
    emoji: "🍷",
    howTo: {
      goal: "Get the court details right.",
      setup: ["Category or Mixed."],
      rules: ["Four choices.", "Courage is the theme, not just costumes."],
    },
  },
  {
    id: "manna-budget",
    title: "Manna Budget",
    tagline: "Daily bread: generous or tight. Both named.",
    description:
      "Airtime, data, tithe, lunch, attention—today’s manna choices without shame.",
    genres: ["Icebreakers", "Strategy"],
    players: "2–16",
    minutes: "10–25",
    energy: "chill",
    accent: "#FDE68A",
    emoji: "☁️",
    howTo: {
      goal: "Pick generous or tight and say why for this week.",
      setup: ["No one has to share amounts."],
      rules: ["Read the situation.", "Both options are real.", "No financial interrogation."],
    },
  },
  {
    id: "sabbath-reset",
    title: "Sabbath Reset",
    tagline: "Stop. Delight. Phone down. Offline.",
    description:
      "Rest practices and stop-working challenges. Nothing to log. Permission to be unproductive.",
    genres: ["Family", "Worship"],
    players: "1–15",
    minutes: "10–40",
    energy: "chill",
    accent: "#67E8F9",
    emoji: "🌅",
    howTo: {
      goal: "Practice one rest, not just talk about it.",
      setup: ["Dim the room if you can."],
      rules: ["Draw a reset.", "Do it or schedule the hour.", "No productivity scoreboard."],
    },
  },
  {
    id: "mission-passport",
    title: "Mission Passport",
    tagline: "Ethiopia to campus. Stamp a story, pray 20s.",
    description:
      "African and global church deep cuts—martyrs, revivals, mixed missionary legacy—then a short ask.",
    genres: ["Adventure", "Trivia"],
    players: "2–16",
    minutes: "12–35",
    energy: "chill",
    accent: "#F97316",
    emoji: "🛂",
    howTo: {
      goal: "Learn a place, then pray or reflect 20 seconds.",
      setup: ["Pass the passport."],
      rules: ["Read place + story.", "Do the ask.", "No colonial glory tours."],
    },
  },
  {
    id: "psalm-mood",
    title: "Psalm Mood Match",
    tagline: "This week’s feeling → that Psalm.",
    description:
      "Exam panic, ghosting, injustice, kesha joy—match the life moment to a Psalm.",
    genres: ["Worship", "Icebreakers"],
    players: "1–16",
    minutes: "8–20",
    energy: "chill",
    accent: "#C4B5FD",
    emoji: "💜",
    howTo: {
      goal: "Find a Psalm that can carry the room’s real mood.",
      setup: ["Category or Mixed."],
      rules: ["Read the moment.", "Pick the Psalm.", "Optional: pray one line."],
    },
  },
  {
    id: "shepherd-voice",
    title: "Shepherd’s Voice",
    tagline: "Guess who is speaking the line.",
    description:
      "Deep-cut Bible speakers—not only Jesus. Sheep who know the voice, plus the surprising ones.",
    genres: ["Trivia", "Family"],
    players: "1–15",
    minutes: "8–20",
    energy: "medium",
    accent: "#86EFAC",
    emoji: "🐑",
    howTo: {
      goal: "Name the speaker.",
      setup: ["Shout-out mode slaps."],
      rules: ["Hear the line.", "Pick the person.", "Streaks pay."],
    },
  },
  {
    id: "tabernacle-tour",
    title: "Tabernacle Tour",
    tagline: "Furniture → meaning. Bronze to mercy seat.",
    description:
      "Clue-match tent and temple objects to what they did and pointed toward.",
    genres: ["Trivia", "Strategy"],
    players: "1–12",
    minutes: "10–25",
    energy: "chill",
    accent: "#FCD34D",
    emoji: "⛺",
    howTo: {
      goal: "Identify the object and its meaning.",
      setup: ["Walk the room like a courtyard if you want."],
      rules: ["Clues in.", "Title out.", "Retell why it matters."],
    },
  },
  {
    id: "jordan-crossing",
    title: "Jordan Crossing",
    tagline: "Priests step in. Then the party moves.",
    description:
      "Physical courage relays and ‘step in the water’ acts, with seated adaptations.",
    genres: ["Chaos", "Adventure"],
    players: "6–30",
    minutes: "12–30",
    energy: "high",
    accent: "#0EA5E9",
    emoji: "🌊",
    howTo: {
      goal: "Take the first wet step together.",
      setup: ["Clear space. Adapt mobility.", "No actual rivers required."],
      rules: ["Draw a crossing act.", "Do it or the seated version.", "Cheer the first stepper."],
    },
  },
  {
    id: "upper-room",
    title: "Upper Room",
    tagline: "Wait. Receive. Send. Hot seat.",
    description:
      "Circle commissions and short prayers—Pentecost energy without forcing tears.",
    genres: ["Icebreakers", "Worship"],
    players: "3–16",
    minutes: "15–45",
    energy: "chill",
    accent: "#F472B6",
    emoji: "🔥",
    howTo: {
      goal: "Everyone is seen once. Listen like it’s holy ground.",
      setup: ["Circle. Soft 60s timer."],
      rules: ["Draw a prompt.", "Share or pass once.", "Optional one-sentence prayer. No fixing."],
    },
  },
  {
    id: "jonah-forecast",
    title: "Jonah Forecast",
    tagline: "Tarshish or Nineveh. Weather looks spicy.",
    description:
      "Runaway-vs-obey dilemmas for the week you already bought the ticket west.",
    genres: ["Icebreakers", "Party"],
    players: "2–20",
    minutes: "10–25",
    energy: "medium",
    accent: "#38BDF8",
    emoji: "🐋",
    howTo: {
      goal: "Name the Tarshish you keep booking.",
      setup: ["A/B reveal."],
      rules: ["Pick a side.", "One sentence.", "Mercy is allowed to win."],
    },
  },
  {
    id: "holy-fool",
    title: "Holy Fool Skits",
    tagline: "Scene + prop + twist. Comedy without mocking God.",
    description:
      "Improv saint skits: a Bible/church scene, a random prop, a holy punchline.",
    genres: ["Chaos", "Party"],
    players: "4–20",
    minutes: "15–40",
    energy: "high",
    accent: "#F97316",
    emoji: "🤡",
    howTo: {
      goal: "Make the room laugh and still tell the truth.",
      setup: ["2–4 actors. Use real objects if you have them."],
      rules: [
        "Read scene, prop, twist.",
        "30–60s improvise.",
        "No mocking Jesus, Scripture, or someone’s pain.",
      ],
    },
  },
];

export function getGame(id: string) {
  return GAMES.find((g) => g.id === id);
}
