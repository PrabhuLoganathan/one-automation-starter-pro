import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/');
  }

  get getStartedLink() {
    return this.page.getByRole('link', { name: 'Get started' });
  }

  async assertTitle() {
    await expect(this.page).toHaveTitle(/Playwright/);
  }
}
