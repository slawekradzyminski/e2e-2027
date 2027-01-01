import { defineConfig } from 'e2e';
import { web } from '@e2e-dev/web';
import { APP_BASE_URL } from './test-config';

/**
 * See https://e2e.com/docs/reference/config.
 */
export default defineConfig({
  tests: 'tests/**/*.spec.ts',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Reporter to use. See https://e2e.com/docs/reference/reporters */
  reporters: ['list'],
  targets: [
    {
      name: 'chromium',
      engine: web({
        browser: 'chromium',
        /* Relative paths in `screen.navigate('/')` and `request.get('/')` resolve against this URL. */
        app: { url: APP_BASE_URL },
      }),
    },
  ],
});
