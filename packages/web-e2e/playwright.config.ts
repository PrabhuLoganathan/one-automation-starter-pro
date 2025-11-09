import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './src/tests',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [['list'], ['allure-playwright']],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    baseURL: process.env.BASE_URL || 'https://playwright.dev',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile:Pixel7', use: { ...devices['Pixel 7'] } },
    { name: 'mobile:iPhone14Pro', use: { ...devices['iPhone 14 Pro'] } }
  ]
});
