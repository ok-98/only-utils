/**
 * Checks if a number is positive.
 * @param value - The number to check.
 * @param includingZero - Optional. Specifies whether zero should be considered as a positive number. Default is true.
 * @returns True if the number is positive, false otherwise.
 *
 * @example
 * ```ts
 * isPositive(0); // true
 * isPositive(0, false); // false
 * ```
 *
 * @category Number
 */
export const isPositive = (
  value: number,
  includingZero: boolean = true,
): boolean =>
  includingZero
    ? isPositiveIncludingZero(value)
    : isPositiveExcludingZero(value);

/**
 * Checks if a number is positive excluding zero.
 *
 * @param value - The number to check.
 * @returns `true` if the number is positive excluding zero, `false` otherwise.
 *
 * @example
 * ```ts
 * isPositiveExcludingZero(1); // true
 * isPositiveExcludingZero(0); // false
 * ```
 *
 * @category Number
 */
export const isPositiveExcludingZero = (value: number) => value > 0;

/**
 * Checks if a number is positive, including zero.
 * @param value - The number to check.
 * @returns `true` if the number is positive or zero, `false` otherwise.
 *
 * @example
 * ```ts
 * isPositiveIncludingZero(0); // true
 * isPositiveIncludingZero(-1); // false
 * ```
 *
 * @category Number
 */
export const isPositiveIncludingZero = (value: number) => value >= 0;

/**
 * Checks if a number is negative.
 *
 * @param value - The number to check.
 * @returns `true` if the number is negative, `false` otherwise.
 *
 * @example
 * ```ts
 * isNegative(-1); // true
 * isNegative(0); // false
 * ```
 *
 * @category Number
 */
export const isNegative = (value: number) => value < 0;

/**
 * Checks if a given number is zero.
 *
 * @param value - The number to check.
 * @returns `true` if the number is zero, `false` otherwise.
 *
 * @example
 * ```ts
 * isZero(0); // true
 * isZero(1); // false
 * ```
 *
 * @category Number
 */
export const isZero = (value: number) => value === 0;

/**
 * Checks if a number is an even integer.
 * @param value - The number to check.
 * @returns `true` if the number is an even integer, `false` otherwise (including fractions, `NaN` and infinities).
 *
 * @example
 * ```ts
 * isEven(4); // true
 * isEven(2.5); // false
 * ```
 *
 * @category Number
 */
export const isEven = (value: number) => value % 2 === 0;

/**
 * Checks if a number is an odd integer.
 * @param value - The number to check.
 * @returns `true` if the number is an odd integer, `false` otherwise (including fractions, `NaN` and infinities).
 *
 * @example
 * ```ts
 * isOdd(-3); // true
 * isOdd(2); // false
 * ```
 *
 * @category Number
 */
export const isOdd = (value: number) => Math.abs(value % 2) === 1;

/**
 * Checks if a value is a number.
 *
 * @param value - The value to check.
 * @returns `true` if the value is a number, `false` otherwise.
 *
 * @example
 * ```ts
 * isNumber(NaN); // true
 * isNumber('1'); // false
 * ```
 *
 * @category Number
 */
export const isNumber = (value: unknown): value is number =>
  typeof value === 'number';

/**
 * Checks if a value is a finite number.
 * @param value - The value to check.
 * @returns `true` if the value is a finite number, `false` otherwise.
 *
 * @example
 * ```ts
 * isFiniteNumber(1.5); // true
 * isFiniteNumber(Infinity); // false
 * ```
 *
 * @category Number
 */
export const isFiniteNumber = (value: unknown): value is number =>
  isNumber(value) && Number.isFinite(value);
