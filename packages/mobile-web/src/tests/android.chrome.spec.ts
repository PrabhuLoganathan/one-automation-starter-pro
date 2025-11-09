import { test, expect } from '@playwright/test';
import { withAndroidChrome } from '../utils/android';

test('@android-real android real device – open site and check title', async () => {
  await withAndroidChrome(async ({ page }) => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle(/Example Domain/);
  });
});
