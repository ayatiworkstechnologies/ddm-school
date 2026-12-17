import { defineConfig } from '@playwright/test';

/**
 * Runs against the production build: `npm run build`, then `npm run test:responsive`.
 * Responsive tests are skipped unless RUN_RESPONSIVE is set; the server only starts when they run.
 */
export default defineConfig({
  testDir: './tests',
  timeout: 180_000,
  fullyParallel: true,
  workers: 3,
  reporter: 'list',
  use: { baseURL: 'http://localhost:3187', channel: 'chrome' },
  webServer: process.env.RUN_RESPONSIVE
    ? { command: 'npx next start -p 3187', url: 'http://localhost:3187' }
    : undefined,
});
