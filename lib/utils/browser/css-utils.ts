import { CssVar, CssVarName, TOrUndefined } from 'only-types';
import { isDefined, isNotDefined } from '../nullish-utils.js';

const isCssVarName = (value: string): value is CssVarName =>
  value.startsWith('--');
const isCssVar = (value: string): value is CssVar =>
  value.startsWith('var(') && value.endsWith(')');
const cssVarRegex = /var\(\s*(--[^\s,)]+)/;

/**
 * Extracts the variable name from a `var()` expression. A fallback value is ignored.
 *
 * @param value - The `var()` expression.
 * @returns The variable name, or `undefined` if the value is not a `var()` expression.
 *
 * @example
 * ```ts
 * getCssVariableName('var(--color, red)'); // '--color'
 * ```
 *
 * @category Browser
 */
export const getCssVariableName = (value: CssVar): CssVarName | undefined => {
  if (isCssVar(value)) {
    const match = value.match(cssVarRegex);
    if (match && isCssVarName(match[1])) {
      return match[1];
    }
  }

  return undefined;
};

/**
 * Converts a CSS variable name to a CSS variable.
 * @param value The CSS variable name.
 * @returns The CSS variable.
 *
 * @example
 * ```ts
 * toCssVar('--color'); // 'var(--color)'
 * ```
 *
 * @category Browser
 */
export const toCssVar = (value: CssVarName): CssVar => `var(${value})`;

/**
 * Retrieves the value of a CSS variable.
 * @param value - The CSS variable or variable name.
 * @param element - The element to get the computed value from. Defaults to `document.body`.
 * @param pseudoElt - The pseudo-element to get the computed value from.
 * @returns The computed value of the CSS variable.
 * @throws {Error} If the function is executed outside of a browser context.
 *
 * @example
 * ```ts
 * // with `:root { --color: red }`
 * getCssVarValue('var(--color)'); // 'red'
 * ```
 *
 * @category Browser
 */
export const getCssVarValue = (
  value: CssVar | CssVarName,
  element?: Element,
  pseudoElt?: string,
): TOrUndefined<string> => {
  const cssVarName = isCssVar(value) ? getCssVariableName(value) : value;

  if (isNotDefined(cssVarName)) {
    return undefined;
  }

  if (!isDefined(element) && typeof document === 'undefined') {
    throw new Error('This function can be only executed in browser context');
  }

  return getComputedValue(cssVarName, element ?? document.body, pseudoElt);
};

/**
 * Retrieves the computed value of a CSS property for a given element.
 * This function can only be executed in a browser context.
 *
 * @param value - The CSS property to retrieve the computed value for.
 * @param element - The element to retrieve the computed value from.
 * @param pseudoElt - Optional. The pseudo-element to retrieve the computed value for.
 * @returns The computed value of the CSS property.
 * @throws {Error} if the function is executed outside of a browser context.
 *
 * @example
 * ```ts
 * getComputedValue('display', document.body); // 'block'
 * ```
 *
 * @category Browser
 */
export const getComputedValue = (
  value: string,
  element: Element,
  pseudoElt?: string,
): string => {
  if (typeof window === 'undefined') {
    throw new Error('This function can be only executed in browser context');
  }

  const computedStyle = window.getComputedStyle(element, pseudoElt);
  return computedStyle.getPropertyValue(value);
};
