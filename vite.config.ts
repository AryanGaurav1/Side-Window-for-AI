import { defineConfig } from 'vitest/config';

// Content scripts cannot import separate chunks, so each entry builds standalone as IIFE.
export default defineConfig(({ mode }) => {
  const isWorker = mode === 'worker';
  const isPopup = mode === 'popup';
  const isContent = !isWorker && !isPopup;

  return {
    publicDir: isContent ? 'public' : false,
    build: {
      outDir: 'dist',
      emptyOutDir: isContent,
      target: 'chrome120',
      minify: false,
      rollupOptions: {
        input: isWorker ? 'src/worker/index.ts' : isPopup ? 'src/popup/index.ts' : 'src/content/index.ts',
        output: {
          format: 'iife',
          entryFileNames: isWorker ? 'worker.js' : isPopup ? 'popup.js' : 'content.js',
        },
      },
    },
    test: {
      environment: 'jsdom',
      include: ['tests/**/*.test.ts'],
    },
  };
});
