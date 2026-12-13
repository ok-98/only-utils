import { AnyFunction, AsyncFunctionOrNot, PromiseOrAwaited } from 'only-types';

/**
 * Checks if a value is a Promise or another thenable (an object with a `then` method).
 * @param value The value to check.
 * @returns True if the value is a Promise or thenable, false otherwise.
 *
 * @example
 * ```ts
 * isPromise(Promise.resolve(1)); // true
 * isPromise(1); // false
 * ```
 *
 * @category Async
 */
export const isPromise = <T>(value: PromiseOrAwaited<T>): value is Promise<T> =>
  value instanceof Promise ||
  (((typeof value === 'object' && value !== null) ||
    typeof value === 'function') &&
    typeof (value as { then?: unknown }).then === 'function');

/**
 * Checks if a value is already resolved from a Promise.
 * @param value - The value to check.
 * @returns `true` if the value is not a Promise or thenable, `false` otherwise.
 *
 * @example
 * ```ts
 * isAwaited(1); // true
 * isAwaited(Promise.resolve(1)); // false
 * ```
 *
 * @category Async
 */
export const isAwaited = <T>(value: PromiseOrAwaited<T>): value is T => {
  return !isPromise(value);
};

/**
 * Pauses the execution for a specified amount of time.
 * @param ms - The number of milliseconds to sleep.
 * @returns A Promise that resolves after the specified time has elapsed.
 *
 * @example
 * ```ts
 * await sleep(10); // continues 10 ms later
 * ```
 *
 * @category Async
 */
export const sleep = async (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Executes a function after a specified delay.
 *
 * @param ms - The delay in milliseconds.
 * @param fn - The function to be executed.
 * @param funcProps - The parameters to be passed to the function.
 * @returns A promise that resolves with the result of the function execution.
 *
 * @example
 * ```ts
 * await delayedFunction(10, (a: number, b: number) => a + b, 1, 2); // 3
 * ```
 *
 * @category Async
 */
export const delayedFunction = async <R = void>(
  ms: number,
  fn: AsyncFunctionOrNot<AnyFunction<R>>,
  ...funcProps: Parameters<AnyFunction<R>>
): Promise<R> => {
  await sleep(ms);
  return await fn(...funcProps);
};

/**
 * Options for {@link retry}.
 *
 * @example
 * ```ts
 * const options: RetryOptions = {
 *   attempts: 3,
 *   delay: 100,
 *   shouldRetry: (error) => error instanceof TypeError,
 * };
 * ```
 *
 * @category Async
 */
export type RetryOptions = {
  /** The maximum number of attempts (always at least one). */
  attempts: number;
  /**
   * Milliseconds to wait before the next attempt: a fixed number, or a function of
   * the attempt that just failed (1-based) and its error, e.g. `(n) => 100 * 2 ** n` for exponential backoff.
   * Defaults to no delay.
   */
  delay?: number | ((attempt: number, error: unknown) => number);
  /**
   * Decides whether an error is worth retrying. When it returns `false`, `retry`
   * rejects with that error as is. Defaults to retrying every error.
   */
  shouldRetry?: (error: unknown, attempt: number) => boolean;
};

/**
 * Calls the provided function until it succeeds, making at most `attempts` attempts (always at least one).
 *
 * @template R - The return type of the function being retried.
 * @param options - The maximum number of attempts, or {@link RetryOptions} with a delay between attempts and a retry predicate.
 * @param fn - The function to be retried.
 * @param funcProps - The parameters to be passed to the function.
 * @returns A promise that resolves with the result of the function.
 * @throws "Maximum number of retries reached", with the last error as its `cause`; or the error itself when `shouldRetry` returns `false`.
 *
 * @example
 * ```ts
 * const user = await retry(
 *   { attempts: 3, delay: (n) => 100 * 2 ** n },
 *   fetchUser,
 *   userId,
 * );
 * ```
 *
 * @category Async
 */
export const retry = async <R = void>(
  options: number | RetryOptions,
  fn: AsyncFunctionOrNot<AnyFunction<R>>,
  ...funcProps: Parameters<AnyFunction<R>>
): Promise<R> => {
  const { attempts, delay, shouldRetry } =
    typeof options === 'number' ? { attempts: options } : options;
  const maxAttempts = Math.max(1, attempts);
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn(...funcProps);
    } catch (error) {
      lastError = error;
      if (shouldRetry && !shouldRetry(error, attempt)) {
        throw error;
      }
      const wait = typeof delay === 'function' ? delay(attempt, error) : delay;
      if (attempt < maxAttempts && wait && wait > 0) {
        await sleep(wait);
      }
    }
  }
  // Object.assign: the `cause` constructor option needs lib ES2022.
  throw Object.assign(new Error('Maximum number of retries reached'), {
    cause: lastError,
  });
};

/**
 * Asynchronously applies a function to each element in an array and returns an array of the results.
 * Calls run **one at a time**, in order; use {@link mapLimit} or {@link parallel} to run them concurrently.
 *
 * @template T The type of the elements in the input array.
 * @template R The type of the elements in the resulting array.
 * @param array The input array.
 * @param fn The function to apply to each element in the array.
 * @returns A promise that resolves to an array of the results.
 *
 * @example
 * ```ts
 * await mapAsync([1, 2, 3], async (n) => n * 2); // [2, 4, 6]
 * ```
 *
 * @category Async
 */
export const mapAsync = async <T, R>(
  array: T[],
  fn: (value: T) => PromiseOrAwaited<R>,
): Promise<R[]> => {
  const results: R[] = [];
  for (const item of array) {
    const result = await fn(item);
    results.push(result);
  }
  return results;
};

/**
 * Filters an array asynchronously based on a predicate function.
 * The predicate runs **one item at a time**, in order.
 * @param array The array to filter.
 * @param predicate The predicate function that determines whether an item should be included in the filtered array.
 * @returns A promise that resolves to the filtered array.
 *
 * @example
 * ```ts
 * await filterAsync([1, 2, 3], async (n) => n > 1); // [2, 3]
 * ```
 *
 * @category Async
 */
export const filterAsync = async <T>(
  array: T[],
  predicate: (value: T) => PromiseOrAwaited<boolean>,
): Promise<T[]> => {
  const results: T[] = [];
  for (const item of array) {
    const result = await predicate(item);
    if (result) {
      results.push(item);
    }
  }
  return results;
};

/**
 * Executes multiple asynchronous functions in parallel and returns an array of their results.
 *
 * @param fns The asynchronous functions to execute.
 * @returns A promise that resolves to an array of the results of the executed functions.
 *
 * @example
 * ```ts
 * await parallel(
 *   async () => 1,
 *   () => 2,
 * ); // [1, 2]
 * ```
 *
 * @category Async
 */
export const parallel = async <T>(
  ...fns: (() => PromiseOrAwaited<T>)[]
): Promise<T[]> => {
  return Promise.all(fns.map((fn) => fn()));
};

/**
 * Maps an array with an async function, running at most `limit` calls at a time.
 * Results keep the input order. On the first rejection it rejects with that error
 * and starts no further calls (calls already running are not cancelled).
 *
 * @template T The type of the elements in the input array.
 * @template R The type of the elements in the resulting array.
 * @param array The input array.
 * @param limit The maximum number of concurrent calls (a positive number; `Infinity` runs all at once).
 * @param fn The function to apply to each element, with its index.
 * @returns A promise that resolves to an array of the results.
 * @throws {RangeError} If `limit` is not at least 1.
 *
 * @example
 * ```ts
 * // at most 5 requests in flight
 * const users = await mapLimit(ids, 5, (id) => fetchUser(id));
 * ```
 *
 * @category Async
 */
export const mapLimit = async <T, R>(
  array: readonly T[],
  limit: number,
  fn: (value: T, index: number) => PromiseOrAwaited<R>,
): Promise<R[]> => {
  if (!(limit >= 1)) {
    throw new RangeError(`mapLimit: limit must be at least 1, got ${limit}`);
  }
  const results: R[] = [];
  let next = 0;
  let failed = false;
  const worker = async () => {
    while (!failed && next < array.length) {
      const index = next++;
      try {
        results[index] = await fn(array[index], index);
      } catch (error) {
        failed = true;
        throw error;
      }
    }
  };
  const workers = Math.min(array.length, Math.floor(limit));
  await Promise.all(Array.from({ length: workers }, worker));
  return results;
};

/**
 * Rejects if a promise does not settle within `ms` milliseconds.
 * The original promise keeps running; only the wait is cut short.
 *
 * @param promise The promise (or thenable) to wait for.
 * @param ms The timeout in milliseconds.
 * @param message Optional. The message of the timeout error.
 * @returns A promise that settles like `promise`, or rejects with an `Error` named `'TimeoutError'` after `ms`.
 *
 * @example
 * ```ts
 * const response = await withTimeout(fetch(url), 5000);
 * ```
 *
 * @category Async
 */
export const withTimeout = <T>(
  promise: PromiseLike<T>,
  ms: number,
  message: string = `Timed out after ${ms} ms`,
): Promise<T> =>
  new Promise<T>((resolve, reject) => {
    const timer = setTimeout(
      () => reject(Object.assign(new Error(message), { name: 'TimeoutError' })),
      ms,
    );
    Promise.resolve(promise).then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
