import { Braces, Optional, Quotation, TOrUndefined } from 'only-types';
import { isDefined } from './nullish-utils.js';

/**
 * Wraps the given value with braces.
 *
 * @param value - The value to be wrapped.
 * @param braces - The `[start, end]` brace characters. Default is `['{', '}']`.
 * @returns The wrapped value.
 *
 * @example
 * ```ts
 * braceYourself('a'); // '{a}'
 * braceYourself('a', ['(', ')']); // '(a)'
 * ```
 *
 * @category String
 */
export const braceYourself = (
  value: string,
  [start, end]: Braces = ['{', '}'],
): string => `${start}${value}${end}`;

/**
 * Adds quotation marks around a string value.
 *
 * @param value - The string value to be quoted.
 * @param quotation - The quotation mark to be used (default: ").
 * @returns The quoted string.
 *
 * @example
 * ```ts
 * quote('a'); // '"a"'
 * ```
 *
 * @category String
 */
export const quote = (value: string, quotation: Quotation = '"'): string =>
  braceYourself(value, [quotation, quotation]);

/**
 * Trims a string and converts a blank result to `undefined`.
 *
 * @param value - The string to convert.
 * @returns The **trimmed** string, or `undefined` if it is blank, `null` or `undefined`.
 *
 * @example
 * ```ts
 * emptyStringToUndefined('  a  '); // 'a'
 * emptyStringToUndefined('   '); // undefined
 * ```
 *
 * @category String
 */
export const emptyStringToUndefined = (
  value: Optional<string>,
): TOrUndefined<string> => {
  if (!isDefined(value)) {
    return undefined;
  }

  return value.trim().length === 0 ? undefined : value.trim();
};

/**
 * Converts `null` or `undefined` to an empty string.
 *
 * @param value - The optional string.
 * @returns The string, or `''` if it is `null` or `undefined`.
 *
 * @example
 * ```ts
 * undefinedToEmptyString(undefined); // ''
 * ```
 *
 * @category String
 */
export const undefinedToEmptyString = (value: Optional<string>) => value ?? '';

/**
 * Replaces all occurrences of tabs in a string with a specified number of spaces.
 *
 * @param value - The string to be processed.
 * @param numberOfSpaces - The number of spaces to replace each tab with. Defaults to 1.
 * @returns The modified string with tabs replaced by spaces.
 *
 * @example
 * ```ts
 * replaceTabs('a\tb', 2); // 'a  b'
 * ```
 *
 * @category String
 */
export const replaceTabs = (
  value: string,
  numberOfSpaces: number = 1,
): string => value.replace(/\t/g, ' '.repeat(numberOfSpaces));
