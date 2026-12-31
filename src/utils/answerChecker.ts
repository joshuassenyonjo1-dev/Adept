const NUMBER_WORD_MAP: [RegExp, string][] = [
  [/\bfive thousand\b/gi, '5000'],
  [/\bfour thousand\b/gi, '4000'],
  [/\bthree thousand\b/gi, '3000'],
  [/\btwo thousand\b/gi, '2000'],
  [/\bone thousand\b/gi, '1000'],
  [/\bthousand\b/gi, '1000'],
  [/\bfive hundred\b/gi, '500'],
  [/\bthree hundred\b/gi, '300'],
  [/\btwo hundred\b/gi, '200'],
  [/\bone hundred\b/gi, '100'],
  [/\bhundred\b/gi, '100'],
  [/\bseventy\b/gi, '70'],
  [/\bfifty\b/gi, '50'],
  [/\bforty\b/gi, '40'],
  [/\bthirty\b/gi, '30'],
  [/\btwenty\b/gi, '20'],
  [/\bnineteen\b/gi, '19'],
  [/\beighteen\b/gi, '18'],
  [/\bseventeen\b/gi, '17'],
  [/\bsixteen\b/gi, '16'],
  [/\bfifteen\b/gi, '15'],
  [/\bfourteen\b/gi, '14'],
  [/\bthirteen\b/gi, '13'],
  [/\btwelve\b/gi, '12'],
  [/\beleven\b/gi, '11'],
  [/\bten\b/gi, '10'],
  [/\bnine\b/gi, '9'],
  [/\beight\b/gi, '8'],
  [/\bseven\b/gi, '7'],
  [/\bsix\b/gi, '6'],
  [/\bfive\b/gi, '5'],
  [/\bfour\b/gi, '4'],
  [/\bthree\b/gi, '3'],
  [/\btwo\b/gi, '2'],
  [/\bone\b/gi, '1'],
  [/\bzero\b/gi, '0'],
  [/\b1st\b/gi, 'first'],
  [/\b2nd\b/gi, 'second'],
  [/\b3rd\b/gi, 'third'],
  [/\b4th\b/gi, 'fourth'],
  [/\b5th\b/gi, 'fifth'],
  [/\b6th\b/gi, 'sixth'],
  [/\b7th\b/gi, 'seventh'],
  [/\b8th\b/gi, 'eighth'],
  [/\b9th\b/gi, 'ninth'],
  [/\b10th\b/gi, 'tenth'],
];

/**
 * Clean, normalize, and canonicalize a string for answer checking:
 * 1. Lowercases and removes accents/diacritics
 * 2. Normalizes numbers (e.g. "5,000" -> "5000", "five thousand" -> "5000", "six" -> "6")
 * 3. Removes punctuation
 * 4. Strips extraneous leading/trailing articles (a, an, the, book of, mount, st)
 * 5. Normalizes whitespace
 */
export function normalizeAnswer(str: string): string {
  if (!str) return '';

  let normalized = str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove diacritics / accents
    .replace(/&/g, ' and ')           // replace & with and
    .replace(/(\d),(\d)/g, '$1$2');   // remove commas in numbers (e.g., 5,000 -> 5000)

  // Canonicalize spelled-out number words to digits for unified comparison
  for (const [pattern, replacement] of NUMBER_WORD_MAP) {
    normalized = normalized.replace(pattern, replacement);
  }

  return normalized
    .replace(/[^\w\s]/gi, '')        // remove punctuation
    .replace(/\b(the|a|an|book of|mount|st)\b/gi, '') // remove common filler prefixes/articles
    .replace(/\s+/g, ' ')            // normalize whitespace
    .trim();
}

/**
 * Checks if a player's answer matches any of the accepted answers for a question.
 * Enforces zero typo tolerance across all modes and strict answer completion so
 * single words (e.g., "son" for "the prodigal son", or "5000" for "feeding the 5000")
 * do NOT get falsely marked correct.
 */
export function checkAnswer(
  userInput: string,
  acceptedAnswers: string[],
  options?: { exact?: boolean; noSpaces?: boolean }
): boolean {
  if (!userInput || !acceptedAnswers || acceptedAnswers.length === 0) return false;

  if (options?.noSpaces && /\s/.test(userInput)) {
    return false;
  }

  if (options?.exact) {
    const candidate = options.noSpaces ? userInput.toLowerCase() : userInput.trim().toLowerCase();
    if (!candidate) return false;
    return acceptedAnswers.some((accepted) => accepted.trim().toLowerCase() === candidate);
  }

  const normInput = normalizeAnswer(userInput);
  if (!normInput) return false;

  for (const accepted of acceptedAnswers) {
    const normAccepted = normalizeAnswer(accepted);
    if (!normAccepted) continue;

    const acceptedWords = normAccepted.split(' ').filter(Boolean);

    // 1. Exact Match after canonical normalization (zero typo tolerance)
    if (normInput === normAccepted) {
      return true;
    }

    // 2. Full-Phrase Inclusion:
    // If the user typed a conversational wrapper (e.g. "story of the prodigal son" containing "prodigal son"),
    // allow match ONLY if the user's input contains the COMPLETE accepted phrase with exact spelling.
    if (acceptedWords.length >= 2 && normInput.includes(normAccepted)) {
      return true;
    }
  }

  return false;
}
