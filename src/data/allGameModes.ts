import { TriviaQuestion, GameMode } from '../types';
import { BIBLICAL_QUESTION_BANK } from './biblicalQuestions';
import { EMOJI_QUESTIONS } from './emojiQuestions';
import { FILL_IN_THE_BLANKS_QUESTIONS } from './fillInTheBlanks';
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
    name: 'Fill in the Blanks',
    shortName: 'Blanks',
    icon: '',
    badge: 'Fill in the Blanks',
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
    id: 'MIXED',
    name: 'Mixed',
    shortName: 'Mixed',
    icon: '',
    badge: 'Mixed',
    description: 'Surprise rounds rotating between Trivia, Emoji Guess, Blanks, and Word Count.',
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
    const modes: GameMode[] = ['TRIVIA', 'EMOJI_GUESS', 'FILL_IN_THE_BLANKS', 'WORD_COUNT'];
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
