import { describe, expect, it } from 'vitest';
import { toDate } from './date-utils.ts';

describe('toDate', () => {
  it('parses valid input and rejects invalid input', () => {
    expect(toDate(0)?.toISOString()).toBe('1970-01-01T00:00:00.000Z');
    expect(toDate('2024-02-03T00:00:00Z')?.getUTCDate()).toBe(3);
    expect(toDate('not a date')).toBeUndefined();
  });
});
