import { defineConfig, devices } from '@playwright/test'

const origin = 'http://127.0.0.1:47761'

export default defineConfig({
  testDir: './tests/e2e',
  workers: 2,
  forbidOnly: Boolean(process.env.CI),
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: origin + '/individual_portfolio_/',
    trace: 'retain-on-failure',
    launchOptions: { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] },
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    command: 'npm run preview -- --port 47761',
    url: origin + '/individual_portfolio_/',
    timeout: 30_000,
  },
})
