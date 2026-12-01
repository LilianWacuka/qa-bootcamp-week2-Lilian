import { test, expect } from "@playwright/test";

// Written by an AI agent (Codex + Playwright MCP) after exploring the site, then reviewed and tightened
test("adding one product to the cart updates the cart count", async ({ page }) => {
  // "/" resolves against baseURL (TOOLSHOP_URL) from playwright.config.ts
  await page.goto("/");

  // Pliers is an in-stock product on the home page; match its card heading exactly,
  // so a product such as "Pliers Set" can't be picked by mistake
  await page.getByRole("heading", { name: "Pliers", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Pliers", level: 1 })).toBeVisible();

  await page.getByRole("button", { name: "Add to cart" }).click();

  // The cart badge next to the cart icon shows exactly 1 (not "10" or "11")
  await expect(page.locator('[data-test="cart-quantity"]')).toHaveText("1");
});
