import { RemoveFunctions } from 'only-types';
import { removeFunctions } from '../object-utils.ts';

/**
 * Represents a mobile device.
 *
 * @example
 * ```ts
 * const device: MobileDevice = 'iPhone';
 * ```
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
 * Checks if the user agent is a mobile device (see {@link MobileDevice}).
 * iPads on iPadOS 13+ report a Mac user agent by default and are not detected.
 *
 * @param userAgent - The user agent string. Defaults to `navigator.userAgent`.
 * @returns `true` for a mobile device.
 * @throws {Error} If no `userAgent` is given and there is no `navigator`.
 *
 * @example
 * ```ts
 * isMobile('Mozilla/5.0 (Linux; Android 14)'); // true
 * isMobile('Mozilla/5.0 (Windows NT 10.0)'); // false
 * ```
 *
 * @category Browser
 */
export const isMobile = (userAgent?: string): boolean => !!_isMobile(userAgent);

/**
 * Checks if the user agent is an Android device.
 *
 * @param userAgent - The user agent string. Defaults to `navigator.userAgent`.
 * @returns `true` if it is an Android device.
 * @throws {Error} If no `userAgent` is given and there is no `navigator`.
 *
 * @example
 * ```ts
 * isAndroid('Mozilla/5.0 (Linux; Android 14)'); // true
 * isAndroid('Mozilla/5.0 (Windows NT 10.0)'); // false
 * ```
 *
 * @category Browser
 */
export const isAndroid = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'Android';

/**
 * Checks if the user agent is a BlackBerry.
 *
 * @param userAgent - The user agent string. Defaults to `navigator.userAgent`.
 * @returns `true` if it is a BlackBerry.
 * @throws {Error} If no `userAgent` is given and there is no `navigator`.
 *
 * @example
 * ```ts
 * isBlackBerry('BlackBerry9700/5.0'); // true
 * isBlackBerry('Mozilla/5.0 (Windows NT 10.0)'); // false
 * ```
 *
 * @category Browser
 */
export const isBlackBerry = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'BlackBerry';

/**
 * Checks if the user agent is an iPhone, iPad or iPod.
 *
 * @param userAgent - The user agent string. Defaults to `navigator.userAgent`.
 * @returns `true` if it is an iPhone, iPad or iPod.
 * @throws {Error} If no `userAgent` is given and there is no `navigator`.
 *
 * @example
 * ```ts
 * isIOS('Mozilla/5.0 (iPad; CPU OS 12_0)'); // true
 * isIOS('Mozilla/5.0 (Windows NT 10.0)'); // false
 * ```
 *
 * @category Browser
 */
export const isIOS = (userAgent?: string): boolean =>
  ['iPhone', 'iPad', 'iPod'].includes(_isMobile(userAgent) as string);

/**
 * Checks if the user agent is an iPhone.
 *
 * @param userAgent - The user agent string. Defaults to `navigator.userAgent`.
 * @returns `true` if it is an iPhone.
 * @throws {Error} If no `userAgent` is given and there is no `navigator`.
 *
 * @example
 * ```ts
 * isIPhone('Mozilla/5.0 (iPhone)'); // true
 * isIPhone('Mozilla/5.0 (Windows NT 10.0)'); // false
 * ```
 *
 * @category Browser
 */
export const isIPhone = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'iPhone';

/**
 * Checks if the user agent is an iPad.
 * iPads on iPadOS 13+ report a Mac user agent by default and are not detected.
 *
 * @param userAgent - The user agent string. Defaults to `navigator.userAgent`.
 * @returns `true` if it is an iPad.
 * @throws {Error} If no `userAgent` is given and there is no `navigator`.
 *
 * @example
 * ```ts
 * isIPad('Mozilla/5.0 (iPad)'); // true
 * isIPad('Mozilla/5.0 (Windows NT 10.0)'); // false
 * ```
 *
 * @category Browser
 */
export const isIPad = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'iPad';

/**
 * Checks if the user agent is an iPod.
 *
 * @param userAgent - The user agent string. Defaults to `navigator.userAgent`.
 * @returns `true` if it is an iPod.
 * @throws {Error} If no `userAgent` is given and there is no `navigator`.
 *
 * @example
 * ```ts
 * isIPod('Mozilla/5.0 (iPod touch)'); // true
 * isIPod('Mozilla/5.0 (Windows NT 10.0)'); // false
 * ```
 *
 * @category Browser
 */
export const isIPod = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'iPod';

/**
 * Checks if the user agent is Opera Mini.
 * Devices are matched first: Opera Mini on Android or iOS counts as that device, not Opera Mini.
 *
 * @param userAgent - The user agent string. Defaults to `navigator.userAgent`.
 * @returns `true` if it is Opera Mini.
 * @throws {Error} If no `userAgent` is given and there is no `navigator`.
 *
 * @example
 * ```ts
 * isOperaMini('Opera/9.80 (J2ME/MIDP; Opera Mini/9.80)'); // true
 * isOperaMini('Mozilla/5.0 (Windows NT 10.0)'); // false
 * ```
 *
 * @category Browser
 */
export const isOperaMini = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'Opera Mini';

/**
 * Checks if the user agent is IE Mobile.
 *
 * @param userAgent - The user agent string. Defaults to `navigator.userAgent`.
 * @returns `true` if it is IE Mobile.
 * @throws {Error} If no `userAgent` is given and there is no `navigator`.
 *
 * @example
 * ```ts
 * isIEMobile('Mozilla/5.0 (compatible; IEMobile/10.0)'); // true
 * isIEMobile('Mozilla/5.0 (Windows NT 10.0)'); // false
 * ```
 *
 * @category Browser
 */
export const isIEMobile = (userAgent?: string): boolean =>
  _isMobile(userAgent) === 'IEMobile';

/**
 * Checks if the user agent is Windows Phone in desktop mode.
 *
 * @param userAgent - The user agent string. Defaults to `navigator.userAgent`.
 * @returns `true` if it is Windows Phone in desktop mode.
 * @throws {Error} If no `userAgent` is given and there is no `navigator`.
 *
 * @example
 * ```ts
 * isWPDesktop('Mozilla/5.0 (compatible; WPDesktop)'); // true
 * isWPDesktop('Mozilla/5.0 (Windows NT 10.0)'); // false
 * ```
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
 * @example
 * ```ts
 * isDesktop('Mozilla/5.0 (Windows NT 10.0)'); // true
 * isDesktop('Mozilla/5.0 (iPhone)'); // false
 * ```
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
 * Gets the type of the mobile device. Only the first match counts, in the order listed in {@link MobileDevice}.
 *
 * @param userAgent - The user agent string. Defaults to `navigator.userAgent`.
 * @returns The device type, or `undefined` if it is not a mobile device.
 * @throws {Error} If no `userAgent` is given and there is no `navigator`.
 *
 * @example
 * ```ts
 * getMobileDeviceType('Mozilla/5.0 (iPhone)'); // 'iPhone'
 * getMobileDeviceType('Mozilla/5.0 (Windows NT 10.0)'); // undefined
 * ```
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
 * @example
 * ```ts
 * const { isMobile, devicePixelRatio } = getDeviceInfo();
 * ```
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
