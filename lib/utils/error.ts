/**
 * Wraps a function so that it returns `undefined` instead of throwing.
 *
 * @param fn - The function to wrap.
 * @param catchFn - Optional. Called with the thrown error.
 * @returns A function with the same parameters that returns the result of `fn`, or `undefined` if it threw.
 *
 * @example
 * ```ts
 * const parse = tryCatchOrUndefined(JSON.parse);
 * parse('{"a":1}'); // { a: 1 }
 * parse('oops'); // undefined
 * ```
 *
 * @category Errors
 */
export const tryCatchOrUndefined =
  <Func extends (...args: any) => any>(
    fn: Func,
    catchFn?: (e: unknown) => void,
  ) =>
  (...params: Parameters<Func>): ReturnType<Func> | undefined => {
    try {
      return fn(...params);
    } catch (e) {
      catchFn?.(e);
    }

    return undefined;
  };

/**
 * Wraps an async function so that it resolves to `undefined` instead of rejecting.
 *
 * @param fn - The async function to wrap.
 * @param catchFn - Optional. Called with the thrown error.
 * @returns A function with the same parameters that resolves to the result of `fn`, or `undefined` if it threw or rejected.
 *
 * @example
 * ```ts
 * const load = tryCatchOrUndefinedAsync(async (id: number) => {
 *   if (id < 0) throw new Error('bad id');
 *   return id;
 * });
 * await load(1); // 1
 * await load(-1); // undefined
 * ```
 *
 * @category Errors
 */
export const tryCatchOrUndefinedAsync =
  <Func extends (...args: any) => any>(
    fn: Func,
    catchFn?: (e: unknown) => void,
  ) =>
  async (
    ...params: Parameters<Func>
  ): Promise<Awaited<ReturnType<Func>> | undefined> => {
    try {
      return await fn(...params);
    } catch (e) {
      catchFn?.(e);
    }

    return undefined;
  };

/**
 * Checks if a value is an {@link Error}.
 *
 * @param value - The value to check.
 * @returns `true` if the value is an instance of `Error`, `false` otherwise.
 *
 * @example
 * ```ts
 * isError(new TypeError('x')); // true
 * isError({ message: 'x' }); // false
 * ```
 *
 * @category Errors
 */
export const isError = (value: unknown): value is Error =>
  value instanceof Error;
