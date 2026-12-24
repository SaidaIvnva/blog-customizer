import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { checker } from 'vite-plugin-checker';
import sassDts from 'vite-plugin-sass-dts';
import tsconfigPaths from 'vite-tsconfig-paths';

import type { SassPreprocessorOptions } from 'vite';

// vite-plugin-sass-dts uses this option to select the modern Sass API.
const scssOptions: SassPreprocessorOptions & { api: 'modern-compiler' } = {
  api: 'modern-compiler',
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    checker({
      typescript: true,
    }),
    react(),
    sassDts({
      enabledMode: ['development'],
      esmExport: true,
    }),
    tsconfigPaths(),
  ],
  base: '',
  css: {
    modules: {
      // Keep the module suffix in class names used by the starter kit's tests.
      generateScopedName: '[name]__[local]_[hash:base64:5]',
    },
    preprocessorOptions: {
      scss: scssOptions,
    },
  },
  server: {
    open: true,
  },
});
