# Product Quantity Feature

This document explains the product quantity page object and its Playwright test.

## What the feature does

The test checks that a shopper can set a product quantity to `2`, add the product
to the cart, and see that quantity in the cart.

## Page object: `src/Pages/quantity.ts`

The `AddQuantity` class keeps the page interactions and selectors together:

- `goto()` opens the shop homepage and selects the first product.
- `addQuantityToCart(quantity)` waits for the quantity field, fills in the
  requested number, and clicks the add-to-cart button.
- `openCart()` opens the cart.

The class also exposes locators for the quantity field, add-to-cart button, cart
link, and product quantity in the cart. The test uses the cart quantity locator
to check the result.

## Test: `tests/quantity.spec.ts`

The test creates an `AddQuantity` object using Playwright's `page` fixture. It
then opens a product, adds two units to the cart, opens the cart, and asserts
that the cart quantity field has the value `"2"`.

## Running the test

Run commands from the repository root. If dependencies or the Chromium browser
have not been installed yet, set them up first:

```bash
npm install
npx playwright install chromium
```

Run only the quantity test:

```bash
npx playwright test tests/quantity.spec.ts
```

Run it with the browser visible:

```bash
npx playwright test tests/quantity.spec.ts --headed
```

Run all configured tests:

```bash
npm test
```
