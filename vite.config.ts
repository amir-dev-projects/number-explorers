import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const fileEnv = loadEnv(mode, '.', '');
  const runtimeEnv = (globalThis as {
    process?: { env?: Record<string, string | undefined> };
  }).process?.env;

  return {
    plugins: [react()],
    // Cloudflare build variables take priority; retain the GitHub Pages default.
    base: runtimeEnv?.BASE_PATH || fileEnv.BASE_PATH || '/number-explorers/',
  };
});
