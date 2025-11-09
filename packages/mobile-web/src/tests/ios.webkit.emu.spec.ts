import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('ios emulation – basic nav', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await expect(page).toHaveTitle(/Playwright/);
});
