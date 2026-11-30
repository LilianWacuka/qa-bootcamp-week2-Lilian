import { test, expect } from "@playwright/test";
import { AddQuantity } from "../src/Pages/quantity";

test("shopper can increase, reduce quantity and add product to cart", async ({
  page,
}) => {
  const addQuantity = new AddQuantity(page);

  await addQuantity.goto();

  await expect(addQuantity.quantity).toHaveValue("1");

  await addQuantity.increaseQuantity();
  await expect(addQuantity.quantity).toHaveValue("2");

  await addQuantity.decreaseQuantity();
  await expect(addQuantity.quantity).toHaveValue("1");

  await addQuantity.addToCart();

  await expect(addQuantity.confirmationMessage).toContainText(
    "Product added to shopping cart",
  );
});
