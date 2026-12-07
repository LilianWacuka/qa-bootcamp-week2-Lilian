<<<<<<< HEAD

import { Page, Locator } from '@playwright/test';

export class AddQuantity {
    readonly page: Page;
    readonly quantity: Locator;
    readonly increaseButton: Locator;
    readonly decreaseButton: Locator;
    readonly addToCartButton: Locator;
    readonly confirmationMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        this.quantity = page.locator('[data-test="quantity"]');
        this.increaseButton = page.locator('[data-test="increase-quantity"]');
        this.decreaseButton = page.locator('[data-test="decrease-quantity"]');
        this.addToCartButton = page.locator('[data-test="add-to-cart"]');
        this.confirmationMessage = page.getByRole('alert', {
            name: 'Product added to shopping'
        });
    }

    async goto() {
        await this.page.goto('https://practicesoftwaretesting.com/product/1');
    }

    async increaseQuantity() {
        await this.increaseButton.click();
    }

    async decreaseQuantity() {
        await this.decreaseButton.click();
    }

    async addToCart() {
        await this.addToCartButton.click();
    }
=======
import { Page, Locator, expect } from "@playwright/test";

export class AddQuantity {
  readonly page: Page;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly cartLink: Locator;
  readonly cartQuantity: Locator;

  constructor(page: Page) {
    this.page = page;
    this.quantityInput = page.locator('[data-test="quantity"]');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.cartLink = page.locator('[data-test="nav-cart"]');
    this.cartQuantity = page.locator('[data-test="product-quantity"]');
  }

  async goto() {
    await this.page.goto("https://practicesoftwaretesting.com/");
    await this.page.locator('[data-test^="product-"]').first().click();
  }

  async addQuantityToCart(quantity: number) {
    await expect(this.quantityInput).toBeVisible();
    await this.quantityInput.fill(String(quantity));
    await this.addToCartButton.click();
  }

  async openCart() {
    await this.cartLink.click();
  }
>>>>>>> main
}
