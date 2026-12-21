import { type Page } from '@playwright/test';

export class CharacterDetailPanel {
  constructor(private readonly page: Page) {}

  readonly root = () => this.page.locator('.character-detail');

  readonly heading = () => this.root().getByRole('heading', { level: 2 });

  async close() {
    await this.root().getByRole('link', { name: 'Close' }).click();
  }
}
