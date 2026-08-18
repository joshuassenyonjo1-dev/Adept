import { TriviaQuestion } from '../types';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';
import { QUESTIONS_PART_3 } from './questionsPart3';
import { QUESTIONS_PART_4 } from './questionsPart4';
import { QUESTIONS_PART_5 } from './questionsPart5';
import { QUESTIONS_PART_6 } from './questionsPart6';

// Combine all questions from parts
const ALL_RAW_QUESTIONS: TriviaQuestion[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
  ...QUESTIONS_PART_4,
  ...QUESTIONS_PART_5,
  ...QUESTIONS_PART_6
];

// Deduplicate questions by lowercase question text and unique ID
function deduplicateQuestions(questions: TriviaQuestion[]): TriviaQuestion[] {
  const seenTexts = new Set<string>();
  const uniqueQuestions: TriviaQuestion[] = [];

  for (const q of questions) {
    const normalizedKey = q.question.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!seenTexts.has(normalizedKey)) {
      seenTexts.add(normalizedKey);
      uniqueQuestions.push(q);
    }
  }

  return uniqueQuestions;
}

// Fisher-Yates shuffle algorithm for robust randomisation
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Create deduplicated & randomised question database
export const BIBLICAL_QUESTION_BANK: TriviaQuestion[] = shuffleArray(
  deduplicateQuestions(ALL_RAW_QUESTIONS)
);

export function getFilteredQuestions(category: string, difficulty: string): TriviaQuestion[] {
  let questions = [...BIBLICAL_QUESTION_BANK];

  if (category && category !== 'ALL') {
    questions = questions.filter(q => q.category === category);
  }

  if (difficulty && difficulty !== 'ALL') {
    questions = questions.filter(q => q.difficulty === difficulty);
  }

  const pool = questions.length > 0 ? questions : BIBLICAL_QUESTION_BANK;
  return shuffleArray(pool);
}

export function getRandomQuestion(): TriviaQuestion {
  const randomIndex = Math.floor(Math.random() * BIBLICAL_QUESTION_BANK.length);
  return BIBLICAL_QUESTION_BANK[randomIndex];
}
