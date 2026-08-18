import { TriviaQuestion, WordFlashEvent, WordFlashData } from '../types';

export interface WordPair {
  wordA: string;
  wordB: string;
  category?: string;
  hint?: string;
}

export const BIBLICAL_WORD_PAIRS: WordPair[] = [
  { wordA: 'Saul', wordB: 'Paul', hint: 'Saul became Paul on the road to Damascus' },
  { wordA: 'Elijah', wordB: 'Elisha', hint: 'Elijah was succeeded by Elisha who received a double portion' },
  { wordA: 'Judas', wordB: 'Judah', hint: 'Judas the disciple vs Judah the tribe and patriarch' },
  { wordA: 'Simeon', wordB: 'Simon', hint: 'Simeon of the Old Testament / Simon Peter' },
  { wordA: 'Sarah', wordB: 'Sarai', hint: 'Sarai was renamed Sarah by God' },
  { wordA: 'Abram', wordB: 'Amram', hint: 'Abram (Abraham) vs Amram (father of Moses)' },
  { wordA: 'Joab', wordB: 'Job', hint: 'Joab the military commander vs Job the patient sufferer' },
  { wordA: 'Cain', wordB: 'Cana', hint: 'Cain the firstborn son vs Cana where Jesus turned water into wine' },
  { wordA: 'Joel', wordB: 'Jael', hint: 'Joel the prophet vs Jael who defeated Sisera' },
  { wordA: 'Mary', wordB: 'Marah', hint: 'Mary the mother of Jesus vs Marah (bitter waters)' },
  { wordA: 'Manna', wordB: 'Anna', hint: 'Manna from heaven vs Anna the prophetess in the temple' },
  { wordA: 'Gog', wordB: 'Magog', hint: 'Gog and Magog in Ezekiel and Revelation' },
  { wordA: 'Jesus', wordB: 'Jairus', hint: 'Jesus the Messiah vs Jairus whose daughter Jesus healed' },
  { wordA: 'Salem', wordB: 'Salome', hint: 'Salem the ancient city of peace vs Salome' },
  { wordA: 'Ur', wordB: 'Hur', hint: 'Ur of the Chaldeans vs Hur who held up Moses’ hands' },
  { wordA: 'Sheba', wordB: 'Shem', hint: 'Queen of Sheba vs Shem son of Noah' },
  { wordA: 'Eden', wordB: 'Edom', hint: 'Garden of Eden vs Edom (descendants of Esau)' },
  { wordA: 'Gath', wordB: 'Gad', hint: 'Gath city of Goliath vs Gad son of Jacob' },
  { wordA: 'Micah', wordB: 'Michal', hint: 'Micah the prophet vs Michal daughter of Saul' },
  { wordA: 'Tyre', wordB: 'Tyrus', hint: 'Tyre the coastal city vs Tyrus (its alternate name)' },
  { wordA: 'Balaam', wordB: 'Balak', hint: 'Balaam the prophet vs Balak king of Moab' },
  { wordA: 'Miriam', wordB: 'Midian', hint: 'Miriam sister of Moses vs Midian the land and people' },
  { wordA: 'Herod', wordB: 'Herodias', hint: 'King Herod vs Herodias his brother’s wife' },
  { wordA: 'Nazareth', wordB: 'Nazarite', hint: 'Nazareth hometown of Jesus vs Nazarite vow of consecration' },
  { wordA: 'Enoch', wordB: 'Enos', hint: 'Enoch who walked with God vs Enos (Enosh) son of Seth' },
  { wordA: 'Hagar', wordB: 'Haggai', hint: 'Hagar mother of Ishmael vs Haggai the post-exilic prophet' },
  { wordA: 'Barabbas', wordB: 'Barnabas', hint: 'Barabbas the released prisoner vs Barnabas the son of encouragement' },
  { wordA: 'Cyrus', wordB: 'Cyrene', hint: 'Cyrus the Persian king vs Cyrene home of Simon who carried the cross' },
  { wordA: 'Joshua', wordB: 'Josiah', hint: 'Joshua successor to Moses vs Josiah the righteous reforming king' },
  { wordA: 'Ram', wordB: 'Ramah', hint: 'Ram the ancestor of David vs Ramah the hometown of Samuel' },
  { wordA: 'Samson', wordB: 'Samuel', hint: 'Samson the strong judge vs Samuel the prophet and priest' },
  { wordA: 'Zechariah', wordB: 'Zedekiah', hint: 'Zechariah the prophet/priest vs Zedekiah the last king of Judah' }
];

const NUMBER_WORDS: Record<number, string> = {
  0: 'zero',
  1: 'one',
  2: 'two',
  3: 'three',
  4: 'four',
  5: 'five',
  6: 'six',
  7: 'seven',
  8: 'eight',
  9: 'nine',
  10: 'ten',
  11: 'eleven',
  12: 'twelve',
  13: 'thirteen',
  14: 'fourteen',
  15: 'fifteen',
  16: 'sixteen',
  17: 'seventeen',
  18: 'eighteen',
  19: 'nineteen',
  20: 'twenty'
};

const FLASH_COLORS = [
  '#FF6B00', // Orange
  '#FBBF24', // Amber / Gold
  '#38BDF8', // Sky Blue
  '#34D399', // Emerald Green
  '#F43F5E', // Rose
  '#A855F7', // Purple
  '#FFFFFF', // Bright White
  '#E2E8F0', // Slate
];

/**
 * Generate a dynamic Word Count Question with 10-second flash animations.
 */
export function generateWordCountQuestion(pairIndex?: number): TriviaQuestion {
  const pIndex = pairIndex !== undefined && pairIndex >= 0 && pairIndex < BIBLICAL_WORD_PAIRS.length
    ? pairIndex
    : Math.floor(Math.random() * BIBLICAL_WORD_PAIRS.length);

  const pair = BIBLICAL_WORD_PAIRS[pIndex];
  
  // Decide which word is the target and which is the distractor
  const targetIsA = Math.random() > 0.5;
  const targetWord = targetIsA ? pair.wordA : pair.wordB;
  const distractorWord = targetIsA ? pair.wordB : pair.wordA;

  // Randomize counts: target count between 3 and 10, distractor between 3 and 10 (ensure distinct counts)
  const targetCount = Math.floor(Math.random() * 8) + 3; // 3 to 10
  let distractorCount = Math.floor(Math.random() * 8) + 3;
  while (distractorCount === targetCount) {
    distractorCount = Math.floor(Math.random() * 8) + 3;
  }

  const totalEvents = targetCount + distractorCount;
  const totalDurationSeconds = 10;
  const totalDurationMs = 10000;

  // Create event list
  const rawEvents: Array<{ word: string; isTarget: boolean }> = [];
  for (let i = 0; i < targetCount; i++) rawEvents.push({ word: targetWord, isTarget: true });
  for (let i = 0; i < distractorCount; i++) rawEvents.push({ word: distractorWord, isTarget: false });

  // Shuffle events order
  for (let i = rawEvents.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rawEvents[i], rawEvents[j]] = [rawEvents[j], rawEvents[i]];
  }

  // Assign time slots and positions
  const events: WordFlashEvent[] = [];
  const timeStep = 8600 / totalEvents;

  rawEvents.forEach((ev, idx) => {
    // Stagger timestamps across the 10 seconds
    const baseTime = 400 + idx * timeStep;
    const jitter = (Math.random() - 0.5) * (timeStep * 0.4);
    const startMs = Math.max(200, Math.min(8800, Math.floor(baseTime + jitter)));
    const durationMs = Math.floor(950 + Math.random() * 350); // 950ms - 1300ms

    // Random non-overlapping-ish positions on screen (percentages: 12% to 80% X, 15% to 75% Y)
    const x = Math.floor(12 + Math.random() * 70);
    const y = Math.floor(18 + Math.random() * 60);

    const color = FLASH_COLORS[Math.floor(Math.random() * FLASH_COLORS.length)];
    const size = Math.floor(32 + Math.random() * 24); // 32px to 56px equivalent

    events.push({
      id: `ev-${idx}-${Math.random().toString(36).substring(2, 6)}`,
      word: ev.word,
      x,
      y,
      startMs,
      durationMs,
      color,
      size
    });
  });

  // Sort events chronologically
  events.sort((a, b) => a.startMs - b.startMs);

  const wordNumber = NUMBER_WORDS[targetCount] || '';
  const acceptedAnswers = [
    targetCount.toString(),
    wordNumber,
    `${targetCount} times`,
    `${wordNumber} times`,
    `${targetCount}x`,
    `${targetWord.toLowerCase()} ${targetCount}`,
    `${targetWord.toLowerCase()} ${wordNumber}`
  ].filter(Boolean);

  const flashData: WordFlashData = {
    targetWord,
    distractorWord,
    targetCount,
    distractorCount,
    events,
    durationSeconds: totalDurationSeconds
  };

  return {
    id: `wc-${pIndex}-${Date.now().toString(36)}`,
    question: `How many times did the word '${targetWord}' appear?`,
    displayAnswer: `${targetCount} times`,
    acceptedAnswers,
    category: 'People of the Bible',
    difficulty: 'medium',
    verse: pair.hint,
    explanation: `"${targetWord}" appeared ${targetCount} times and "${distractorWord}" appeared ${distractorCount} times.`,
    mode: 'WORD_COUNT',
    wordFlashData: flashData
  };
}

export const WORD_COUNT_SAMPLE_QUESTIONS: TriviaQuestion[] = BIBLICAL_WORD_PAIRS.map((_, idx) =>
  generateWordCountQuestion(idx)
);
