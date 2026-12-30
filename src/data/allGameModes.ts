import { TriviaQuestion, GameMode } from '../types';
import { BIBLICAL_QUESTION_BANK } from './biblicalQuestions';
import { EMOJI_QUESTIONS } from './emojiQuestions';
import { FILL_IN_THE_BLANKS_QUESTIONS } from './fillInTheBlanks';
import { TRUE_FALSE_QUESTIONS } from './trueFalseQuestions';
import { ORDER_SEQUENCES, buildOrderQuestion } from './orderQuestions';
import { AUTOCOMPLETE_QUESTIONS } from './autocompleteQuestions';
import { ODD_ONE_OUT_SEEDS, buildOddOneOutQuestion } from './oddOneOutQuestions';
import { UNSCRAMBLE_SEEDS, buildUnscrambleQuestion } from './unscrambleQuestions';
import { generateWordCountQuestion, BIBLICAL_WORD_PAIRS } from './wordPairs';

// Helper to shuffle array
function shuffle<T>(arr: T[]): T[] {
  const res = [...arr];
  for (let i = res.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [res[i], res[j]] = [res[j], res[i]];
  }
  return res;
}

export interface ModeInfo {
  id: GameMode;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  description: string;
  color: string;
  pillBg: string;
}

export const GAME_MODES: ModeInfo[] = [
  {
    id: 'TRIVIA',
    name: 'Bible Trivia',
    shortName: 'Trivia',
    icon: '',
    badge: 'Bible Trivia',
    description: 'Fast-paced Bible trivia questions across the Old and New Testaments.',
    color: '#FF6B00',
    pillBg: 'bg-orange-500/20 text-orange-400 border-orange-500/40'
  },
  {
    id: 'EMOJI_GUESS',
    name: 'Emoji Guess',
    shortName: 'Emoji Guess',
    icon: '',
    badge: 'Emoji Guess',
    description: 'Decipher famous Biblical characters and figures from emoji clues.',
    color: '#38BDF8',
    pillBg: 'bg-sky-500/20 text-sky-400 border-sky-500/40'
  },
  {
    id: 'FILL_IN_THE_BLANKS',
    name: 'Blanks',
    shortName: 'Blanks',
    icon: '',
    badge: 'Blanks',
    description: 'Complete famous scriptures and verses with the missing sacred words.',
    color: '#34D399',
    pillBg: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
  },
  {
    id: 'WORD_COUNT',
    name: 'Word Count',
    shortName: 'Word Count',
    icon: '',
    badge: 'Word Count',
    description: 'Watch the 10-second rapid flash of close Bible names and count the target word.',
    color: '#FBBF24',
    pillBg: 'bg-amber-500/20 text-amber-400 border-amber-500/40'
  },
  {
    id: 'TRUE_FALSE',
    name: 'True / False',
    shortName: 'True / False',
    icon: '',
    badge: 'True or False',
    description: 'Decide if each Biblical statement is True or False and type it with exact spelling.',
    color: '#F43F5E',
    pillBg: 'bg-rose-500/20 text-rose-400 border-rose-500/40'
  },
  {
    id: 'ORDER',
    name: 'Order',
    shortName: 'Order',
    icon: '',
    badge: 'Order',
    description: 'Put 3 jumbled Biblical facts into their true order using 3 digits with no spaces.',
    color: '#06B6D4',
    pillBg: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40'
  },
  {
    id: 'AUTOCOMPLETE',
    name: 'Autocomplete',
    shortName: 'Autocomplete',
    icon: '',
    badge: 'Autocomplete',
    description: 'Fill in the missing letters to spell the full Biblical word with exact spelling.',
    color: '#8B5CF6',
    pillBg: 'bg-violet-500/20 text-violet-400 border-violet-500/40'
  },
  {
    id: 'ODD_ONE_OUT',
    name: 'Odd One Out',
    shortName: 'Odd One Out',
    icon: '',
    badge: 'Odd One Out',
    description: 'Spot which of the four Biblical words does not belong and type it with exact spelling.',
    color: '#EC4899',
    pillBg: 'bg-pink-500/20 text-pink-400 border-pink-500/40'
  },
  {
    id: 'UNSCRAMBLE',
    name: 'Autocorrect',
    shortName: 'Autocorrect',
    icon: '',
    badge: 'Autocorrect',
    description: 'Rearrange the scrambled letters into the right Biblical word with exact spelling.',
    color: '#14B8A6',
    pillBg: 'bg-teal-500/20 text-teal-400 border-teal-500/40'
  },
  {
    id: 'MIXED',
    name: 'Mixed',
    shortName: 'Mixed',
    icon: '',
    badge: 'Mixed',
    description: 'Surprise rounds rotating across all Adept game modes.',
    color: '#A855F7',
    pillBg: 'bg-purple-500/20 text-purple-400 border-purple-500/40'
  }
];

export function getModeInfo(mode: GameMode = 'TRIVIA'): ModeInfo {
  return GAME_MODES.find(m => m.id === mode) || GAME_MODES[0];
}

/**
 * Pick the next question based on the selected game mode and parameters.
 * Strictly avoids repeating any question that has already appeared during this session.
 */
export function getQuestionForMode(
  mode: GameMode = 'TRIVIA',
  category: string = 'ALL',
  difficulty: string = 'easy',
  lastQuestionId?: string,
  usedQuestionIds: string[] = []
): { question: TriviaQuestion; nextIndex: number } {
  let effectiveMode = mode;

  if (mode === 'MIXED') {
    const modes: GameMode[] = [
      'TRIVIA',
      'EMOJI_GUESS',
      'FILL_IN_THE_BLANKS',
      'WORD_COUNT',
      'TRUE_FALSE',
      'ORDER',
      'AUTOCOMPLETE',
      'ODD_ONE_OUT',
      'UNSCRAMBLE',
    ];
    effectiveMode = modes[Math.floor(Math.random() * modes.length)];
  }

  const usedSet = new Set<string>(usedQuestionIds || []);
  if (lastQuestionId) {
    usedSet.add(lastQuestionId);
  }

  if (effectiveMode === 'EMOJI_GUESS') {
    // Exclude all questions already used in this session
    let pool = EMOJI_QUESTIONS.filter(q => !usedSet.has(q.id));
    if (pool.length === 0) {
      // If exhausted all emoji questions, fallback to any except the immediate last one
      pool = EMOJI_QUESTIONS.filter(q => q.id !== lastQuestionId);
      if (pool.length === 0) pool = EMOJI_QUESTIONS;
    }
    const selected = pool[Math.floor(Math.random() * pool.length)];
    return { question: { ...selected, mode: 'EMOJI_GUESS' }, nextIndex: 0 };
  }

  if (effectiveMode === 'FILL_IN_THE_BLANKS') {
    // Exclude all questions already used in this session
    let pool = FILL_IN_THE_BLANKS_QUESTIONS.filter(q => !usedSet.has(q.id));
    if (pool.length === 0) {
      // If exhausted, fallback to any except immediate last
      pool = FILL_IN_THE_BLANKS_QUESTIONS.filter(q => q.id !== lastQuestionId);
      if (pool.length === 0) pool = FILL_IN_THE_BLANKS_QUESTIONS;
    }
    const selected = pool[Math.floor(Math.random() * pool.length)];
    return { question: { ...selected, mode: 'FILL_IN_THE_BLANKS' }, nextIndex: 0 };
  }

  if (effectiveMode === 'WORD_COUNT') {
    const q = generateWordCountQuestion();
    return { question: q, nextIndex: 0 };
  }

  if (effectiveMode === 'TRUE_FALSE') {
    let pool = TRUE_FALSE_QUESTIONS.filter(q => !usedSet.has(q.id));
    if (pool.length === 0) {
      pool = TRUE_FALSE_QUESTIONS.filter(q => q.id !== lastQuestionId);
      if (pool.length === 0) pool = TRUE_FALSE_QUESTIONS;
    }
    const selected = pool[Math.floor(Math.random() * pool.length)];
    return { question: { ...selected, mode: 'TRUE_FALSE' }, nextIndex: 0 };
  }

  if (effectiveMode === 'ORDER') {
    let pool = ORDER_SEQUENCES.filter(q => !usedSet.has(q.id));
    if (pool.length === 0) {
      pool = ORDER_SEQUENCES.filter(q => q.id !== lastQuestionId);
      if (pool.length === 0) pool = ORDER_SEQUENCES;
    }
    const selected = pool[Math.floor(Math.random() * pool.length)];
    return { question: buildOrderQuestion(selected), nextIndex: 0 };
  }

  if (effectiveMode === 'AUTOCOMPLETE') {
    let pool = AUTOCOMPLETE_QUESTIONS.filter(q => !usedSet.has(q.id));
    if (pool.length === 0) {
      pool = AUTOCOMPLETE_QUESTIONS.filter(q => q.id !== lastQuestionId);
      if (pool.length === 0) pool = AUTOCOMPLETE_QUESTIONS;
    }
    const selected = pool[Math.floor(Math.random() * pool.length)];
    return { question: { ...selected, mode: 'AUTOCOMPLETE' }, nextIndex: 0 };
  }

  if (effectiveMode === 'ODD_ONE_OUT') {
    let pool = ODD_ONE_OUT_SEEDS.filter(q => !usedSet.has(q.id));
    if (pool.length === 0) {
      pool = ODD_ONE_OUT_SEEDS.filter(q => q.id !== lastQuestionId);
      if (pool.length === 0) pool = ODD_ONE_OUT_SEEDS;
    }
    const selected = pool[Math.floor(Math.random() * pool.length)];
    return { question: buildOddOneOutQuestion(selected), nextIndex: 0 };
  }

  if (effectiveMode === 'UNSCRAMBLE') {
    let pool = UNSCRAMBLE_SEEDS.filter(q => !usedSet.has(q.id));
    if (pool.length === 0) {
      pool = UNSCRAMBLE_SEEDS.filter(q => q.id !== lastQuestionId);
      if (pool.length === 0) pool = UNSCRAMBLE_SEEDS;
    }
    const selected = pool[Math.floor(Math.random() * pool.length)];
    return { question: buildUnscrambleQuestion(selected), nextIndex: 0 };
  }

  // Default: Classic Trivia
  let pool = [...BIBLICAL_QUESTION_BANK];
  if (category && category !== 'ALL') {
    pool = pool.filter(q => q.category === category);
  }
  if (difficulty && difficulty !== 'ALL') {
    pool = pool.filter(q => q.difficulty === difficulty);
  }
  if (pool.length === 0) pool = BIBLICAL_QUESTION_BANK;

  // Filter out any question already used in this session
  let unusedPool = pool.filter(q => !usedSet.has(q.id));
  if (unusedPool.length === 0) {
    // If all questions in this category/difficulty were used, reset to pool excluding immediate last
    unusedPool = pool.filter(q => q.id !== lastQuestionId);
    if (unusedPool.length === 0) unusedPool = pool;
  }

  const chosenIdx = Math.floor(Math.random() * unusedPool.length);
  const selectedQuestion = unusedPool[chosenIdx];

  return {
    question: { ...selectedQuestion, mode: 'TRIVIA' },
    nextIndex: chosenIdx
  };
}
