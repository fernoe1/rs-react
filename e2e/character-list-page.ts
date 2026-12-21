import { type Page } from '@playwright/test';

export class CharacterListPage {
  constructor(private readonly page: Page) {}

  readonly searchInput = () => this.page.getByLabel('Search characters');

  readonly results = () => this.page.getByRole('list').getByRole('link');

  readonly emptyMessage = () => this.page.getByText('No characters found.');

  readonly pageStatus = () => this.page.getByText(/^Page \d+ of \d+$/u);

  readonly previousButton = () => this.page.getByRole('button', { name: 'Previous' });

  readonly nextButton = () => this.page.getByRole('button', { name: 'Next' });

  async goto() {
    await this.page.goto('/');
  }

  async search(term: string) {
    await this.searchInput().fill(term);

    await this.page.getByRole('button', { name: 'Search' }).click();
  }

  async open(name: string) {
    await this.results().filter({ hasText: name }).click();
  }
}
