import { describe, expect, it } from 'vitest';
import { isAwaited, isPromise, retry } from './async-utils.ts';

describe('isPromise', () => {
  it('should return true if the value is a Promise', () => {
    const value = new Promise((resolve) => resolve('test'));
    expect(isPromise(value)).toBe(true);
  });

  it('should return false if the value is not a Promise', () => {
    const value = 'test';
    expect(isPromise(value)).toBe(false);
  });
});

describe('isAwaited', () => {
  it('should return true if the value is not a Promise', () => {
    const value = 'test';
    expect(isAwaited(value)).toBe(true);
  });

  it('should return false if the value is a Promise', () => {
    const value = new Promise((resolve) => resolve('test'));
    expect(isAwaited(value)).toBe(false);
  });
});

describe('isPromise with thenables', () => {
  it('treats objects with a then method as promises', () => {
    // oxlint-disable-next-line unicorn/no-thenable -- the thenable is the point
    const thenable = { then: () => undefined } as unknown as Promise<void>;
    expect(isPromise(thenable)).toBe(true);
  });
});

describe('retry', () => {
  it('returns the first successful result', async () => {
    let calls = 0;
    const result = await retry(3, () => {
      calls++;
      if (calls < 2) throw new Error('flaky');
      return 'ok';
    });
    expect(result).toBe('ok');
    expect(calls).toBe(2);
  });

  it('makes at least one attempt and keeps the last error as cause', async () => {
    let calls = 0;
    const cause = new Error('real cause');
    const error = await retry(0, () => {
      calls++;
      throw cause;
    }).catch((e: Error) => e);
    expect(calls).toBe(1);
    expect(error).toBeInstanceOf(Error);
    expect((error as { cause?: unknown }).cause).toBe(cause);
  });
});
