import { test, expect } from '@playwright/test';

test('search for a term that matches nothing shows a no-results message and no products', async ({ page }) => {
  // "/" resolves against baseURL (TOOLSHOP_URL) from playwright.config.ts
  await page.goto('/');

  // Product names are level-5 headings on each card; wait until the list has loaded,
  // otherwise "no cards" below could pass just because the page was still empty
  const productNames = page.getByRole('heading', { level: 5 });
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
