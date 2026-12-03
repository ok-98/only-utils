import { describe, expect, it, vi } from 'vitest';
import {
  getDeviceInfo,
  getMobileDeviceType,
  isDesktop,
  isIOS,
  isMobile,
} from './device-utils.ts';

const IPHONE =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15';
const ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36';
const DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';

describe('device detection from a user agent', () => {
  it('detects mobile devices', () => {
    expect(getMobileDeviceType(IPHONE)).toBe('iPhone');
    expect(getMobileDeviceType(ANDROID)).toBe('Android');
    expect(isIOS(IPHONE)).toBe(true);
    expect(isMobile(DESKTOP)).toBe(false);
    expect(isDesktop(DESKTOP)).toBe(true);
  });
});

describe('getDeviceInfo', () => {
  it('does not throw outside a browser', () => {
    expect(getDeviceInfo()).toEqual({ isMobile: false, isDesktop: false });
  });
});

describe('getDeviceInfo in a browser', () => {
  it('copies properties that live on the prototype', () => {
    class FakeNavigator {
      get userAgent() {
        return IPHONE;
      }
      get language() {
        return 'en';
      }
      sendBeacon() {}
    }
    class FakeScreen {
      get width() {
        return 390;
      }
    }
    // Real DOM getters are enumerable; class getters are not.
    for (const C of [FakeNavigator, FakeScreen]) {
      for (const key of Object.getOwnPropertyNames(C.prototype)) {
        if (key !== 'constructor') {
          Object.defineProperty(C.prototype, key, {
            ...Object.getOwnPropertyDescriptor(C.prototype, key),
            enumerable: true,
          });
        }
      }
    }
    vi.stubGlobal('window', { devicePixelRatio: 3 });
    vi.stubGlobal('navigator', new FakeNavigator());
    vi.stubGlobal('screen', new FakeScreen());
    vi.stubGlobal('location', { href: 'https://example.com/' });
    vi.stubGlobal('history', { length: 1 });
    try {
      const info = getDeviceInfo();
      expect(info).toMatchObject({
        isMobile: true,
        isDesktop: false,
        devicePixelRatio: 3,
        userAgent: IPHONE,
        language: 'en',
        width: 390,
        href: 'https://example.com/',
      });
      expect(info).not.toHaveProperty('sendBeacon');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
