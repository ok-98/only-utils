# only-utils

## 2.0.0

### Major Changes

- aa22e78: Require `only-types` >= 2.0.0 (peer dependency). `removeFunctions` / `removeObjects` now return types with the removed keys dropped instead of typed `never`, following `only-types` 2.0.

### Patch Changes

- 5884d65: Fix the published package:

  - `require('only-utils')` returned an empty object: the CommonJS build is now `dist/only-utils.umd.cjs` (the package is `"type": "module"`, so the `.js` file loaded as ESM).
  - `toUrl` / `isUrlValid` always failed in the ESM build (`require('url')`); they use the global `URL` now.
  - `asyncForEach` threw `TypeError` on every call (unbound `Promise.all`).

## 1.0.0

### Major Changes

- First major release

## 0.6.2

### Patch Changes

- fixed type imports

## 0.6.0

### Minor Changes

- jsr release

## 0.5.0

### Minor Changes

- removed reexported only-types

## 0.4.18

### Patch Changes

- added jsr compatibility
- extracted types to only-types

## 0.4.16

### Patch Changes

- fs fix

## 0.4.15

### Patch Changes

- minor updates

## 0.4.14

### Patch Changes

- update overrides

## 0.4.13

### Patch Changes

- update dependencies

## 0.4.11

### Patch Changes

- size optimization

## 0.4.9

### Patch Changes

- added some number utils
- object utils for removing functions of object or leaving only functions in object
- added array for each utils
- added device utils

## 0.4.8

### Patch Changes

- minimized bundle size

## 0.4.7

### Patch Changes

- fixed type issue

## 0.4.6

### Patch Changes

- extracted optional to better-optional library

## 0.4.5

### Patch Changes

- fixed file-utils
- updated boolchain

## 0.4.3

### Patch Changes

- added url util for checking if url is valid
- added file utils

## 0.4.2

### Patch Changes

- package json type fix

## 0.4.0

### Minor Changes

- changed to nodenext

## 0.3.6

### Patch Changes

- extracted boolean chaining functions to boolchain: <https://github.com/kacper-olszanski/boolchain.js>

## 0.3.5

### Patch Changes

- added "flatMap" to optional
- f0d5f64: added date-utils
- bool bugfixes
- 5d7ba68: added boolean function utils
- f0d5f64: added DeepReadonly

## 0.3.2

### Patch Changes

- added css types

## 0.3.1

### Patch Changes

- dynamic import for url

## 0.3.0

### Minor Changes

- e0bd5dd: removed lodash-es peer dependency

## 0.1.6

### Patch Changes

- added CtorParamType ParamTypes, optional- and requiredkeys, instancetype, mutable, prettify
- added ArrayElement, SetLike, RecursiveArray, NonEmptyArray
- added optional like in java

## 0.1.5

### Patch Changes

- a402453: added tsdoc and some tests
- ba4b7ac: added identity function
- 9c2d827: moved license

## 0.1.3

### Patch Changes

- f000b65: minor adjustments
- 1c67bd7: change to gh packages

## 0.1.2

### Patch Changes

- 11651ee: adjusted info

## 0.1.1

### Patch Changes

- 0afe43f: added license
- e085ff5: renamed exports
- 6bcbffd: added empty arrow function
- 4e7844d: renamed some utils

## 0.1.0

### Minor Changes

- bba4e35: string, object, function, number, etc utils
- 3caef80: added url-utils

### Patch Changes

- bba4e35: improved treeshakability

## 0.0.1

### Patch Changes

- initial version
