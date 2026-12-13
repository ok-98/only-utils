/**
 * Returns true always.
 * @param _ - any parameter (ignored)
 * @returns Always true
 *
 * @example
 * ```ts
 * alwaysTrue('anything'); // true
 * ```
 *
 * @category Boolean
 */
export const alwaysTrue = (..._: unknown[]) => true;
/**
 * A utility function that always returns false.
 *
 * @param _ - any parameter (ignored)
 * @returns Always false.
 *
 * @example
 * ```ts
 * alwaysFalse('anything'); // false
 * ```
 *
 * @category Boolean
 */
export const alwaysFalse = (..._: unknown[]) => false;

/**
 * Checks if a value is false.
 *
 * @param value - The value to check.
 * @returns Returns true if the value is false, otherwise returns false.
 *
 * @example
 * ```ts
 * isFalse(false); // true
 * isFalse(0); // false
 * ```
 *
 * @category Boolean
 */
export const isFalse = (value: unknown): boolean => value === false;

/**
 * Checks if the given value is true.
 *
 * @param value - The value to check.
 * @returns Returns true if the value is true, otherwise returns false.
 *
 * @example
 * ```ts
 * isTrue(true); // true
 * isTrue(1); // false
 * ```
 *
 * @category Boolean
 */
export const isTrue = (value: unknown): boolean => value === true;

/**
 * Checks if a value is a boolean.
 *
 * @param value - The value to check.
 * @returns `true` if the value is a boolean, `false` otherwise.
 *
 * @example
 * ```ts
 * isBoolean(false); // true
 * isBoolean('false'); // false
 * ```
 *
 * @category Boolean
 */
export const isBoolean = (value: unknown): value is boolean =>
  value === true || value === false;

/**
 * Negates a boolean value.
 *
 * @param value - The boolean value to negate.
 * @returns The negated boolean value.
 *
 * @example
 * ```ts
 * negate(true); // false
 * ```
 *
 * @category Boolean
 */
export const negate = (value: boolean): boolean => !value;

/**
 * Checks if a value is falsey.
 *
 * @param value - The value to check.
 * @returns `true` if the value is falsey, `false` otherwise.
 *
 * @example
 * ```ts
 * isFalseyValue(''); // true
 * isFalseyValue([]); // false
 * ```
 *
 * @category Boolean
 */
export const isFalseyValue = (value: unknown): boolean => !value;
/**
 * Checks if a value is truthy.
 * @param value - The value to check.
 * @returns `true` if the value is truthy, `false` otherwise.
 *
 * @example
 * ```ts
 * isTruthyValue('a'); // true
 * isTruthyValue(0); // false
 * ```
 *
 * @category Boolean
 */
export const isTruthyValue = (value: unknown): boolean => !!value;

/**
 * Checks if an array has at least one truthy element. Nested arrays are checked the same way.
 *
 * @param value - The array to check.
 * @returns `true` if at least one element is truthy, `false` otherwise (also for an empty array).
 *
 * @example
 * ```ts
 * isTruthyArray([0, 1]); // true
 * isTruthyArray([0, '']); // false
 * ```
 *
 * @category Boolean
 */
export const isTruthyArray = (value: unknown[]): boolean =>
  Array.isArray(value) && value.filter(isTruthy).length > 0;

/**
 * Checks if an array has no truthy element. Nested arrays are checked the same way.
 *
 * @param value - The array to check.
 * @returns `true` if no element is truthy (also for an empty array), `false` otherwise.
 *
 * @example
 * ```ts
 * isFalsyArray([0, '']); // true
 * isFalsyArray([0, 1]); // false
 * ```
 *
 * @category Boolean
 */
export const isFalsyArray = (value: unknown[]): boolean =>
  Array.isArray(value) && value.filter(isTruthy).length === 0;

/**
 * Checks if a value is truthy. An array is truthy if **at least one** of its elements is (see {@link isTruthyArray}).
 *
 * @param value - The value or array to check.
 * @returns `true` if the value is truthy.
 *
 * @example
 * ```ts
 * isTruthy([1, 0]); // true
 * isTruthy([]); // false
 * ```
 *
 * @category Boolean
 */
export const isTruthy = (value: unknown | unknown[]): boolean =>
  Array.isArray(value) ? isTruthyArray(value) : isTruthyValue(value);

/**
 * Checks if a value is falsey. An array is falsey if **none** of its elements is truthy (see {@link isFalsyArray}).
 *
 * @param value - The value or array to check.
 * @returns `true` if the value is falsey.
 *
 * @example
 * ```ts
 * isFalsey([0, null]); // true
 * isFalsey('a'); // false
 * ```
 *
 * @category Boolean
 */
export const isFalsey = (value: unknown | unknown[]): boolean =>
  Array.isArray(value) ? isFalsyArray(value) : isFalseyValue(value);
