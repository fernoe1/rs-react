import { expect, test } from '@playwright/test';
import { mockApi } from './fixtures';
import { CharacterDetailPanel } from './character-detail-panel';
import { CharacterListPage } from './character-list-page';
import { NotFoundPage } from './not-found-page';

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});

test('paginates the list', async ({ page }) => {
  const list = new CharacterListPage(page);
  await list.goto();

  await expect(list.pageStatus()).toHaveText('Page 1 of 2');
  await expect(list.previousButton()).toBeDisabled();

  await list.nextButton().click();

  await expect(page).toHaveURL(/page=2/u);
  await expect(list.results()).toHaveText(['Morty Smith']);
  await expect(list.nextButton()).toBeDisabled();

  await list.previousButton().click();

  await expect(list.results()).toHaveText(['Rick Sanchez']);
});

test('opens and closes a detail view', async ({ page }) => {
  const list = new CharacterListPage(page);
  const detail = new CharacterDetailPanel(page);
  await list.goto();
  await expect(page).toHaveURL(/page=1/u);

  await list.open('Rick Sanchez');

  await expect(page).toHaveURL(/\/character\/1\?page=1/u);
  await expect(detail.heading()).toHaveText('Rick Sanchez');
  await expect(detail.root()).toContainText('Alive');
  await expect(detail.root()).toContainText('Male');

  await detail.close();

  await expect(detail.root()).toBeHidden();
  await expect(page).toHaveURL(/\/\?page=1/u);
});

test('searches by name', async ({ page }) => {
  const list = new CharacterListPage(page);
  await list.goto();

  await list.search('Morty');

  await expect(page).toHaveURL(/search=Morty/u);
  await expect(list.results()).toHaveText(['Morty Smith']);
  await expect(list.pageStatus()).toHaveText('Page 1 of 1');
});

test('shows an empty state when nothing matches', async ({ page }) => {
  const list = new CharacterListPage(page);
  await list.goto();

  await list.search('nobody');

  await expect(list.emptyMessage()).toBeVisible();
  await expect(list.results()).toHaveCount(0);
});

test('shows a 404 page and links back to the list', async ({ page }) => {
  const notFound = new NotFoundPage(page);
  const list = new CharacterListPage(page);
  await notFound.goto();

  await expect(notFound.heading()).toBeVisible();

  await notFound.goBack();

  await expect(list.results()).toHaveText(['Rick Sanchez']);
});
