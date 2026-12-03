import { describe, expect, it } from 'vitest';
import { isEven, isNegative, isOdd, isPositive } from './number-utils.ts';

describe('isPositive', () => {
  it('should return true for a positive number', () => {
    expect(isPositive(5)).toBe(true);
  });

  it('should return true for zero by default', () => {
    expect(isPositive(0)).toBe(true);
  });

  it('should return false for a negative number', () => {
    expect(isPositive(-5)).toBe(false);
  });

  it('should return false for zero when includingZero is false', () => {
    expect(isPositive(0, false)).toBe(false);
  });

  it('should return true for a positive decimal number', () => {
    expect(isPositive(3.14)).toBe(true);
  });
});

describe('isNegative', () => {
  it('should return true for a negative number', () => {
    expect(isNegative(-5)).toBe(true);
  });

  it('should return false for zero', () => {
    expect(isNegative(0)).toBe(false);
  });

  it('should return false for a positive number', () => {
    expect(isNegative(5)).toBe(false);
  });

  it('should return true for a negative decimal number', () => {
    expect(isNegative(-3.14)).toBe(true);
  });
});

describe('isEven / isOdd', () => {
  it('handles negatives and non-integers', () => {
    expect([isEven(4), isEven(-4), isOdd(3), isOdd(-3)]).toEqual([
      true,
      true,
      true,
      true,
    ]);
    expect([isEven(1.5), isOdd(1.5), isEven(NaN), isOdd(Infinity)]).toEqual([
      false,
      false,
      false,
      false,
    ]);
  });
});
