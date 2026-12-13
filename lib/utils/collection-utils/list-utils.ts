import {
  isEmpty as empty,
  isEqual,
  isString,
} from '../../generic-utils/index.ts';

import type {
  ArrayLike,
  CollectionLike,
  Optional,
  Promisify,
  RecursiveArray,
  SetLike,
  TOrUndefined,
} from 'only-types';
import { EMPTY_OBJECT } from '../const-utils.ts';
import { EMPTY_ARROW_FUNCTION } from '../function-utils.ts';
import { isDefined } from '../nullish-utils.ts';

/**
 * Checks if a value is an array.
 *
 * @param value - The value to check.
 * @returns `true` if the value is an array, `false` otherwise.
 *
 * @example
 * ```ts
 * isArray([1]); // true
 * isArray(new Set([1])); // false
 * ```
 *
 * @category Collections
 */
export const isArray = <T>(value: Optional<CollectionLike<T>>): value is T[] =>
  Array.isArray(value);

/**
 * Checks if the given value is a Set.
 *
 * @param value - The value to check.
 * @returns `true` if the value is a Set, `false` otherwise.
 *
 * @example
 * ```ts
 * isSet(new Set([1])); // true
 * isSet([1]); // false
 * ```
 *
 * @category Collections
 */
export const isSet = <T>(value: Optional<CollectionLike<T>>): value is Set<T> =>
  value instanceof Set;

/**
 * Checks if the given value is an instance of Map.
 *
 * @template T - The type of the map keys.
 * @template R - The type of the map values.
 * @param value - The value to check.
 * @returns True if the value is an instance of Map, false otherwise.
 *
 * @example
 * ```ts
 * isMap(new Map()); // true
 * isMap({}); // false
 * ```
 *
 * @category Collections
 */
export const isMap = <T, R>(
  value: Optional<CollectionLike<R, T>>,
): value is Map<T, R> => value instanceof Map;

const _asArray = <Value, Key = unknown>(
  value: Optional<CollectionLike<Value, Key>>,
  notCopy: boolean = false,
): Value[] => {
  if (isDefined(value)) {
    if (isSet(value) || isArray(value)) {
      return notCopy && isArray(value) ? value : [...value];
    }

    if (isMap(value)) {
      return [...value.values()];
    }

    return [value];
  }

  return [];
};

/**
 * Converts a collection-like value into an array.
 *
 * @template Value - The type of values in the collection.
 * @template Key - The type of keys in the collection.
 * @param value - The collection-like value to convert.
 * @returns A new array: the elements of an array or Set, the values of a Map, `[value]` for anything else, `[]` for `null` or `undefined`.
 *
 * @example
 * ```ts
 * asArray(new Set([1, 2])); // [1, 2]
 * asArray('a'); // ['a']
 * asArray(null); // []
 * ```
 *
 * @category Collections
 */
export const asArray = <Value, Key = unknown>(
  value: Optional<CollectionLike<Value, Key>>,
): Value[] => _asArray(value);

/**
 * Filters out nullish values from an array-like object.
 *
 * @template Value - The type of values in the array.
 * @param value - The array-like object to filter.
 * @returns A new array containing only the non-nullish values.
 *
 * @example
 * ```ts
 * filterNullishArray([1, null, 2, undefined]); // [1, 2]
 * ```
 *
 * @category Collections
 */
export const filterNullishArray = <Value>(
  value: ArrayLike<Optional<Value>>,
): Value[] => _asArray(value, true).filter(isDefined);

/**
 * Filters out nullish values from a Set-like collection.
 *
 * @template Value - The type of values in the collection.
 * @param value - The Set-like collection to filter.
 * @returns A new Set containing only the non-nullish values from the input collection.
 *
 * @example
 * ```ts
 * [...filterNullishSet(new Set([1, null, 2]))]; // [1, 2]
 * ```
 *
 * @category Collections
 */
export const filterNullishSet = <Value>(
  value: SetLike<Optional<Value>>,
): Set<Value> => {
  const collection = new Set<Value>();

  if (isDefined(value)) {
    if (isSet(value)) {
      value.forEach((v) => {
        if (isDefined(v)) {
          collection.add(v);
        }
      });
    } else {
      collection.add(value);
    }
  }

  return collection;
};

/**
 * Filters out nullish values from a map and returns a new map with the non-nullish values.
 *
 * @template Key The type of the keys in the map.
 * @template Value The type of the values in the map.
 * @param value The map to filter.
 * @returns A new map with the non-nullish values.
 *
 * @example
 * ```ts
 * [...filterNullishMap(new Map([['a', 1], ['b', null]]))]; // [['a', 1]]
 * ```
 *
 * @category Collections
 */
export const filterNullishMap = <Key, Value>(
  value: Map<Key, Optional<Value>>,
): Map<Key, Value> => {
  const collection = new Map<Key, Value>();

  if (isDefined(value)) {
    value.forEach((v, k) => {
      if (isDefined(v)) {
        collection.set(k, v);
      }
    });
  }

  return collection;
};

/**
 * Checks if a value is empty: an array, Set or Map without elements, a blank string,
 * `{}` or `EMPTY_ARROW_FUNCTION`.
 * `null` and `undefined` are **not** considered empty.
 *
 * @template Value - The type of values in the collection.
 * @template Key - The type of keys in the collection.
 * @param value - The value to check.
 * @returns `true` if the value is empty.
 *
 * @example
 * ```ts
 * isEmpty([]); // true
 * isEmpty('  '); // true
 * isEmpty(null); // false
 * ```
 *
 * @category Collections
 */
export const isEmpty = <Value, Key = unknown>(
  value: CollectionLike<Value, Key>,
): boolean => {
  if (isArray(value) || isMap(value) || isSet(value)) {
    return empty(value);
  }

  if (isString(value)) {
    return value.trim().length === 0;
  }

  if (isEqual(value, EMPTY_OBJECT) || isEqual(value, EMPTY_ARROW_FUNCTION)) {
    return true;
  }

  return false;
};

/**
 * The negation of {@link isEmpty}, so it is `true` for `null` and `undefined`.
 *
 * @param value - The value to check.
 * @returns `true` if the value is not empty.
 *
 * @example
 * ```ts
 * nonEmpty([1]); // true
 * nonEmpty({}); // false
 * ```
 *
 * @category Collections
 */
export const nonEmpty = <Value, Key = unknown>(
  value: CollectionLike<Value, Key>,
): boolean => !isEmpty(value);

/**
 * Converts an empty value (see {@link isEmpty}) to `undefined`.
 *
 * @param value - The value to convert.
 * @returns `undefined` if the value is empty, otherwise the value itself (`null` stays `null`).
 *
 * @example
 * ```ts
 * emptyListToUndefined([]); // undefined
 * emptyListToUndefined([1]); // [1]
 * ```
 *
 * @category Collections
 */
export const emptyListToUndefined = <Value>(
  value: CollectionLike<Value>,
): TOrUndefined<CollectionLike<Value>> => (isEmpty(value) ? undefined : value);

/**
 * Recursively maps the elements of an array or a nested array using a mapper function.
 *
 * @template T - The type of the elements in the input array.
 * @template R - The type of the elements in the output array.
 * @param value - The input array or nested array to be mapped.
 * @param mapper - The function used to map each element of the array.
 * @returns The resulting array with mapped elements, or `undefined` for `null` or `undefined` input.
 *
 * @example
 * ```ts
 * mapRecursiveArray([1, [2, [3]]], (n) => n * 2); // [2, [4, [6]]]
 * ```
 *
 * @category Collections
 */
export const mapRecursiveArray = <T, R>(
  value: RecursiveArray<T>,
  mapper: (v: T) => R,
): RecursiveArray<R> => {
  if (!isDefined(value)) {
    return undefined;
  }

  if (isArray(value)) {
    return value.map((v) => mapRecursiveArray(v, mapper));
  }

  return mapper(value);
};

/**
 * Checks if a collection has more than a specified number of elements.
 *
 * @template T - The type of elements in the collection.
 * @param value - The collection to check.
 * @param x - The number of elements to compare against.
 * @param equals - Optional. If true, includes the case where the collection has exactly x elements.
 * @returns True if the collection has more than x elements (or exactly x elements if equals is true), false otherwise.
 *
 * @example
 * ```ts
 * hasMoreThan([1, 2], 2); // false
 * hasMoreThan([1, 2], 2, true); // true
 * ```
 *
 * @category Collections
 */
export const hasMoreThan = <T>(
  value: CollectionLike<T>,
  x: number,
  equals: boolean = false,
): boolean =>
  equals ? _asArray(value, true).length >= x : _asArray(value, true).length > x;

/**
 * Checks if the given collection has less than a specified number of elements.
 *
 * @template T - The type of elements in the collection.
 * @param value - The collection to check.
 * @param x - The maximum number of elements allowed.
 * @param equals - Optional. If true, includes collections with exactly x elements.
 * @returns True if the collection has less than x elements (or x elements if equals is true), false otherwise.
 *
 * @example
 * ```ts
 * hasLessThan([1, 2], 2); // false
 * hasLessThan([1, 2], 2, true); // true
 * ```
 *
 * @category Collections
 */
export const hasLessThan = <T>(
  value: CollectionLike<T>,
  x: number,
  equals: boolean = false,
): boolean =>
  equals ? _asArray(value, true).length <= x : _asArray(value, true).length < x;

/**
 * Checks if a collection has exactly a specified number of elements.
 *
 * @template T - The type of elements in the collection.
 * @param value - The collection to check.
 * @param x - The number of elements to check for.
 * @returns `true` if the collection has exactly `x` elements, `false` otherwise.
 *
 * @example
 * ```ts
 * hasExactly([1, 2], 2); // true
 * ```
 *
 * @category Collections
 */
export const hasExactly = <T>(value: CollectionLike<T>, x: number): boolean =>
  _asArray(value, true).length === x;

/**
 * Checks if the length of a collection-like value falls within a specified range.
 * @param value - The collection-like value to check.
 * @param range - The range of acceptable lengths, specified as a tuple of two numbers [start, end].
 * @param matchType - `'including'` (default) includes both ends; `'excluding'` excludes both ends.
 * @returns `true` if the length of the collection-like value falls within the specified range, `false` otherwise.
 *
 * @example
 * ```ts
 * hasBetween([1, 2, 3], [1, Infinity]); // true
 * ```
 *
 * @category Collections
 */
export const hasBetween = <T>(
  value: CollectionLike<T>,
  range: [number, number],
  matchType: 'including' | 'excluding' = 'including',
): boolean => {
  const arr = _asArray(value, true);
  const [start, end] = range;
  return matchType === 'including'
    ? arr.length >= start && arr.length <= end
    : arr.length > start && arr.length < end;
};

/**
 * Checks if a collection has approximately `x` elements, i.e. between `x - approxRange` and `x + approxRange` (inclusive).
 *
 * @template T - The type of elements in the collection.
 * @param value - The collection to check.
 * @param x - The expected number of elements.
 * @param approxRange - The allowed deviation from `x`.
 * @returns `true` if the element count is within the range, `false` otherwise.
 *
 * @example
 * ```ts
 * hasApproximately([1, 2, 3], 4, 1); // true
 * ```
 *
 * @category Collections
 */
export const hasApproximately = <T>(
  value: CollectionLike<T>,
  x: number,
  approxRange: number,
): boolean =>
  hasBetween(value, [x - approxRange, x + approxRange], 'including');

type ResolveType = 'all' | 'allSettled';

/**
 * Asynchronously iterates over an array, running the callback for every item in parallel.
 * @param array - The array to iterate over.
 * @param callback - The callback function to execute for each item.
 * @param resolveType - `'all'` (default) rejects on the first failure; `'allSettled'` waits for every callback and resolves to their settled results.
 * @returns A promise that resolves to the callbacks' results (`void[]`), or to `PromiseSettledResult<void>[]` with `'allSettled'`.
 *
 * @example
 * ```ts
 * const seen: number[] = [];
 * await asyncForEach([1, 2], async (n) => {
 *   seen.push(n);
 * });
 * seen; // [1, 2]
 * ```
 *
 * @category Collections
 */
export function asyncForEach<T>(
  array: T[],
  callback: Promisify<(item: T, index: number, array: T[]) => void>,
  resolveType?: 'all',
): Promise<void[]>;
export function asyncForEach<T>(
  array: T[],
  callback: Promisify<(item: T, index: number, array: T[]) => void>,
  resolveType: 'allSettled',
): Promise<PromiseSettledResult<void>[]>;
export function asyncForEach<T>(
  array: T[],
  callback: Promisify<(item: T, index: number, array: T[]) => void>,
  resolveType?: ResolveType,
): Promise<void[] | PromiseSettledResult<void>[]>;
export function asyncForEach<T>(
  array: T[],
  callback: Promisify<(item: T, index: number, array: T[]) => void>,
  resolveType: ResolveType = 'all',
): Promise<void[] | PromiseSettledResult<void>[]> {
  const promises = array.map((item, index) => callback(item, index, array));
  // Called as methods: unbound Promise.all/allSettled throw.
  return resolveType === 'all'
    ? Promise.all(promises)
    : Promise.allSettled(promises);
}
