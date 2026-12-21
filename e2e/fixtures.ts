import { type Page } from '@playwright/test';

const rick = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  gender: 'Male',
  image: 'https://example.com/rick.svg',
};

const morty = { ...rick, id: 2, name: 'Morty Smith', image: 'https://example.com/morty.svg' };

export async function mockApi(page: Page) {
  await page.route('https://example.com/*.svg', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>',
    }),
  );

  await page.route(/rickandmortyapi\.com\/api\/character/u, (route) => {
    const url = new URL(route.request().url());

    if (url.pathname.endsWith('/character/1')) {
      return route.fulfill({ json: rick });
    }

    const name = url.searchParams.get('name')?.toLowerCase();
    const pageNumber = Number(url.searchParams.get('page'));
    const results = name
      ? [rick, morty].filter((character) => character.name.toLowerCase().includes(name))
      : [pageNumber === 2 ? morty : rick];

    if (results.length === 0) {
      return route.fulfill({ status: 404, json: { error: 'There is nothing here' } });
    }

    const pages = name ? 1 : 2;

    return route.fulfill({
      json: { info: { count: pages, pages, next: null, prev: null }, results },
    });
  });
}
