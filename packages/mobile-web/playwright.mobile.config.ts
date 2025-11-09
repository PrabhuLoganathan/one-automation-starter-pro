import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './src/tests',
  timeout: 90_000,
  reporter: [['list']],
  projects: [
    // iOS mobile web via WebKit emulation on macOS
    { name: 'ios-webkit-emulation', use: { ...devices['iPhone 14 Pro'] } }
  ]
});
