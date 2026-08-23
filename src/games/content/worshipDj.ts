export type DjTrack = {
  title: string;
  artist: string;
  tempo: "slow" | "mid" | "fast";
  vibe: "praise" | "worship" | "hymn" | "urban" | "choir";
  theme: "cross" | "holiness" | "joy" | "healing" | "mission" | "thanksgiving";
  lang: "EN" | "SW" | "mix";
};

export type DjBrief = {
  title: string;
  rules: string[];
  needTempos?: Array<"slow" | "mid" | "fast">;
  needVibes?: Array<DjTrack["vibe"]>;
  needThemes?: Array<DjTrack["theme"]>;
  minSwahili?: number;
  openFast?: boolean;
  closeSlow?: boolean;
};

export const DJ_TRACKS: DjTrack[] = [
  { title: "Way Maker", artist: "Sinach", tempo: "mid", vibe: "worship", theme: "healing", lang: "EN" },
  { title: "Goodness of God", artist: "CeCe Winans", tempo: "mid", vibe: "worship", theme: "thanksgiving", lang: "EN" },
  { title: "What a Beautiful Name", artist: "Hillsong Worship", tempo: "slow", vibe: "worship", theme: "cross", lang: "EN" },
  { title: "Amazing Grace", artist: "Traditional", tempo: "slow", vibe: "hymn", theme: "cross", lang: "EN" },
  { title: "How Great Thou Art", artist: "Traditional", tempo: "mid", vibe: "hymn", theme: "thanksgiving", lang: "EN" },
  { title: "Oceans", artist: "Hillsong UNITED", tempo: "slow", vibe: "worship", theme: "mission", lang: "EN" },
  { title: "Reckless Love", artist: "Cory Asbury", tempo: "mid", vibe: "worship", theme: "cross", lang: "EN" },
  { title: "10,000 Reasons", artist: "Matt Redman", tempo: "mid", vibe: "worship", theme: "thanksgiving", lang: "EN" },
  { title: "In Christ Alone", artist: "Keith Getty", tempo: "mid", vibe: "hymn", theme: "cross", lang: "EN" },
  { title: "Holy Forever", artist: "Chris Tomlin", tempo: "slow", vibe: "worship", theme: "holiness", lang: "EN" },
  { title: "Jireh", artist: "Maverick City", tempo: "slow", vibe: "worship", theme: "healing", lang: "EN" },
  { title: "Gratitude", artist: "Brandon Lake", tempo: "slow", vibe: "worship", theme: "thanksgiving", lang: "EN" },
  { title: "Praise", artist: "Elevation Worship", tempo: "fast", vibe: "praise", theme: "joy", lang: "EN" },
  { title: "Same God", artist: "Elevation Worship", tempo: "mid", vibe: "worship", theme: "healing", lang: "EN" },
  { title: "No Longer Slaves", artist: "Bethel Music", tempo: "mid", vibe: "worship", theme: "healing", lang: "EN" },
  { title: "Break Every Chain", artist: "Tasha Cobbs", tempo: "slow", vibe: "choir", theme: "healing", lang: "EN" },
  { title: "Alpha and Omega", artist: "Israel Houghton", tempo: "slow", vibe: "choir", theme: "holiness", lang: "EN" },
  { title: "Available", artist: "Elevation Worship", tempo: "mid", vibe: "worship", theme: "mission", lang: "EN" },
  { title: "This Is Amazing Grace", artist: "Phil Wickham", tempo: "fast", vibe: "praise", theme: "cross", lang: "EN" },
  { title: "Raise a Hallelujah", artist: "Bethel Music", tempo: "mid", vibe: "praise", theme: "healing", lang: "EN" },
  { title: "Firm Foundation", artist: "Cody Carnes", tempo: "fast", vibe: "praise", theme: "joy", lang: "EN" },
  { title: "Battle Belongs", artist: "Phil Wickham", tempo: "mid", vibe: "praise", theme: "healing", lang: "EN" },
  { title: "Who You Say I Am", artist: "Hillsong Worship", tempo: "mid", vibe: "worship", theme: "holiness", lang: "EN" },
  { title: "Great Are You Lord", artist: "All Sons & Daughters", tempo: "slow", vibe: "worship", theme: "thanksgiving", lang: "EN" },
  { title: "Hakuna Mungu Kama Wewe", artist: "Kenyan classic", tempo: "fast", vibe: "praise", theme: "joy", lang: "SW" },
  { title: "Yesu Ni Bwana", artist: "East Africa anthem", tempo: "fast", vibe: "praise", theme: "holiness", lang: "SW" },
  { title: "Ninakuhitaji", artist: "Christina Shusho", tempo: "slow", vibe: "worship", theme: "healing", lang: "SW" },
  { title: "Wewe Ni Mungu", artist: "Size 8", tempo: "mid", vibe: "worship", theme: "holiness", lang: "SW" },
  { title: "Sifa Zote", artist: "Rose Muhando", tempo: "fast", vibe: "praise", theme: "thanksgiving", lang: "SW" },
  { title: "Asante Yesu", artist: "Eunice Njeri", tempo: "mid", vibe: "praise", theme: "thanksgiving", lang: "SW" },
  { title: "Mungu Mkuu", artist: "Reuben Kigame", tempo: "mid", vibe: "hymn", theme: "thanksgiving", lang: "SW" },
  { title: "Nitakusifu", artist: "Gloria Muliro", tempo: "fast", vibe: "praise", theme: "joy", lang: "SW" },
  { title: "Roho Mtakatifu Njoo", artist: "Choir staple", tempo: "slow", vibe: "choir", theme: "holiness", lang: "SW" },
  { title: "Yesu Wangu Ni Mwamba", artist: "Bahati", tempo: "mid", vibe: "urban", theme: "healing", lang: "SW" },
  { title: "Tunakuabudu", artist: "Kanjii Mbugua", tempo: "slow", vibe: "worship", theme: "holiness", lang: "SW" },
  { title: "Bwana U Bariki Afrika", artist: "Continental hymn", tempo: "mid", vibe: "hymn", theme: "mission", lang: "SW" },
  { title: "Nimeona Neema", artist: "Daddy Owen", tempo: "fast", vibe: "urban", theme: "thanksgiving", lang: "SW" },
  { title: "Pokea Sifa", artist: "Mercy Masika", tempo: "fast", vibe: "praise", theme: "joy", lang: "SW" },
  { title: "Mbele ya Wewe", artist: "Esther Wahome", tempo: "slow", vibe: "worship", theme: "cross", lang: "SW" },
  { title: "Yesu Nakupenda", artist: "Youth chorus", tempo: "mid", vibe: "choir", theme: "cross", lang: "SW" },
  { title: "Jina Lake Yesu", artist: "Kampala night set", tempo: "fast", vibe: "praise", theme: "healing", lang: "mix" },
  { title: "Wewe Ni Mwema / You Are Good", artist: "Bilingual band", tempo: "mid", vibe: "praise", theme: "thanksgiving", lang: "mix" },
  { title: "Njoo Roho / Spirit Fall", artist: "Campus fellowship", tempo: "slow", vibe: "worship", theme: "holiness", lang: "mix" },
  { title: "Sifa Remix", artist: "Nairobi youth band", tempo: "fast", vibe: "urban", theme: "joy", lang: "mix" },
  { title: "Cross Medley (Calvary / Msalaba)", artist: "Good Friday choir", tempo: "slow", vibe: "choir", theme: "cross", lang: "mix" },
  { title: "Go Tell It / Nendeni", artist: "Mission Sunday", tempo: "fast", vibe: "choir", theme: "mission", lang: "mix" },
  { title: "Healer of My Heart", artist: "Dar night vigil", tempo: "slow", vibe: "worship", theme: "healing", lang: "mix" },
  { title: "Joy Overflow", artist: "Kisumu praise team", tempo: "fast", vibe: "urban", theme: "joy", lang: "mix" },
  { title: "Holy Ground (Hapa ni Patakatifu)", artist: "Watchnight set", tempo: "slow", vibe: "hymn", theme: "holiness", lang: "mix" },
  { title: "Send Me / Nipeleke", artist: "Intern commissioning", tempo: "mid", vibe: "worship", theme: "mission", lang: "mix" },
  { title: "It Is Well", artist: "Horatio Spafford", tempo: "slow", vibe: "hymn", theme: "healing", lang: "EN" },
  { title: "Blessed Assurance", artist: "Fanny Crosby", tempo: "mid", vibe: "hymn", theme: "holiness", lang: "EN" },
  { title: "When I Survey", artist: "Isaac Watts", tempo: "slow", vibe: "hymn", theme: "cross", lang: "EN" },
  { title: "To God Be the Glory", artist: "Fanny Crosby", tempo: "fast", vibe: "hymn", theme: "thanksgiving", lang: "EN" },
  { title: "Nothing but the Blood", artist: "Robert Lowry", tempo: "mid", vibe: "hymn", theme: "cross", lang: "EN" },
  { title: "Gospel Medley (Kirk / Tye)", artist: "Urban choir", tempo: "fast", vibe: "urban", theme: "joy", lang: "EN" },
  { title: "Never Lost", artist: "Elevation Worship", tempo: "mid", vibe: "worship", theme: "healing", lang: "EN" },
  { title: "Build My Life", artist: "Pat Barrett", tempo: "slow", vibe: "worship", theme: "holiness", lang: "EN" },
  { title: "Ufalme Wako", artist: "Tanzanian mass choir", tempo: "mid", vibe: "choir", theme: "mission", lang: "SW" },
  { title: "Yesu ni Jibu", artist: "Street outreach band", tempo: "fast", vibe: "urban", theme: "mission", lang: "mix" },
];

export const DJ_BRIEFS: DjBrief[] = [
  {
    title: "Open hot, close secret",
    rules: [
      "Open the set with a fast track — doors still open, hands already up.",
      "Close slow — leave them in the secret place, not in a sprint.",
    ],
    openFast: true,
    closeSlow: true,
  },
  {
    title: "All three gears",
    rules: [
      "Hit every tempo: slow, mid, and fast somewhere in the set.",
    ],
    needTempos: ["slow", "mid", "fast"],
  },
  {
    title: "Swahili in the room",
    rules: [
      "At least 2 tracks in Swahili or mix — grandmother in row four must recognize a line.",
    ],
    minSwahili: 2,
  },
  {
    title: "Praise then presence",
    rules: [
      "Cover both a praise vibe and a worship vibe.",
    ],
    needVibes: ["praise", "worship"],
  },
  {
    title: "Cross Sunday",
    rules: [
      "At least one track themed on the cross.",
      "Close slow so the table, not the drums, has the last word.",
    ],
    needThemes: ["cross"],
    closeSlow: true,
  },
  {
    title: "Choir night",
    rules: [
      "Include a choir vibe.",
      "Include a hymn vibe — old wine, same Jesus.",
    ],
    needVibes: ["choir", "hymn"],
  },
  {
    title: "Urban Friday",
    rules: [
      "Need an urban vibe in the bag.",
      "Open fast — this is not a sigh-in.",
    ],
    needVibes: ["urban"],
    openFast: true,
  },
  {
    title: "Mission commissioning",
    rules: [
      "Hit the mission theme at least once.",
      "Include mid and fast — we are sending, not napping.",
    ],
    needThemes: ["mission"],
    needTempos: ["mid", "fast"],
  },
  {
    title: "Healing room",
    rules: [
      "Need a healing theme in the set.",
      "Need a slow tempo somewhere — ministry time needs air.",
    ],
    needThemes: ["healing"],
    needTempos: ["slow"],
  },
  {
    title: "Holiness watchnight",
    rules: [
      "Need a holiness theme.",
      "Close slow — lights down, hearts open.",
      "At least 1 Swahili or mix track.",
    ],
    needThemes: ["holiness"],
    closeSlow: true,
    minSwahili: 1,
  },
  {
    title: "Joy explosion",
    rules: [
      "Need a joy theme.",
      "Need a praise vibe.",
      "Open fast — do not ease into gladness.",
    ],
    needThemes: ["joy"],
    needVibes: ["praise"],
    openFast: true,
  },
  {
    title: "Thanksgiving potluck",
    rules: [
      "Need a thanksgiving theme.",
      "Need both mid and slow tempos.",
    ],
    needThemes: ["thanksgiving"],
    needTempos: ["mid", "slow"],
  },
  {
    title: "Bilingual youth service",
    rules: [
      "At least 3 Swahili or mix tracks.",
      "Cover praise and worship vibes.",
    ],
    minSwahili: 3,
    needVibes: ["praise", "worship"],
  },
  {
    title: "Full house Sunday",
    rules: [
      "Use all three tempos: slow, mid, and fast.",
      "Include a hymn vibe.",
      "At least 1 Swahili or mix track.",
      "Close slow.",
    ],
    needTempos: ["slow", "mid", "fast"],
    needVibes: ["hymn"],
    minSwahili: 1,
    closeSlow: true,
  },
];
