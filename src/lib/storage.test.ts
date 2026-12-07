import { describe, expect, it } from 'vitest';
import { STORAGE_KEY, loadState, parseState, saveState } from './storage';
import type { AppState } from '../types';

function memStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, v),
    removeItem: (k: string) => void map.delete(k),
  };
}

const fallback: AppState = { lang: 'ru', activeEventId: 'alliance-duel', events: {} };

describe('parseState', () => {
  it('accepts a valid state', () => {
    const ok = { lang: 'en', activeEventId: 'x', events: { x: { rows: [] } } };
    expect(parseState(JSON.stringify(ok))).toEqual(ok);
  });

  it('rejects garbage, wrong shapes and broken JSON', () => {
    expect(parseState('not json')).toBeNull();
    expect(parseState('null')).toBeNull();
    expect(parseState('{"lang":"de","activeEventId":"x","events":{}}')).toBeNull();
    expect(parseState('{"lang":"ru","activeEventId":"x"}')).toBeNull();
  });
});

describe('loadState / saveState', () => {
  it('round-trips through storage', () => {
    const s = memStorage();
    const state: AppState = {
      ...fallback,
      lang: 'en',
      events: { a: { rows: [{ id: '1', label: null, labelCustom: 'x', value: '5', coeff: '2' }] } },
    };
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
