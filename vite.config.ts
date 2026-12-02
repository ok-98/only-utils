import { resolve } from 'path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

const name = 'only-utils';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    dts({
      include: ['lib'],
      exclude: ['**/*.test.ts', 'generic-utils/**/*.ts'],
      rollupConfig: {
        bundledPackages: [
          'boolchain',
          'better-optional',
          'only-types',
          'only-utils',
        ],
      },
    }),
  ],
  build: {
    lib: {
      name,
      entry: [resolve(import.meta.dirname, 'lib/only-utils.ts')],
      fileName: (format) =>
        // .cjs: package is "type": "module", so a .js UMD file would load as ESM.
        format === 'es' ? `${name}.js` : `${name}.${format}.cjs`,
    },
    rollupOptions: {
      external: ['fs', 'fs/promises'],
      output: {
        exports: 'named',
        name: 'onlyUtils',
      },
    },
  },
});
