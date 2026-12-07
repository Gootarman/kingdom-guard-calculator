import { describe, expect, it } from 'vitest';
import { formatNumber, parseAmount, rowPoints, totalPoints } from './calc';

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
    expect(parseAmount('1 000')).toBe(1000);
  });

  it('rejects garbage and negatives', () => {
    expect(parseAmount('abc')).toBeNull();
    expect(parseAmount('-5')).toBeNull();
    expect(parseAmount('12.3.4')).toBeNull();
    expect(parseAmount('5%')).toBeNull();
  });
});

describe('rowPoints', () => {
  it('multiplies quantity by the DB coefficient', () => {
    expect(rowPoints('10', 2.5).points).toBe(25);
  });

  it('is zero when quantity is empty', () => {
    expect(rowPoints('', 3).points).toBe(0);
  });

  it('flags invalid input and yields zero points', () => {
    const r = rowPoints('abc', 2);
    expect(r.invalid).toBe(true);
    expect(r.points).toBe(0);
  });
});

describe('totalPoints', () => {
  it('sums valid rows and skips invalid ones', () => {
    expect(
      totalPoints([
        { quantity: '10', coeff: 2 },
        { quantity: 'oops', coeff: 5 },
        { quantity: '3', coeff: 4 },
      ]),
    ).toBe(32);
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
