import { test as base, expect } from '@playwright/test';

const PRODUCTS = [
  { id: 1, title: 'Backpack', price: 10.5, image: 'https://fakestoreapi.com/img/1.png' },
  { id: 2, title: 'T-Shirt', price: 20, image: 'https://fakestoreapi.com/img/2.png' },
];

// Every test gets a mocked API, so results don't depend on fakestoreapi.com being up.
export const test = base.extend({
  page: async ({ page }, u) => {
    await page.route('https://fakestoreapi.com/**', (route) => {
      const { pathname } = new URL(route.request().url());
      if (pathname === '/products') return route.fulfill({ json: PRODUCTS });
      const product = PRODUCTS.find((p) => pathname === `/products/${p.id}`);
      return product ? route.fulfill({ json: product }) : route.fulfill({ status: 404 });
    });
    await page.goto('/');
    await u(page);
  },
});

export { expect };
