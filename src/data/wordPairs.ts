import { TriviaQuestion, WordFlashEvent, WordFlashData } from '../types';

export interface WordPair {
  wordA: string;
  wordB: string;
  category?: string;
  hint?: string;
}

export const BIBLICAL_WORD_PAIRS: WordPair[] = [
  { wordA: 'Saul', wordB: 'Paul', hint: 'Saul became Paul on the road to Damascus' },
  { wordA: 'Judas', wordB: 'Judah', hint: 'Judas the disciple vs Judah the tribe and patriarch' },
  { wordA: 'Sarah', wordB: 'Sarai', hint: 'Sarai was renamed Sarah by God' },
  { wordA: 'Abram', wordB: 'Amram', hint: 'Abram (Abraham) vs Amram (father of Moses)' },
  { wordA: 'Joel', wordB: 'Jael', hint: 'Joel the prophet vs Jael who defeated Sisera' },
  { wordA: 'Simeon', wordB: 'Simon', hint: 'Simeon of the Old Testament vs Simon Peter' },
  { wordA: 'Joab', wordB: 'Job', hint: 'Joab the military commander vs Job the patient sufferer' },
  { wordA: 'Manna', wordB: 'Anna', hint: 'Manna from heaven vs Anna the prophetess in the temple' },
  { wordA: 'Ur', wordB: 'Hur', hint: 'Ur of the Chaldeans vs Hur who held up Moses’ hands' },
  { wordA: 'Barabbas', wordB: 'Barnabas', hint: 'Barabbas the released prisoner vs Barnabas the son of encouragement' },
  { wordA: 'Gibeon', wordB: 'Gideon', hint: 'Gibeon where the sun stood still vs Gideon the judge' },
  { wordA: 'Ahaz', wordB: 'Ahab', hint: 'King Ahaz of Judah vs King Ahab of Israel' },
  { wordA: 'Uzziah', wordB: 'Uzzah', hint: 'King Uzziah of Judah vs Uzzah who touched the ark' },
  { wordA: 'Michael', wordB: 'Michal', hint: 'Michael the archangel vs Michal daughter of Saul' },
  { wordA: 'Amos', wordB: 'Amon', hint: 'Amos the prophet vs Amon king of Judah' },
  { wordA: 'Ammon', wordB: 'Amon', hint: 'Ammon the nation vs Amon king of Judah' },
  { wordA: 'Enoch', wordB: 'Enosh', hint: 'Enoch who walked with God vs Enosh son of Seth' },
  { wordA: 'Haman', wordB: 'Haran', hint: 'Haman from the book of Esther vs Haran brother of Abram' },
  { wordA: 'Mark', wordB: 'Mary', hint: 'Mark the Gospel writer vs Mary mother of Jesus' },
  { wordA: 'Mara', wordB: 'Mary', hint: 'Mara (bitter) in Ruth vs Mary mother of Jesus' },
  { wordA: 'Nain', wordB: 'Cain', hint: 'Nain where Jesus raised the widow’s son vs Cain son of Adam' },
  { wordA: 'Abel', wordB: 'Babel', hint: 'Abel son of Adam vs the Tower of Babel' },
  { wordA: 'Eli', wordB: 'Elim', hint: 'Eli the priest vs Elim the oasis with twelve springs' },
  { wordA: 'Sheba', wordB: 'Shema', hint: 'Queen of Sheba vs the Shema in Deuteronomy 6' },
  { wordA: 'Gad', wordB: 'God', hint: 'Gad son of Jacob vs God the Creator' },
  { wordA: 'Ham', wordB: 'Ram', hint: 'Ham son of Noah vs Ram ancestor of David' },
  { wordA: 'Zion', wordB: 'Lion', hint: 'Mount Zion vs the Lion of the tribe of Judah' },
  { wordA: 'Lamb', wordB: 'Lamp', hint: 'Lamb of God vs a lamp unto my feet' },
  { wordA: 'Word', wordB: 'Lord', hint: 'In the beginning was the Word vs Lord of lords' },
  { wordA: 'Vine', wordB: 'Wine', hint: 'Jesus the true Vine vs water turned into wine at Cana' },
  { wordA: 'Grace', wordB: 'Grave', hint: 'Saved by grace vs the empty grave on resurrection morning' },
  { wordA: 'Psalm', wordB: 'Palm', hint: 'Book of Psalms vs palm branches on Palm Sunday' },
  { wordA: 'Ruth', wordB: 'Truth', hint: 'Ruth the Moabite vs Jesus the Way, the Truth, and the Life' },
  { wordA: 'Sower', wordB: 'Tower', hint: 'Parable of the Sower vs the Tower of Babel' }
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
 * Generate a dynamic Word Count Question with 10-second rapid flash animations.
 * Target count range: 0 to 17.
 * Constant fast frequency with no slow start or slow ending.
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

  // Uniform target count between 0 and 17 (inclusive)
  const targetCount = Math.floor(Math.random() * 18); // 0 to 17

  // Distractor count keeps constant fast visual motion across the 10 seconds
  const distractorCount = Math.floor(Math.random() * 9) + 12; // 12 to 20 distractors

  const totalEvents = targetCount + distractorCount;
  const totalDurationSeconds = 10;

  // Create event list
  const rawEvents: Array<{ word: string; isTarget: boolean }> = [];
  for (let i = 0; i < targetCount; i++) rawEvents.push({ word: targetWord, isTarget: true });
  for (let i = 0; i < distractorCount; i++) rawEvents.push({ word: distractorWord, isTarget: false });

  // Uniformly shuffle events order
  for (let i = rawEvents.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rawEvents[i], rawEvents[j]] = [rawEvents[j], rawEvents[i]];
  }

  // Constantly fast, evenly-spaced intervals with zero initial/ending delay
  const events: WordFlashEvent[] = [];
  const activeWindowMs = 9600;
  const timeStep = activeWindowMs / totalEvents;

  rawEvents.forEach((ev, idx) => {
    // Constant high frequency from 100ms up to 9700ms
    const baseTime = 100 + idx * timeStep;
    const jitter = (Math.random() - 0.5) * (timeStep * 0.35);
    const startMs = Math.max(50, Math.min(9600, Math.floor(baseTime + jitter)));
    const durationMs = Math.floor(450 + Math.random() * 220); // Fast snappy 450ms - 670ms flash

    // Random well-spaced positions across screen (15% to 85% X, 20% to 80% Y)
    const x = Math.floor(15 + Math.random() * 70);
    const y = Math.floor(20 + Math.random() * 60);

    const color = FLASH_COLORS[Math.floor(Math.random() * FLASH_COLORS.length)];
    const size = Math.floor(34 + Math.random() * 22);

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
  const acceptedAnswers: string[] = [];

  if (targetCount === 0) {
    acceptedAnswers.push(
      '0',
      'zero',
      'none',
      '0 times',
      'zero times',
      '0x',
      'no',
      'never',
      'nothing',
      `${targetWord.toLowerCase()} 0`,
      `${targetWord.toLowerCase()} zero`
    );
  } else {
    acceptedAnswers.push(
      targetCount.toString(),
      wordNumber,
      `${targetCount} times`,
      `${wordNumber} times`,
      `${targetCount}x`,
      `${wordNumber}x`,
      `${targetWord.toLowerCase()} ${targetCount}`,
      `${targetWord.toLowerCase()} ${wordNumber}`
    );
  }

  const flashData: WordFlashData = {
    targetWord,
    distractorWord,
    targetCount,
    distractorCount,
    events,
    durationSeconds: totalDurationSeconds
  };

  const displayAnswer = targetCount === 0 ? '0 times (None)' : `${targetCount} ${targetCount === 1 ? 'time' : 'times'}`;

  return {
    id: `wc-${pIndex}-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
    question: `How many times did the word '${targetWord}' appear?`,
    displayAnswer,
    acceptedAnswers: acceptedAnswers.filter(Boolean),
    category: 'People of the Bible',
    difficulty: 'medium',
    verse: pair.hint,
    explanation: targetCount === 0 
      ? `"${targetWord}" did not appear at all (0 times). "${distractorWord}" appeared ${distractorCount} times.`
      : `"${targetWord}" appeared ${targetCount} ${targetCount === 1 ? 'time' : 'times'} and "${distractorWord}" appeared ${distractorCount} times.`,
    mode: 'WORD_COUNT',
    wordFlashData: flashData
  };
}

export const WORD_COUNT_SAMPLE_QUESTIONS: TriviaQuestion[] = BIBLICAL_WORD_PAIRS.map((_, idx) =>
  generateWordCountQuestion(idx)
);
