import { RemoveFunctions } from 'only-types';
import { removeFunctions } from '../object-utils.ts';

/**
 * Represents a mobile device.
 *
 * @category Browser
 */
export type MobileDevice =
  | 'Android'
  | 'BlackBerry'
  | 'iPhone'
  | 'iPad'
  | 'iPod'
  | 'Opera Mini'
  | 'IEMobile'
  | 'WPDesktop';

const browserUserAgent = (): string | undefined =>
  typeof navigator === 'undefined' ? undefined : navigator.userAgent;

const _isMobile = (userAgentString?: string): MobileDevice | false => {
  const userAgent = userAgentString || browserUserAgent();
  if (!userAgent) {
    throw new Error(
      'Either provide the user agent string or run this code in a browser environment. ',
    );
  }
  if (userAgent.match(/Android/i)) {
    return 'Android';
  }
  if (userAgent.match(/BlackBerry/i)) {
    return 'BlackBerry';
  }
  if (userAgent.match(/iPhone/i)) {
    return 'iPhone';
  }
  if (userAgent.match(/iPad/i)) {
    return 'iPad';
  }
  if (userAgent.match(/iPod/i)) {
    return 'iPod';
  }
  if (userAgent.match(/Opera Mini/i)) {
    return 'Opera Mini';
  }
  if (userAgent.match(/IEMobile/i)) {
    return 'IEMobile';
  }
  if (userAgent.match(/WPDesktop/i)) {
    return 'WPDesktop';
  }
  return false;
};

/**
 * Checks if the user agent corresponds to a mobile device.
 * @param userAgent - The user agent string.
 * @returns A boolean indicating whether the user agent corresponds to a mobile device.
 *
 * @category Browser
 */
export const isMobile = (userAgent?: string): boolean => !!_isMobile(userAgent);

/**
 * True if the user agent matches: Android.
 *
 * @category Browser
 */
export const isAndroid = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'Android';

/**
 * True if the user agent matches: BlackBerry.
 *
 * @category Browser
 */
export const isBlackBerry = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'BlackBerry';

/**
 * True if the user agent matches: IOS.
 *
 * @category Browser
 */
export const isIOS = (userAgent?: string): boolean =>
  ['iPhone', 'iPad', 'iPod'].includes(_isMobile(userAgent) as string);

/**
 * True if the user agent matches: IPhone.
 *
 * @category Browser
 */
export const isIPhone = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'iPhone';

/**
 * True if the user agent matches: IPad.
 *
 * @category Browser
 */
export const isIPad = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'iPad';

/**
 * True if the user agent matches: IPod.
 *
 * @category Browser
 */
export const isIPod = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'iPod';

/**
 * True if the user agent matches: OperaMini.
 *
 * @category Browser
 */
export const isOperaMini = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'Opera Mini';

/**
 * True if the user agent matches: IEMobile.
 *
 * @category Browser
 */
export const isIEMobile = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'IEMobile';

/**
 * True if the user agent matches: WPDesktop.
 *
 * @category Browser
 */
export const isWPDesktop = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'WPDesktop';

/**
 * Checks if the device is a desktop based on the user agent.
 * @param userAgent - The user agent string of the device.
 * @returns A boolean value indicating whether the device is a desktop.
 *
 * @category Browser
 */
export const isDesktop = (userAgent?: string): boolean => {
  const ua = userAgent || browserUserAgent();
  if (!ua) {
    return false;
  }
  return _isMobile(ua) === false;
};

/**
 * Gets the type of the mobile device based on the user agent.
 * @param userAgent - The user agent string.
 * @returns The type of the mobile device or undefined if it is not a mobile device.
 *
 * @category Browser
 */
export const getMobileDeviceType = (
  userAgent?: string,
): MobileDevice | undefined => {
  const mobileDevice = _isMobile(userAgent);
  return mobileDevice ? mobileDevice : undefined;
};

/**
 * Retrieves device information: `isMobile`, `isDesktop`, `devicePixelRatio`, and the
 * non-function properties of `location`, `history`, `navigator` and `screen`.
 * Outside a browser only `isMobile: false` and `isDesktop: false` are returned.
 * @returns An object containing device information.
 *
 * @category Browser
 */
export const getDeviceInfo = (): {
  isMobile: boolean;
  isDesktop: boolean;
  devicePixelRatio?: number;
} & Partial<RemoveFunctions<typeof navigator>> &
  Partial<RemoveFunctions<typeof screen>> &
  Partial<RemoveFunctions<typeof history>> &
  Partial<RemoveFunctions<typeof location>> => {
  if (typeof window === 'undefined') {
    return { isMobile: false, isDesktop: false };
  }
  const userAgent = navigator.userAgent;
  // Spread would copy nothing from navigator/screen/history: their properties are prototype getters.
  return {
    ...removeFunctions(location),
    ...removeFunctions(history),
    ...removeFunctions(navigator),
    ...removeFunctions(screen),
    isMobile: isMobile(userAgent),
    isDesktop: isDesktop(userAgent),
    devicePixelRatio: window.devicePixelRatio,
  };
};
