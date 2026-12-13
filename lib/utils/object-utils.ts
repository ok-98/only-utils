import {
  ArrayWithAtLeast2,
  Primitive,
  PrimitiveNullish,
  RemoveFunctions,
  SimpleFunction,
} from 'only-types';
import { isEqual } from '../generic-utils/generic-utils.js';
import { filterNullishArray } from './collection-utils/list-utils.ts';
import { EMPTY_OBJECT } from './const-utils.ts';
import { isNotDefined } from './nullish-utils.js';

/**
 * Checks if a key is in an object, using the `in` operator: inherited keys count too
 * (`hasKey({}, 'toString')` is `true`).
 *
 * @template T - The type of the object.
 * @param obj - The object to check.
 * @param key - The key to check for.
 * @returns `true` if the object or its prototype chain has the key.
 *
 * @example
 * ```ts
 * hasKey({ a: 1 }, 'a'); // true
 * hasKey({ a: 1 }, 'b'); // false
 * ```
 *
 * @category Object
 */
export const hasKey = <T extends object>(obj: T, key: any): key is keyof T =>
  key in obj;

/**
 * Checks if an object is empty: it has no own enumerable values other than `null` or `undefined`.
 * So `{ a: undefined }` counts as empty.
 * @param value - The object to check.
 * @returns True if the object is empty, false otherwise.
 *
 * @example
 * ```ts
 * isEmptyObject({ a: undefined }); // true
 * isEmptyObject({ a: 0 }); // false
 * ```
 *
 * @category Object
 */
export const isEmptyObject = <T extends object>(value: T): boolean =>
  isEqual(value, EMPTY_OBJECT) ||
  filterNullishArray(Object.values(value)).length === 0;

/**
 * Checks if all values are deeply equal. `NaN` equals `NaN`; `Set` members are compared by identity.
 * Circular references are not supported.
 *
 * @template T - The type of the values.
 * @param values - The values to compare (at least two).
 * @returns `true` if all values equal the first one; `false` otherwise, or with fewer than two values.
 *
 * @example
 * ```ts
 * areEqual({ a: [1] }, { a: [1] }); // true
 * areEqual(1, 1, 2); // false
 * ```
 *
 * @category Object
 */
export const areEqual = <T>(...values: ArrayWithAtLeast2<T>): boolean => {
  const [reference] = values;
  if (values.length < 2) {
    return false;
  }
  if (values.length === 2) {
    return isEqual(reference, values[1]);
  }
  for (let i = 1; i < values.length; i++) {
    if (!isEqual(reference, values[i])) {
      return false;
    }
  }
  return true;
};

/**
 * Checks if a value is a string, number, bigint, boolean or symbol.
 * `null` and `undefined` are **not** counted; see {@link isPrimitiveOrNull}.
 *
 * @param value - The value to check.
 * @returns `true` for the types above, `false` otherwise.
 *
 * @example
 * ```ts
 * isPrimitive('a'); // true
 * isPrimitive(null); // false
 * ```
 *
 * @category Object
 */
export const isPrimitive = (value: unknown): value is Primitive => {
  switch (typeof value) {
    case 'string':
    case 'number':
    case 'bigint':
    case 'boolean':
    case 'symbol':
      return true;
  }
  return false;
};

/**
 * Checks if a value is a primitive (see {@link isPrimitive}), `null` or `undefined`.
 *
 * @param value - The value to check.
 * @returns `true` if the value is a primitive, `null` or `undefined`.
 *
 * @example
 * ```ts
 * isPrimitiveOrNull(null); // true
 * isPrimitiveOrNull({}); // false
 * ```
 *
 * @category Object
 */
export const isPrimitiveOrNull = (
  value: unknown,
): value is PrimitiveNullish => {
  if (isNotDefined(value)) {
    return true;
  }

  return isPrimitive(value);
};

/**
 * Casts a value to the specified type. Compile time only: nothing is checked or converted at runtime.
 *
 * @template T - The type to cast the value to.
 * @param value - The value to cast.
 * @returns The same value, typed as `T`.
 *
 * @example
 * ```ts
 * const id = asType<number>('1');
 * id; // '1' (still a string at runtime)
 * ```
 *
 * @category Object
 */
export const asType = <T>(value: unknown): T => value as T;

/**
 * Checks if a value matches a specific type.
 *
 * @template T - The type to check against.
 * @param value - The value to check.
 * @param typeChecker - A function that checks if the value matches the specified type.
 * @returns True if the value matches the specified type, false otherwise.
 *
 * @example
 * ```ts
 * const isString = (value: unknown) => typeof value === 'string';
 * isType<string>('a', isString); // true
 * ```
 *
 * @category Object
 */
export const isType = <T>(
  value: unknown,
  typeChecker: SimpleFunction<unknown, boolean>,
): value is T => typeChecker(value);

// for...in on purpose: it also copies inherited enumerable properties
// (DOM objects such as navigator keep theirs on the prototype).
export const removeFunctions = <T>(obj: T): RemoveFunctions<T> => {
  const result: Partial<T> = {};
  for (const key in obj) {
    if (typeof obj[key] !== 'function') {
      result[key] = obj[key];
    }
  }
  return result as unknown as RemoveFunctions<T>;
};

/**
 * The string keys of `T`, as returned by `Object.keys`.
 *
 * @example
 * ```ts
 * type Keys = StringKeys<{ a: 1; 2: 'b' }>; // 'a'
 * ```
 *
 * @category Object
 */
export type StringKeys<T> = Extract<keyof T, string>;

/**
 * The `[key, value]` pairs of `T`, as returned by `Object.entries`.
 *
 * @example
 * ```ts
 * type Pairs = Entries<{ a: number; b: string }>; // ['a', number] | ['b', string]
 * ```
 *
 * @category Object
 */
export type Entries<T> = {
  [K in StringKeys<T>]-?: [K, T[K]];
}[StringKeys<T>];

/**
 * The object built from `[key, value]` pairs, as returned by `Object.fromEntries`.
 *
 * @example
 * ```ts
 * type Result = FromEntries<[['a', 1], ['b', 2]]>; // { a: 1; b: 2 }
 * ```
 *
 * @category Object
 */
export type FromEntries<
  E extends readonly (readonly [PropertyKey, unknown])[],
> = {
  [P in E[number] as P[0]]: P[1];
};

/**
 * `Object.keys` typed with the object's keys instead of `string`.
 *
 * Types are structural, so an object may have more keys at runtime than its type lists.
 *
 * @param obj - The object to read the keys of.
 * @returns The object's own enumerable string keys.
 *
 * @example
 * ```ts
 * typedKeys({ a: 1, b: 2 }); // ['a', 'b']
 * ```
 *
 * @category Object
 */
export const typedKeys = <T extends object>(obj: T): StringKeys<T>[] =>
  Object.keys(obj) as StringKeys<T>[];

/**
 * `Object.entries` typed with the object's keys and value types.
 *
 * Types are structural, so an object may have more keys at runtime than its type lists.
 *
 * @param obj - The object to read the entries of.
 * @returns The object's own enumerable string-keyed `[key, value]` pairs.
 *
 * @example
 * ```ts
 * typedEntries({ a: 1, b: 'x' }); // [['a', 1], ['b', 'x']]
 * ```
 *
 * @category Object
 */
export const typedEntries = <T extends object>(obj: T): Entries<T>[] =>
  Object.entries(obj) as Entries<T>[];

/**
 * `Object.fromEntries` that keeps the keys and value types of the pairs.
 *
 * @param entries - The `[key, value]` pairs.
 * @returns An object with a property for each pair.
 *
 * @example
 * ```ts
 * typedFromEntries([['a', 1], ['b', 'x']]); // typed as { a: 1; b: 'x' }
 * ```
 *
 * @category Object
 */
export const typedFromEntries = <
  const E extends readonly (readonly [PropertyKey, unknown])[],
>(
  entries: E,
): FromEntries<E> => Object.fromEntries(entries) as FromEntries<E>;
