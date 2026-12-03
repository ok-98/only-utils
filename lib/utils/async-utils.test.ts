import { describe, expect, it } from 'vitest';
import {
  isAwaited,
  isPromise,
  mapLimit,
  retry,
  sleep,
  withTimeout,
} from './async-utils.ts';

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

describe('retry with options', () => {
  it('waits between attempts using the delay function', async () => {
    const delays: number[] = [];
    let calls = 0;
    const result = await retry(
      {
        attempts: 3,
        delay: (attempt) => {
          delays.push(attempt);
          return 1;
        },
      },
      () => {
        calls++;
        if (calls < 3) throw new Error('flaky');
        return 'ok';
      },
    );
    expect(result).toBe('ok');
    expect(delays).toEqual([1, 2]);
  });

  it('rethrows the error as is when shouldRetry returns false', async () => {
    let calls = 0;
    const fatal = new Error('fatal');
    await expect(
      retry({ attempts: 5, shouldRetry: (e) => e !== fatal }, () => {
        calls++;
        throw fatal;
      }),
    ).rejects.toBe(fatal);
    expect(calls).toBe(1);
  });
});

describe('mapLimit', () => {
  it('keeps order and never exceeds the limit', async () => {
    let running = 0;
    let peak = 0;
    const result = await mapLimit([30, 10, 20, 5, 15], 2, async (ms, i) => {
      running++;
      peak = Math.max(peak, running);
      await sleep(ms);
      running--;
      return `${i}:${ms}`;
    });
    expect(result).toEqual(['0:30', '1:10', '2:20', '3:5', '4:15']);
    expect(peak).toBe(2);
  });

  it('stops starting new calls after a rejection', async () => {
    const started: number[] = [];
    await expect(
      mapLimit([1, 2, 3, 4], 1, async (n) => {
        started.push(n);
        if (n === 2) throw new Error('boom');
        return n;
      }),
    ).rejects.toThrow('boom');
    expect(started).toEqual([1, 2]);
  });

  it('handles empty input and rejects an invalid limit', async () => {
    await expect(mapLimit([], 3, async (n) => n)).resolves.toEqual([]);
    await expect(mapLimit([1], 0, async (n) => n)).rejects.toThrow(RangeError);
    await expect(mapLimit([1], NaN, async (n) => n)).rejects.toThrow(
      RangeError,
    );
    await expect(
      mapLimit([1, 2], Infinity, async (n) => n * 2),
    ).resolves.toEqual([2, 4]);
  });
});

describe('withTimeout', () => {
  it('resolves or rejects like the promise when it is fast enough', async () => {
    await expect(withTimeout(Promise.resolve(1), 50)).resolves.toBe(1);
    await expect(
      withTimeout(Promise.reject(new Error('own')), 50),
    ).rejects.toThrow('own');
  });

  it('rejects with a TimeoutError when the promise is too slow', async () => {
    const error = await withTimeout(sleep(50), 5).catch((e: Error) => e);
    expect(error).toBeInstanceOf(Error);
    expect((error as Error).name).toBe('TimeoutError');
  });
});
