import type { Lang, Row } from '../types';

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
  coeff: number | null;
  /** 0 when either side is invalid or empty */
  points: number;
  invalid: boolean;
}

export function rowPoints(valueRaw: string, coeffRaw: string): RowResult {
  const value = parseAmount(valueRaw);
  const coeff = parseAmount(coeffRaw);
  const invalid = value === null || coeff === null;
  const points = invalid ? 0 : (value as number) * (coeff as number);
  return { value, coeff, points, invalid };
}

export function totalPoints(rows: Row[]): number {
  return rows.reduce((sum, r) => sum + rowPoints(r.value, r.coeff).points, 0);
}

export function formatNumber(n: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-US', {
    maximumFractionDigits: 2,
  }).format(n);
}
