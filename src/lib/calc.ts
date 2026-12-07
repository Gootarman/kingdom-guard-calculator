import type { Lang } from '../types';

const SUFFIXES: Record<string, number> = {
  к: 1e3, k: 1e3,
  м: 1e6, m: 1e6,
  б: 1e9, b: 1e9,
  т: 1e12, t: 1e12,
};

/**
 * Parse a user-entered amount.
 *  - empty / whitespace -> 0 (not an error)
 *  - comma accepted as decimal separator
 *  - spaces (incl. non-breaking) stripped as thousand separators
 *  - suffix multipliers: к/k=thousand, м/m=million, б/b=billion, т/t=trillion
 *  - anything else (unknown letters, negatives, garbage) -> null (invalid)
 */
export function parseAmount(raw: string): number | null {
  const trimmed = (raw ?? '').trim().replace(/\s/g, '').toLowerCase();
  if (trimmed === '') return 0;
  const match = /^(\d+(?:[.,]\d+)?)([кмбтkmbt]?)$/.exec(trimmed);
  if (!match) return null;
  const n = Number(match[1].replace(',', '.'));
  if (!Number.isFinite(n)) return null;
  return n * (SUFFIXES[match[2]] ?? 1);
}

export interface RowResult {
  /** null = invalid input */
  value: number | null;
  /** quantity * coeff, 0 when input is invalid */
  points: number;
  invalid: boolean;
}

/** One calculator row: player-entered quantity against a DB coefficient. */
export function rowPoints(quantityRaw: string, coeff: number): RowResult {
  const value = parseAmount(quantityRaw);
  const invalid = value === null;
  return { value, points: invalid ? 0 : value * coeff, invalid };
}

export function totalPoints(rows: Array<{ quantity: string; coeff: number }>): number {
  return rows.reduce((sum, r) => sum + rowPoints(r.quantity, r.coeff).points, 0);
}

export function formatNumber(n: number, lang: Lang): string {
  const options: Intl.NumberFormatOptions =
    n !== 0 && Math.abs(n) < 0.01
      ? { maximumSignificantDigits: 6 } // tiny per-unit coefficients like 0.00021504
      : { maximumFractionDigits: 2 };
  return new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-US', options).format(n);
}
