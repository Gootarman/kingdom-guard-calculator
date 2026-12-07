import { describe, expect, it } from 'vitest';
import {
  SCORING_CACHE_KEY,
  STORAGE_KEY,
  loadScoringCache,
  loadState,
  parseState,
  saveScoringCache,
  saveState,
} from './storage';
import type { AppState } from '../types';

function memStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, v),
    removeItem: (k: string) => void map.delete(k),
  };
}

const fallback: AppState = { lang: 'ru', activeEventId: 'alliance-duel', quantities: {} };

describe('parseState', () => {
  it('accepts a valid state', () => {
    const ok = { lang: 'en', activeEventId: 'x', quantities: { x: { r1: '5' } } };
    expect(parseState(JSON.stringify(ok))).toEqual(ok);
  });

  it('rejects garbage, wrong shapes and broken JSON', () => {
    expect(parseState('not json')).toBeNull();
    expect(parseState('null')).toBeNull();
    expect(parseState('{"lang":"de","activeEventId":"x","quantities":{}}')).toBeNull();
    expect(parseState('{"lang":"ru","activeEventId":"x"}')).toBeNull();
    expect(parseState('{"lang":"ru","activeEventId":"x","quantities":{"a":{"b":5}}}')).toBeNull();
  });
});

describe('loadState / saveState', () => {
  it('round-trips through storage', () => {
    const s = memStorage();
    const state: AppState = { ...fallback, lang: 'en', quantities: { a: { r1: '5' } } };
    saveState(state, s);
    expect(loadState(fallback, s)).toEqual(state);
  });

  it('falls back on empty or corrupt storage', () => {
    expect(loadState(fallback, memStorage())).toEqual(fallback);
    const s = memStorage();
    s.setItem(STORAGE_KEY, '{broken');
    expect(loadState(fallback, s)).toEqual(fallback);
  });

  it('survives a throwing storage', () => {
    const boom = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
      removeItem: () => undefined,
    };
    expect(loadState(fallback, boom)).toEqual(fallback);
    expect(() => saveState(fallback, boom)).not.toThrow();
  });
});

describe('scoring cache', () => {
  it('round-trips scoring data', () => {
    const s = memStorage();
    const data = { rules: [{ id: '1' }], eventRules: [] };
    saveScoringCache(data as never, s);
    expect(loadScoringCache(s)).toEqual(data);
  });

  it('returns null for missing or malformed cache', () => {
    expect(loadScoringCache(memStorage())).toBeNull();
    const s = memStorage();
    s.setItem(SCORING_CACHE_KEY, '{"rules":"nope"}');
    expect(loadScoringCache(s)).toBeNull();
  });
});
