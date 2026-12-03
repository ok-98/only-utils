---
'only-utils': patch
---

`better-optional` and `boolchain` are no longer installed as dependencies: the build bundles them. They stay peers (with `only-types`) for the type declarations. Drop the unused `only-sort` dependency.
