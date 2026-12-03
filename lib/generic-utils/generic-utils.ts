// No imports from ../utils: object-utils and list-utils import this module.

export const isEmpty = (value: unknown): boolean => {
  if (value === null || value === undefined) {
    return false;
  }

  if (typeof value === 'string' || value instanceof String) {
    return value.length === 0;
  }

  if (typeof value === 'number' || value instanceof Number) {
    return toNumber(value) === 0;
  }

  if (typeof value !== 'object' && typeof value !== 'function') {
    return false;
  }

  if ('length' in value) {
    return (value as { length: unknown }).length === 0;
  }

  if ('size' in value) {
    return (value as { size: unknown }).size === 0;
  }

  return typeof value === 'object' && Object.keys(value).length === 0;
};

const tagOf = (value: object): string => Object.prototype.toString.call(value);

/**
 * Deep equality for plain data: primitives (NaN equals NaN), arrays, plain
 * objects, Date, RegExp, Map and Set. Other objects compare by own keys.
 * Circular references are not supported.
 */
export const isEqual = (value: unknown, other: unknown): boolean => {
  if (value === other) {
    return true;
  }

  if (
    value === null ||
    other === null ||
    typeof value !== 'object' ||
    typeof other !== 'object'
  ) {
    return value !== value && other !== other;
  }

  if (
    tagOf(value) !== tagOf(other) ||
    Object.getPrototypeOf(value) !== Object.getPrototypeOf(other)
  ) {
    return false;
  }

  if (value instanceof Date) {
    return isEqual(value.getTime(), (other as Date).getTime());
  }

  if (value instanceof RegExp) {
    return String(value) === String(other);
  }

  if (value instanceof Map) {
    const otherMap = other as Map<unknown, unknown>;
    if (value.size !== otherMap.size) {
      return false;
    }
    for (const [key, entry] of value) {
      if (!otherMap.has(key) || !isEqual(entry, otherMap.get(key))) {
        return false;
      }
    }
    return true;
  }

  if (value instanceof Set) {
    const otherSet = other as Set<unknown>;
    if (value.size !== otherSet.size) {
      return false;
    }
    // ponytail: Set members compare by identity (SameValueZero), not deeply.
    for (const entry of value) {
      if (!otherSet.has(entry)) {
        return false;
      }
    }
    return true;
  }

  const valueKeys = Object.keys(value);
  const otherKeys = Object.keys(other);

  if (valueKeys.length !== otherKeys.length) {
    return false;
  }

  for (const key of valueKeys) {
    if (
      !Object.prototype.hasOwnProperty.call(other, key) ||
      !isEqual(
        (value as Record<string, unknown>)[key],
        (other as Record<string, unknown>)[key],
      )
    ) {
      return false;
    }
  }

  return true;
};

// Boxed numbers (`new Number(1)`) are accepted on purpose.
// oxlint-disable-next-line typescript/no-wrapper-object-types
export const isNumber = (value: unknown): value is number | Number => {
  return typeof value === 'number' || value instanceof Number;
};

// oxlint-disable-next-line typescript/no-wrapper-object-types
const toNumber = (value: number | Number): number => value.valueOf();

export const isFinite = (value: unknown): value is number => {
  if (isNumber(value)) {
    return Number.isFinite(toNumber(value));
  }

  return false;
};

export const isString = (value: unknown): value is string =>
  typeof value === 'string' || value instanceof String;
