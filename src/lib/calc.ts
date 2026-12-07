import type { Lang } from '../types';

/**
 * Parse a user-entered amount.
 *  - empty / whitespace -> 0 (not an error)
 *  - comma accepted as decimal separator
 *  - spaces (incl. non-breaking) stripped as thousand separators
 *  - anything else (letters, negatives, garbage) -> null (invalid)
 */
export function parseAmount(raw: string): number | null {
  const trimmed = (raw ?? '').trim().replace(/\s/g, '');
  if (trimmed === '') return 0;
  const normalized = trimmed.replace(',', '.');
  if (!/^\d+(\.\d+)?$/.test(normalized)) return null;
  const n = Number(normalized);
  return Number.isFinite(n) ? n : null;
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
  return new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-US', {
    maximumFractionDigits: 2,
  }).format(n);
}
