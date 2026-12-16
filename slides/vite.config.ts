import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the built deck works from any folder or sub-path, fully offline.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
  },
  server: { port: 5173 },
});
