// Loads the built package the way consumers do (ESM import + CJS require) and
// checks a few exports actually work. Runs as part of `pnpm build`.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pkg = require('../package.json');
const esm = await import(new URL(`../${pkg.exports.import}`, import.meta.url));
const cjs = require(`../${pkg.exports.require}`);

for (const [name, lib] of [
  ['esm', esm],
  ['cjs', cjs],
]) {
  assert.ok(Object.keys(lib).length > 50, `${name}: exports missing`);
  assert.equal(
    lib.toUrl('https://example.com')?.href,
    'https://example.com/',
    `${name}: toUrl`,
  );
  assert.equal(lib.isUrlValid('not a url'), false, `${name}: isUrlValid`);
  await lib.asyncForEach([1], async () => {});
}
console.log('dist smoke test passed');
