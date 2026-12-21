import { type Page } from '@playwright/test';

export class NotFoundPage {
  constructor(private readonly page: Page) {}

  readonly heading = () => this.page.getByRole('heading', { name: '404 Page not found' });

  async goto() {
    await this.page.goto('/no-such-page');
  }

  async goBack() {
    await this.page.getByRole('link', { name: 'Back to characters' }).click();
  }
}
