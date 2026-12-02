---
'only-utils': patch
---

Fix the published package:

- `require('only-utils')` returned an empty object: the CommonJS build is now `dist/only-utils.umd.cjs` (the package is `"type": "module"`, so the `.js` file loaded as ESM).
- `toUrl` / `isUrlValid` always failed in the ESM build (`require('url')`); they use the global `URL` now.
- `asyncForEach` threw `TypeError` on every call (unbound `Promise.all`).
