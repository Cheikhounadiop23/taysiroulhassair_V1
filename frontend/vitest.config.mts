// Configuration de la suite Vitest : résolution des imports du projet, environnement DOM et fichier de préparation des tests.

import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'jsdom',
    // Start on the login page so the unauthorized handler does not try to
    // navigate, which jsdom does not implement.
    environmentOptions: { jsdom: { url: 'http://localhost:3000/admin/login' } },
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    // adminApi reads this at module scope, so it has to exist before import.
    env: { NEXT_PUBLIC_API_URL: 'http://api.test/api/v1' },
  },
});
