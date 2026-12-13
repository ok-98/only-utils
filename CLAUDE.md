# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager: pnpm. Node >= 20 (`.nvmrc`: 22.13.1).

```sh
pnpm test                                  # vitest (watch mode)
pnpm vitest run                            # single run
pnpm vitest run lib/utils/nullish-utils    # single file
pnpm vitest run -t "isDefined"             # single test by name
pnpm lint / pnpm lint:fix                  # oxlint
pnpm build                                 # tsc typecheck + vite lib build -> dist/ + tooling/smoke-dist.mjs
pnpm treecheck                             # build + agadoo: verifies dist is tree-shakeable
pnpm docs:site                             # typedoc HTML -> temp/site (.github/workflows/docs.yml deploys it to GitHub Pages)
pnpm cs                                    # add a changeset (pnpm cs:version bumps version + CHANGELOG)
```

## Architecture

TypeScript utility library, published to npm as `only-utils`: Vite library build from `lib/only-utils.ts` to ES (`.js`) + UMD (`.umd.cjs` — must stay `.cjs`, the package is `"type": "module"`) in `dist/`, types bundled by `vite-plugin-dts`. `tooling/smoke-dist.mjs` imports and requires the built files after every build; vitest only tests the TS source, so dist-only breakage shows up there.

TypeScript 7 (`tsc` is native, no JS compiler API). Tools that need the JS API get TypeScript 6: `vite-plugin-dts` finds the `@typescript/typescript6` devDependency itself; typedoc gets it via the `readPackage` hook in `.pnpmfile.cjs`. Don't remove either. `tsconfig.json` sets `types: ["node"]` (TS 6+ no longer loads `@types/*` by default).

Release flow: `.github/workflows/release.yml` keeps a "Version Packages" PR from pending changesets; merging it makes the workflow push a `v<version>` tag; publish a GitHub release from that tag → workflow publishes to npm (trusted publishing, OIDC, no token). Prereleases go to npm dist-tag `next`. Don't rename the workflow file: the npm trusted publisher is bound to `release.yml`. `pnpm release` is the manual fallback.

Public API surface:

- `lib/only-utils.ts` re-exports `lib/utils/index.ts` (named exports + a default namespace object).
- `lib/utils/index.ts` uses **explicit named re-exports** per module — a new function is not public until added there (or to the sub-barrel, e.g. `collection-utils/index.ts`, `browser/index.ts`).
- It also re-exports sibling packages by the same author: `Optional` from `better-optional`, logic combinators (`and`, `or`, `not`, `chain`, …) from `boolchain`. Types come from `only-types`. Prefer these over reimplementing. None is a `dependency`: the build bundles their runtime code, so they are devDependencies + peers (the emitted `.d.ts` files import their types). `boolchain` itself depends on `only-utils`, so a regular dependency would make a cycle.
- `lib/generic-utils/` is **not** part of the public entry and is excluded from dts generation.

Conventions:

- Tests are colocated as `*.test.ts` next to source, importing from vitest explicitly.
- Relative imports carry an extension (`.ts` or `.js`; `allowImportingTsExtensions` + NodeNext resolution).
- `sideEffects: false` — modules must stay side-effect-free so `treecheck` passes.
- Each exported function has a JSDoc block; it feeds the generated docs.
- Prettier: single quotes, `endOfLine: 'auto'` (Windows checkouts are CRLF).

## Docs

`README.md` is hand-written. The API reference is built by typedoc from the JSDoc in `lib/` and published to https://ok-98.github.io/only-utils/; no generated docs are committed.
