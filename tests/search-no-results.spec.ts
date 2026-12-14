import { test, expect } from '@playwright/test';

test('search for a term that matches nothing shows a no-results message and no products', async ({ page }) => {
  // "/" resolves against baseURL (TOOLSHOP_URL) from playwright.config.ts
  await page.goto('/');

  // Each product card's name has data-test="product-name" (any other h5 on the page is ignored).
  // Wait until the list has loaded, otherwise "no products" below could pass on an empty page
  const productNames = page.locator('[data-test="product-name"]');
  await expect(productNames.first()).toBeVisible();

  // A term no product name contains
  const term = 'zzqqxx';
  await page.getByRole('textbox', { name: 'Search' }).fill(term);
  await page.getByRole('button', { name: 'Search' }).click();

  // The page confirms which term was searched and that nothing matched
  await expect(page.locator('[data-test="search-caption"]')).toHaveText(`Searched for: ${term}`);
  await expect(page.locator('[data-test="no-results"]')).toHaveText('There are no products found.');

  // No product cards are left on the page
  await expect(productNames).toHaveCount(0);
});
