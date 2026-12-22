import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 60000,
  use: {
    baseURL: 'http://localhost:4200',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'Android (Pixel 7)',
      use: { ...devices['Pixel 7'] }, // Usa Chromium automáticamente
    },
    {
      name: 'iPhone (iPhone 13)',
      use: { ...devices['iPhone 13'] }, // Usa WebKit (Safari) automáticamente
    },
  ],
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:4200',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
