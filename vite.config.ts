import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    build: {
      emptyOutDir: true,
      outDir: 'dist',
      sourcemap: true,
    },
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
  };
});
