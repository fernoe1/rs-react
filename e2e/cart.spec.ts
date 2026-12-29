import { expect, test } from './fixtures';

test('add to cart', async ({ page }) => {
  await page.getByRole('button', { name: 'Add Backpack' }).click();
  await page.getByRole('button', { name: 'Cart (1)' }).click();

  const drawer = page.getByRole('complementary');
  await expect(drawer).toBeInViewport();
  await expect(drawer.getByRole('heading', { name: 'Backpack' })).toBeVisible();
  await expect(drawer.getByRole('heading', { name: 'Total: $10.50' })).toBeVisible();

  await drawer.getByRole('button', { name: '×' }).click();
  await expect(drawer).not.toBeInViewport();
});

test('change quantity', async ({ page }) => {
  const add = page.getByRole('button', { name: 'Add Backpack' });
  const remove = page.getByRole('button', { name: 'Remove Backpack' });

  await add.click();
  await add.click();
  await expect(page.getByRole('button', { name: 'Cart (2)' })).toBeVisible();
  await expect(page.getByRole('complementary').getByText('Subtotal: $21.00')).toBeAttached();

  await remove.click();
  await expect(page.getByRole('button', { name: 'Cart (1)' })).toBeVisible();

  await remove.click();
  await expect(page.getByRole('button', { name: 'Cart (0)' })).toBeVisible();
  await expect(page.getByRole('complementary').getByText('Your cart is empty.')).toBeAttached();
});

test('cart persists across navigation and reload', async ({ page }) => {
  await page.getByRole('button', { name: 'Add T-Shirt' }).click();

  await page.goto('about:blank');
  await page.goBack();
  await expect(page.getByRole('button', { name: 'Cart (1)' })).toBeVisible();

  await page.reload();
  await expect(page.getByRole('button', { name: 'Cart (1)' })).toBeVisible();
});
