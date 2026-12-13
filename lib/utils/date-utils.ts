/**
 * Converts a value to a {@link Date}.
 *
 * @param input - A date string, a timestamp in milliseconds, or a `Date`.
 * @returns A new `Date`, or `undefined` if the input is not a valid date.
 *
 * @example
 * ```ts
 * toDate(0)?.toISOString(); // '1970-01-01T00:00:00.000Z'
 * toDate('not a date'); // undefined
 * ```
 *
 * @category Date
 */
export const toDate = (input: string | number | Date): Date | undefined => {
  const date = new Date(input);
  return Number.isNaN(date.getTime()) ? undefined : date;
};
