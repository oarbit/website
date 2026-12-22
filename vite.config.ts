/// <reference types="vitest/config" />
import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';

import { ROUTE_PATHS } from './src/platform/constants/RoutePaths.ts';

/**
 * GitHub Pages serves a static tree, so a reader opening /solutions directly
 * would get a 404 and the router would never run. Giving every route its own
 * copy of the shell means each address answers with a real 200 and the router
 * reads the path it was actually opened at.
 */
const createRoutePages = (outDir: string): Plugin => ({
  closeBundle: () => {
    const shell = resolve(import.meta.dirname, outDir, 'index.html');

    Object.values(ROUTE_PATHS)
      .filter((path) => path !== ROUTE_PATHS.home)
      .forEach((path) => {
        const directory = resolve(import.meta.dirname, outDir, path.replace(/^\//, ''));

        mkdirSync(directory, { recursive: true });
        copyFileSync(shell, resolve(directory, 'index.html'));
      });
  },
  name: 'oarbit:create-route-pages',
});

export default defineConfig(({ mode }) => {
  const { VITE_BASE_URL } = loadEnv(mode, import.meta.dirname, 'VITE_');
  const outDir = 'dist';

  return {
    base: VITE_BASE_URL || '/',
    build: {
      /*
       * The logo files are served as files, not inlined into the bundle: the
       * brand page offers every one of them as a download, and a reader who
       * takes one should get the SVG rather than a data URI.
       */
      assetsInlineLimit: 0,
      emptyOutDir: true,
      outDir,
      sourcemap: true,
    },
    plugins: [react(), createRoutePages(outDir)],
    publicDir: 'public',
    resolve: {
      alias: {
        '@': resolve(import.meta.dirname, 'src'),
      },
    },
    server: {
      host: true,
      port: 8080,
      strictPort: false,
    },
    test: {
      environment: 'jsdom',
      globals: false,
    },
  };
});
