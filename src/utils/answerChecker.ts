const DIGIT_TO_WORD: Record<string, string> = {
  '0': 'zero',
  '1': 'one',
  '2': 'two',
  '3': 'three',
  '4': 'four',
  '5': 'five',
  '6': 'six',
  '7': 'seven',
  '8': 'eight',
  '9': 'nine',
  '10': 'ten',
  '11': 'eleven',
  '12': 'twelve',
  '13': 'thirteen',
  '14': 'fourteen',
  '15': 'fifteen',
  '16': 'sixteen',
  '17': 'seventeen',
  '18': 'eighteen',
  '19': 'nineteen',
  '20': 'twenty',
  '30': 'thirty',
  '40': 'forty',
  '50': 'fifty',
  '70': 'seventy',
  '100': 'hundred',
  '300': 'three hundred',
  '1000': 'thousand',
};

const WORD_TO_DIGIT: Record<string, string> = Object.entries(DIGIT_TO_WORD).reduce(
  (acc, [d, w]) => {
    acc[w] = d;
    return acc;
  },
  {} as Record<string, string>
);

/**
 * Clean and normalize a string for answer checking:
 * Lowercases, trims, removes punctuation, accents, and common filler words (a, an, the, king, saint, prophet).
 */
export function normalizeAnswer(str: string): string {
  if (!str) return '';
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove diacritics / accents
    .replace(/&/g, ' and ')           // replace & with and
    .replace(/[^\w\s]/gi, '')        // remove punctuation
    .replace(/\b(the|a|an|king|saint|prophet|apostle|book of|mount|st)\b/gi, '') // remove common prefixes/articles
    .replace(/\s+/g, ' ')            // normalize whitespace
    .trim();
}

/**
 * Calculates Levenshtein Distance between two strings for typo tolerance.
 */
function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = [];

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }

  return matrix[b.length][a.length];
}

/**
 * Checks if a player's answer matches any of the accepted answers for a question.
 */
export function checkAnswer(userInput: string, acceptedAnswers: string[]): boolean {
  const normInput = normalizeAnswer(userInput);
  if (!normInput) return false;

  // Check digit conversion
  const inputAsWord = DIGIT_TO_WORD[normInput] || '';
  const inputAsDigit = WORD_TO_DIGIT[normInput] || '';

  for (const accepted of acceptedAnswers) {
    const normAccepted = normalizeAnswer(accepted);
    
    // Direct match
    if (normInput === normAccepted) {
      return true;
    }

    // Direct number equivalence (e.g. "6" vs "six", "7 times" vs "7")
    if (inputAsWord && inputAsWord === normAccepted) return true;
    if (inputAsDigit && inputAsDigit === normAccepted) return true;

    // Substring match if string is long enough (e.g. "Jesus Christ" vs "Jesus", "6 times" vs "6")
    if (normAccepted.length >= 3 && normInput.length >= 3) {
      if (
        normInput === normAccepted ||
        normAccepted.split(' ').includes(normInput) ||
        normInput.split(' ').includes(normAccepted)
      ) {
        return true;
      }
    }

    // Levenshtein distance for typos (allow 1 edit for 4-7 chars, 2 edits for 8+ chars)
    if (normAccepted.length >= 4) {
      const distance = levenshteinDistance(normInput, normAccepted);
      const allowedMaxDistance = normAccepted.length >= 8 ? 2 : 1;
      if (distance <= allowedMaxDistance) {
        return true;
      }
    }
  }

  return false;
}
