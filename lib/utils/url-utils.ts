import { CtorParam1, CtorParam2, TOrUndefined } from 'only-types';
import { tryCatchOrUndefined } from './error.ts';
import { isDefined } from './nullish-utils.ts';

// Global URL (browsers, Node >= 10): `require('url')` does not exist in ES modules.
const createUrl = (
  value: CtorParam1<typeof URL>,
  base?: CtorParam2<typeof URL>,
) => new URL(value, base);

/**
 * Converts a value to a {@link URL} object.
 * @param value - The value to convert to a {@link URL}.
 * @param base - The base {@link URL} to resolve against (optional).
 * @returns The {@link URL} object if the conversion is successful, otherwise undefined.
 *
 * @example
 * ```ts
 * toUrl('/docs', 'https://example.com')?.href; // 'https://example.com/docs'
 * toUrl('/docs'); // undefined
 * ```
 *
 * @category URL
 */
export const toUrl = (
  value: CtorParam1<typeof URL>,
  base?: CtorParam2<typeof URL>,
): TOrUndefined<URL> => {
  return tryCatchOrUndefined(createUrl)(value, base);
};

/**
 * Checks if a URL is valid.
 * @param value - The URL to validate.
 * @returns A boolean indicating whether the URL is valid or not.
 *
 * @example
 * ```ts
 * isUrlValid('https://example.com'); // true
 * isUrlValid('example'); // false
 * ```
 *
 * @category URL
 */
export const isUrlValid = (value: CtorParam1<typeof URL>): boolean =>
  isDefined(toUrl(value));
