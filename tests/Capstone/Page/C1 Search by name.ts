import { Page, Locator, expect } from '@playwright/test';

export class SearchPage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.getByRole("textbox");
    this.searchButton = page.getByRole("button", { name: "Search" });
    this.productNames = page.locator('[data-test="product-name"]');
  }

  async goto() {
    await this.page.goto("https://practicesoftwaretesting.com/");
  }

  async search(term: string) {
    await this.searchBox.fill(term);
    await this.searchButton.click();
  }

  async expectAllProductsContain(term: string) {
    await expect(this.productNames.first()).toBeVisible();

    const names = await this.productNames.allTextContents();

    for (const name of names) {
      expect(name.toLowerCase()).toContain(term.toLowerCase());
    }
  }

  // async expectResultsSummary(term: string) {
  //   const actualCount = await this.productNames.count();
  //   await expect(
  //     this.page.getByText(`${actualCount} products found for '${term}'`),
  //   ).toBeVisible();
  // }

  // async expectResultsSummary(count: number, term: string) {
  //   await expect(
  //     this.page.getByText(`${count} products found for '${term}'`),
  //   ).toBeVisible();
  // }
};
