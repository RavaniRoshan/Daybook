import type { ReadingPreferences, WriterProfile } from '../types/newsletter';
import { DEFAULT_CURATED_WRITERS } from './newsletterClassifier';

const STORAGE_KEYS = {
  writers: 'folio.writers.v1',
  readIds: 'folio.readIds.v1',
  savedIds: 'folio.savedIds.v1',
  archivedIds: 'folio.archivedIds.v1',
  preferences: 'folio.preferences.v1',
};

const DEFAULT_PREFS: ReadingPreferences = {
  fontSize: 'md',
  surface: 'paper',
  appDarkMode: false,
};

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadWriters(): WriterProfile[] {
  if (typeof localStorage === 'undefined') return DEFAULT_CURATED_WRITERS;
  const saved = safeParse<WriterProfile[] | null>(
    localStorage.getItem(STORAGE_KEYS.writers),
    null
  );
  if (!saved || !Array.isArray(saved) || saved.length === 0) {
    return DEFAULT_CURATED_WRITERS;
  }
  return saved;
}

export function saveWriters(writers: WriterProfile[]): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.writers, JSON.stringify(writers));
}

export function loadIdSet(key: 'readIds' | 'savedIds' | 'archivedIds'): Set<string> {
  if (typeof localStorage === 'undefined') return new Set();
  const arr = safeParse<string[]>(localStorage.getItem(STORAGE_KEYS[key]), []);
  return new Set(Array.isArray(arr) ? arr : []);
}

export function saveIdSet(key: 'readIds' | 'savedIds' | 'archivedIds', set: Set<string>): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(Array.from(set)));
}

export function loadPreferences(): ReadingPreferences {
  if (typeof localStorage === 'undefined') return DEFAULT_PREFS;
  const parsed = safeParse<Partial<ReadingPreferences>>(
    localStorage.getItem(STORAGE_KEYS.preferences),
    {}
  );
  return {
    fontSize: parsed.fontSize || DEFAULT_PREFS.fontSize,
    surface: parsed.surface || DEFAULT_PREFS.surface,
    appDarkMode: Boolean(parsed.appDarkMode),
  };
}

export function savePreferences(prefs: ReadingPreferences): void {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.preferences, JSON.stringify(prefs));
}
