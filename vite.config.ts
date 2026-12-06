import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Keep the GitHub Pages path by default; Cloudflare can override BASE_PATH.
  base: process.env.BASE_PATH || '/number-explorers/',
});
