import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    // Keep the GitHub Pages path by default; Cloudflare can override BASE_PATH.
    base: env.BASE_PATH || '/number-explorers/',
  };
});
