import type { AppState, ScoringData } from '../types';

export const STORAGE_KEY = 'kg-calc-v2';
export const SCORING_CACHE_KEY = 'kg-scoring-cache-v1';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function defaultStorage(): StorageLike | null {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null; // private mode / blocked storage
  }
}

function isQuantitiesMap(v: unknown): boolean {
  if (!v || typeof v !== 'object') return false;
  return Object.values(v as Record<string, unknown>).every(
    (perEvent) =>
      !!perEvent &&
      typeof perEvent === 'object' &&
      Object.values(perEvent as Record<string, unknown>).every((q) => typeof q === 'string'),
  );
}

/** Minimal structural validation; anything unexpected -> null (caller falls back to defaults) */
export function parseState(raw: string): AppState | null {
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return null;
    if (data.lang !== 'ru' && data.lang !== 'en') return null;
    if (typeof data.activeEventId !== 'string') return null;
    if (!isQuantitiesMap(data.quantities)) return null;
    return data as AppState;
  } catch {
    return null;
  }
}

export function loadState(fallback: AppState, storage = defaultStorage()): AppState {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    return parseState(raw) ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveState(state: AppState, storage = defaultStorage()): void {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage full or unavailable — the app keeps working in memory
  }
}

/** Cache of the last successfully fetched scoring data, for offline use. */
export function loadScoringCache(storage = defaultStorage()): ScoringData | null {
  try {
    const raw = storage?.getItem(SCORING_CACHE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.rules) || !Array.isArray(data.eventRules)) return null;
    return data as ScoringData;
  } catch {
    return null;
  }
}

export function saveScoringCache(data: ScoringData, storage = defaultStorage()): void {
  try {
    storage?.setItem(SCORING_CACHE_KEY, JSON.stringify(data));
  } catch {
    // ignore — cache is best-effort
  }
}
