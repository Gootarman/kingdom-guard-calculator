import type { AppState } from '../types';

export const STORAGE_KEY = 'kg-calc-v1';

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

/** Minimal structural validation; anything unexpected -> null (caller falls back to defaults) */
export function parseState(raw: string): AppState | null {
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return null;
    if (data.lang !== 'ru' && data.lang !== 'en') return null;
    if (typeof data.activeEventId !== 'string') return null;
    if (!data.events || typeof data.events !== 'object') return null;
    for (const ev of Object.values(data.events) as Array<{ rows?: unknown }>) {
      if (!Array.isArray(ev?.rows)) return null;
    }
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
