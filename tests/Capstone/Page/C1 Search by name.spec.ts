import {test, expect } from '@playwright/test'
import { SearchPage } from './C1 Search by name'
test('search for pliers returns only products with pliers in the name', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.goto();
  await searchPage.search('pliers');

  await searchPage.expectResultsSummary(4, 'pliers');
  await searchPage.expectAllProductsContain('pliers');
});
 

  