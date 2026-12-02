import { defineConfig, devices } from '@playwright/test';

const PORT = 4321;
const CROSS_BROWSER = /cross-browser\.spec\.ts/;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  timeout: 45_000,
  expect: { timeout: 8_000 },
  retries: 1,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    viewport: { width: 1366, height: 900 },
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1366, height: 900 },
        permissions: ['clipboard-read', 'clipboard-write'],
        launchOptions: { args: ['--disable-gpu'] },
      },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      testMatch: CROSS_BROWSER,
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      testMatch: CROSS_BROWSER,
    },
    {
      name: 'mobile-chrome',
      use: {
        ...devices['Pixel 7'],
        permissions: ['clipboard-read', 'clipboard-write'],
        launchOptions: { args: ['--disable-gpu'] },
      },
      testMatch: CROSS_BROWSER,
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 14'] },
      testMatch: CROSS_BROWSER,
    },
  ],
  webServer: {
    command: `node scripts/serve-dist.mjs ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
