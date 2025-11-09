import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('homepage has title and header link', async ({ page, context }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.assertTitle();
  await home.getStartedLink.click();
});
