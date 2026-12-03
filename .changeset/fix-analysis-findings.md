---
'only-utils': major
---

Breaking:

- Peer dependency `boolchain` now requires `>=1.0.0` (and `better-optional` `>=1.2.2`).
- `areEqual` compares Date, Map, Set and RegExp by content and requires matching types: `[]` no longer equals `{}`, and different Dates or Maps are no longer equal.
- `tryCatchOrUndefinedAsync` returns the wrapper function directly instead of a Promise of it.
- `hasBetween` includes both ends by default, as documented (it excluded the upper end).
- `retry` always makes at least one attempt (`retry(0, fn)` calls `fn` once) and the thrown error carries the last failure as `cause`.
- `isEven` / `isOdd` return `false` for fractions, `NaN` and infinities.
- `isPromise` also recognises thenables.
- `filterNullishArray` / `filterNullishSet` / `filterNullishMap` return types exclude nullish values; `asyncForEach(..., 'allSettled')` is typed as `PromiseSettledResult<void>[]`.

Fixes:

- Browser utils (`getCssVarValue`, `getComputedValue`, device detection) no longer throw `ReferenceError` outside a browser; `getDeviceInfo` now includes navigator, screen and history properties and returns `{ isMobile: false, isDesktop: false }` outside a browser.
- `hasApproximately` is exported under its correct name (`hasApproximatly` kept as a deprecated alias).
- `alwaysTrue` / `alwaysFalse` accept any arguments, so they type-check as callbacks.
