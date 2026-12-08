import { test, expect } from "@playwright/test";
import { SearchPage } from "./C1 Search by name";

test("search returns matching products", async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.goto();

  const searchResponse = page.waitForResponse((res) =>
    res.url().includes("/products/search"),
  );
  await searchPage.search("pliers");
  await searchResponse;

  await expect(searchPage.productNames.first()).toContainText(/pliers/i);

  const names = await searchPage.productNames.allTextContents();
  expect(names.length).toBeGreaterThan(0);

  for (const name of names) {
    expect(name.trim().toLowerCase()).toContain("pliers");
  }
});