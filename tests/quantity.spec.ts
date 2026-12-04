
import { test, expect } from '@playwright/test';
import { AddQuantity } from '../src/Pages/quantity';

test('shopper can increase, reduce quantity and add product to cart', async ({ page }) => {
    const addQuantity = new AddQuantity(page);

    // Open the product page
    await addQuantity.goto();

    // Verify the initial quantity
    await expect(addQuantity.quantity).toHaveValue('1');

    // Increase quantity
    await addQuantity.increaseQuantity();
    await expect(addQuantity.quantity).toHaveValue('2');

    // Reduce quantity
    await addQuantity.decreaseQuantity();
    await expect(addQuantity.quantity).toHaveValue('1');

    // Add product to cart
    await addQuantity.addToCart();

    // Verify the confirmation message
    await expect(addQuantity.confirmationMessage).toBeVisible();
});
