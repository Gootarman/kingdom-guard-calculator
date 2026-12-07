import { describe, expect, it } from 'vitest';
import { formatNumber, parseAmount, rowPoints, totalPoints } from './calc';
import type { Row } from '../types';

describe('parseAmount', () => {
  it('treats empty input as zero', () => {
    expect(parseAmount('')).toBe(0);
    expect(parseAmount('   ')).toBe(0);
  });

  it('parses integers and decimals, comma as decimal separator', () => {
    expect(parseAmount('123')).toBe(123);
    expect(parseAmount('12.5')).toBe(12.5);
    expect(parseAmount('12,5')).toBe(12.5);
  });

  it('strips spaces used as thousand separators', () => {
    expect(parseAmount('1 000 000')).toBe(1000000);
    expect(parseAmount('1 000')).toBe(1000);
  });

  it('rejects garbage and negatives', () => {
    expect(parseAmount('abc')).toBeNull();
    expect(parseAmount('-5')).toBeNull();
    expect(parseAmount('12.3.4')).toBeNull();
    expect(parseAmount('5%')).toBeNull();
  });
});

describe('rowPoints', () => {
  it('multiplies value by coefficient', () => {
    expect(rowPoints('10', '2.5').points).toBe(25);
  });

  it('is zero when either side is empty', () => {
    expect(rowPoints('10', '').points).toBe(0);
    expect(rowPoints('', '3').points).toBe(0);
  });

  it('flags invalid input and yields zero points', () => {
    const r = rowPoints('abc', '2');
    expect(r.invalid).toBe(true);
    expect(r.points).toBe(0);
  });
});

describe('totalPoints', () => {
  it('sums valid rows and skips invalid ones', () => {
    const rows: Row[] = [
      { id: 'a', label: null, labelCustom: 'a', value: '10', coeff: '2' },
      { id: 'b', label: null, labelCustom: 'b', value: 'oops', coeff: '5' },
      { id: 'c', label: null, labelCustom: 'c', value: '3', coeff: '4' },
    ];
    expect(totalPoints(rows)).toBe(32);
  });

  it('is zero for an empty event', () => {
    expect(totalPoints([])).toBe(0);
  });
});

describe('formatNumber', () => {
  it('groups thousands per locale', () => {
    expect(formatNumber(1234.5, 'en')).toBe('1,234.5');
    expect(formatNumber(1234.5, 'ru')).toContain('234');
  });
});
