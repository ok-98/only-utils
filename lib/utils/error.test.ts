import { describe, expect, it, vi } from 'vitest';
import {
  isError,
  tryCatchOrUndefined,
  tryCatchOrUndefinedAsync,
} from './error.ts';

describe('tryCatchOrUndefined', () => {
  it('returns the result, or undefined and reports the error', () => {
    const onError = vi.fn();
    const parse = tryCatchOrUndefined(JSON.parse, onError);
    expect(parse('{"a":1}')).toEqual({ a: 1 });
    expect(parse('{')).toBeUndefined();
    expect(onError).toHaveBeenCalledOnce();
  });
});

describe('tryCatchOrUndefinedAsync', () => {
  it('returns a wrapper directly, not a promise of one', async () => {
    const onError = vi.fn();
    const wrapped = tryCatchOrUndefinedAsync(async (fail: boolean) => {
      if (fail) throw new Error('boom');
      return 1;
    }, onError);
    expect(typeof wrapped).toBe('function');
    await expect(wrapped(false)).resolves.toBe(1);
    await expect(wrapped(true)).resolves.toBeUndefined();
    expect(onError).toHaveBeenCalledOnce();
  });
});

describe('isError', () => {
  it('detects Error instances', () => {
    expect(isError(new TypeError('x'))).toBe(true);
    expect(isError({ message: 'x' })).toBe(false);
  });
});
