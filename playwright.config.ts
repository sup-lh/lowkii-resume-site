import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './qa',
  testMatch: /.*\.spec\.ts/,
  timeout: 90_000,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4177',
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    headless: true,
  },
  webServer: {
    command: 'npx vite --host 127.0.0.1 --port 4177 --strictPort',
    url: 'http://127.0.0.1:4177',
    reuseExistingServer: !process.env.CI,
    timeout: 20_000,
  },
})
