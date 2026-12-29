import { expect, test } from './fixtures';

test('theme toggle', async ({ page }) => {
  const header = page.getByRole('banner');
  const toggle = page.getByRole('button', { name: 'Theme' });

  await expect(header).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await toggle.click();
  await expect(header).toHaveCSS('background-color', 'rgb(34, 34, 34)');
  await toggle.click();
  await expect(header).toHaveCSS('background-color', 'rgb(255, 255, 255)');
});
