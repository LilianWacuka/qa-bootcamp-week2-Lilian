
import { Page, Locator, expect } from '@playwright/test';

export class AddQuantity {
    readonly page: Page;
    readonly quantityInput: Locator;
    readonly addtoCartButton: Locator;
    readonly cartLink: Locator;
    readonly cartQuantity: Locator;
    

    constructor(page: Page) {
        this.page = page;
        this.quantityInput = page.locator('[data-test="quantity]')
        this.cartQuantity = page.locator('[data-test="increase-quantity"]');
        this.addtoCartButton =page.locator('data-test="add-to-cart')
        this.cartLink =page.locator('locatordata-test="nav-cart')

        
    }

    async addQuantityToCart(quantity: number) {
        await this.page.goto('https://practicesoftwaretesting.com/product/1');

        await expect(this.quantityInput).toBeVisible()
        await this.quantityInput.fill(String(quantity))
    }

                       
}
