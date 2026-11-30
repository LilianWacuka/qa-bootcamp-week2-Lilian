import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'url';
import path from 'path';

test('unfixed save drill', async ({ page }) => {

  const filePath = path.join(__dirname, 'index.html');
  const fileUrl = pathToFileURL(filePath).href;

  await page.goto(fileUrl);

  await page.locator('#save').click();

  // changed the fixed wait now it can save
await expect(page.locator('#status')).toHaveText('Saved');
});