// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv'; // Used for the shared credentials
dotenv.config();             // Used for the shared credentials

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* baseURL is the test website */
    baseURL: 'https://playwright.ddev.site/',
    /* DEFAULT BROWSER SIZE (viewport) */
    viewport: { width: 1280, height: 720 },
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          slowMo: 1000,                    // DELAY BETWEEN ACTIONS in milliseconds
          args: [                          // OPENS BROWSER IN MY 3RD SCREEN
            '--window-position=2432,136',  // OPENS IN THE MIDDLE (Viewport 1280x720)
          ]
        }
      },
    },
  ],
});