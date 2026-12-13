import { ParamArgs } from 'only-types';

/**
 * An empty arrow function that takes any number of arguments and returns void.
 *
 * @example
 * ```ts
 * EMPTY_ARROW_FUNCTION(1, 2); // undefined
 * ```
 *
 * @category Functions
 */
export const EMPTY_ARROW_FUNCTION = (..._: unknown[]): void => {};

/**
 * An empty async arrow function that takes any number of arguments.
 *
 * @returns A Promise that resolves to void.
 *
 * @example
 * ```ts
 * await EMPTY_ASYNC_ARROW_FUNCTION(); // undefined
 * ```
 *
 * @category Functions
 */
export const EMPTY_ASYNC_ARROW_FUNCTION = async (
  ..._: unknown[]
): Promise<void> => {};

/**
 * Returns the input value as is.
 *
 * @param value - The value to be returned.
 * @returns The input value.
 *
 * @example
 * ```ts
 * identity(42); // 42
 * ```
 *
 * @category Functions
 */
export const identity = <T>(value: T) => value;

/**
 * Wraps a function in a new one that forwards its arguments and returns its result.
 * The wrapper is not the same reference as `func`, and it does not forward `this`.
 *
 * @template T - The type of the input function.
 * @template R - The return type of the input function.
 * @param func - The function to wrap.
 * @returns A new function that calls `func`.
 *
 * @example
 * ```ts
 * const double = (n: number) => n * 2;
 * identityFunc(double)(2); // 4
 * ```
 *
 * @category Functions
 */
export const identityFunc = <T extends (...args: ParamArgs<T>[]) => R, R>(
  func: T,
): T => ((...args: ParamArgs<T>[]) => func(...args)) as T;

/**
 * Checks if the given value is a function.
 *
 * @param value - The value to check.
 * @returns True if the value is a function, otherwise false.
 *
 * @example
 * ```ts
 * isFunction(() => {}); // true
 * isFunction('fn'); // false
 * ```
 *
 * @category Functions
 */
export const isFunction = (value: unknown): value is Function =>
  typeof value === 'function';
