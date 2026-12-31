const COOKIE_PREFIX = 'adept_seen_q_';
const CONSENT_COOKIE_NAME = 'adept_cookie_consent';
const CONSENT_STORAGE_KEY = 'adept_cookie_consent';
const MAX_COOKIE_CHUNK_BYTES = 3200;
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365; // 1 year
const FALLBACK_STORAGE_KEY = 'adept_seen_questions_fallback';
const SAFE_ID_REGEX = /^[a-zA-Z0-9_-]{1,40}$/;

export type CookieConsentStatus = 'accepted' | 'declined' | 'unset';

/**
 * Normalizes a question ID into its compact persistent key.
 * For dynamic Word Count questions (e.g. "wc-12-m5k3-ab12"), extracts "wc-12"
 * so the same word pair does not reappear across sessions.
 */
export function canonicalizeQuestionId(id: string): string {
  if (!id || typeof id !== 'string') return '';
  const trimmed = id.trim();
  const wcMatch = /^wc-(\d+)(?:-|$)/.exec(trimmed);
  if (wcMatch) {
    return `wc-${wcMatch[1]}`;
  }
  return SAFE_ID_REGEX.test(trimmed) ? trimmed : '';
}

export function sanitizeQuestionIds(ids: unknown): string[] {
  if (!Array.isArray(ids)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of ids) {
    if (typeof raw !== 'string') continue;
    const canonical = canonicalizeQuestionId(raw);
    if (canonical && !seen.has(canonical)) {
      seen.add(canonical);
      result.push(canonical);
    }
  }
  return result;
}

function getCookieAttributes(): string {
  if (typeof window === 'undefined') return 'path=/; SameSite=Lax';
  const isHttps = window.location.protocol === 'https:';
  let isInIframe = false;
  try {
    isInIframe = window.self !== window.top;
  } catch {
    isInIframe = true;
  }
  if (isHttps && isInIframe) {
    return 'path=/; SameSite=None; Secure';
  }
  if (isHttps) {
    return 'path=/; SameSite=Lax; Secure';
  }
  return 'path=/; SameSite=Lax';
}

function readSingleCookie(targetName: string): string | null {
  if (typeof document === 'undefined' || !document.cookie) return null;
  for (const part of document.cookie.split(';')) {
    const eqIndex = part.indexOf('=');
    if (eqIndex === -1) continue;
    const name = part.slice(0, eqIndex).trim();
    if (name === targetName) {
      const rawValue = part.slice(eqIndex + 1).trim();
      try {
        return decodeURIComponent(rawValue);
      } catch {
        return rawValue;
      }
    }
  }
  return null;
}

export function getCookieConsent(): CookieConsentStatus {
  const cookieVal = readSingleCookie(CONSENT_COOKIE_NAME);
  if (cookieVal === 'accepted') return 'accepted';

  if (typeof window !== 'undefined') {
    try {
      const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (stored === 'accepted' || stored === 'declined') {
        return stored;
      }
    } catch {}
  }

  return 'unset';
}

function getExistingCookieChunkIndices(): number[] {
  if (typeof document === 'undefined' || !document.cookie) return [];
  const indices: number[] = [];
  for (const part of document.cookie.split(';')) {
    const eqIndex = part.indexOf('=');
    if (eqIndex === -1) continue;
    const name = part.slice(0, eqIndex).trim();
    if (!name.startsWith(COOKIE_PREFIX)) continue;
    const idx = Number(name.slice(COOKIE_PREFIX.length));
    if (Number.isInteger(idx) && idx >= 0) {
      indices.push(idx);
    }
  }
  return indices;
}

export function clearSeenQuestionCookies(): void {
  if (typeof document !== 'undefined') {
    const attrs = getCookieAttributes();
    for (const idx of getExistingCookieChunkIndices()) {
      document.cookie = `${COOKIE_PREFIX}${idx}=; max-age=0; ${attrs}`;
    }
  }
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(FALLBACK_STORAGE_KEY);
    } catch {}
  }
}

export function setCookieConsent(status: 'accepted' | 'declined'): void {
  const attrs = getCookieAttributes();
  if (status === 'accepted') {
    if (typeof document !== 'undefined') {
      document.cookie = `${CONSENT_COOKIE_NAME}=accepted; max-age=${COOKIE_MAX_AGE_SECONDS}; ${attrs}`;
    }
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(CONSENT_STORAGE_KEY, 'accepted');
      } catch {}
    }
  } else {
    clearSeenQuestionCookies();
    if (typeof document !== 'undefined') {
      document.cookie = `${CONSENT_COOKIE_NAME}=; max-age=0; ${attrs}`;
    }
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(CONSENT_STORAGE_KEY, 'declined');
      } catch {}
    }
  }
}

function readCookieChunks(): string[] {
  if (typeof document === 'undefined' || !document.cookie) return [];

  const chunks: Array<{ index: number; value: string }> = [];
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const eqIndex = part.indexOf('=');
    if (eqIndex === -1) continue;
    const name = part.slice(0, eqIndex).trim();
    if (!name.startsWith(COOKIE_PREFIX)) continue;
    const idxStr = name.slice(COOKIE_PREFIX.length);
    const idx = Number(idxStr);
    if (!Number.isInteger(idx) || idx < 0) continue;
    const rawValue = part.slice(eqIndex + 1).trim();
    try {
      chunks.push({ index: idx, value: decodeURIComponent(rawValue) });
    } catch {
      chunks.push({ index: idx, value: rawValue });
    }
  }

  chunks.sort((a, b) => a.index - b.index);
  const ids: string[] = [];
  for (const chunk of chunks) {
    if (!chunk.value) continue;
    ids.push(...chunk.value.split(','));
  }
  return sanitizeQuestionIds(ids);
}

/**
 * Reads all previously shown question IDs from browser cookies (only when consent is accepted).
 */
export function getSeenQuestionIds(): string[] {
  if (getCookieConsent() !== 'accepted') return [];

  const fromCookies = readCookieChunks();
  if (fromCookies.length > 0) {
    return fromCookies;
  }

  // Fallback only if browser blocks cookies in a third-party iframe context
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(FALLBACK_STORAGE_KEY);
      if (raw) {
        return sanitizeQuestionIds(raw.split(','));
      }
    } catch {}
  }

  return [];
}

/**
 * Persists the complete list of seen question IDs into chunked browser cookies
 * so previously shown questions do not reappear across reloads or future sessions.
 */
export function setSeenQuestionIds(ids: string[]): void {
  if (typeof document === 'undefined') return;
  if (getCookieConsent() !== 'accepted') return;

  const clean = sanitizeQuestionIds(ids);
  const attrs = getCookieAttributes();

  // Split into safe <4KB chunks
  const chunks: string[] = [];
  let current = '';
  for (const id of clean) {
    const candidate = current ? `${current},${id}` : id;
    if (encodeURIComponent(candidate).length > MAX_COOKIE_CHUNK_BYTES && current) {
      chunks.push(current);
      current = id;
    } else {
      current = candidate;
    }
  }
  if (current) {
    chunks.push(current);
  }

  const existingIndices = getExistingCookieChunkIndices();
  chunks.forEach((chunkValue, idx) => {
    document.cookie = `${COOKIE_PREFIX}${idx}=${encodeURIComponent(chunkValue)}; max-age=${COOKIE_MAX_AGE_SECONDS}; ${attrs}`;
  });

  // Clear any old trailing chunk cookies no longer needed
  for (const oldIdx of existingIndices) {
    if (oldIdx >= chunks.length) {
      document.cookie = `${COOKIE_PREFIX}${oldIdx}=; max-age=0; ${attrs}`;
    }
  }

  // Verify whether cookies persisted; if blocked by strict iframe policy, keep local fallback in sync
  if (typeof window !== 'undefined') {
    try {
      const persistedInCookie = readCookieChunks();
      if (clean.length > 0 && persistedInCookie.length === 0) {
        window.localStorage.setItem(FALLBACK_STORAGE_KEY, clean.join(','));
      } else {
        window.localStorage.removeItem(FALLBACK_STORAGE_KEY);
      }
    } catch {}
  }
}

/**
 * Appends one or more newly shown question IDs to the browser cookie store.
 */
export function addSeenQuestionIds(newIds: string[]): string[] {
  if (getCookieConsent() !== 'accepted') return [];
  const merged = sanitizeQuestionIds([...getSeenQuestionIds(), ...newIds]);
  setSeenQuestionIds(merged);
  return merged;
}
