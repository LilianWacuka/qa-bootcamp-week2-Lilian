import { test, expect } from '@playwright/test';
const apiUrl = 'https://api.practicesoftwaretesting.com';

test('creates a cart, adds a product and checks response fields', async ({ request }) => {
  let cartId: string | undefined;

  try {
    // Step 1: Create a cart
    const createCartResponse = await request.post(`${apiUrl}/carts`);

    expect(createCartResponse.status()).toBe(201);

    const cart = await createCartResponse.json();

    // Step 2: Check the cart response
    expect(cart).toHaveProperty('id');
    expect(cart.id).toBeTruthy();

    cartId = cart.id;

    // Step 3: Add a product to the cart
    const addProductResponse = await request.post(`/carts/${cartId}`, {
      data: {
        product_id: '01M83T56TXE5GS452K392ESMEB',
        quantity: 1,
      },
    });

    // Step 4: Check the response
    expect(addProductResponse.status()).toBe(200);

    const addProductData = await addProductResponse.json();

    expect(addProductData).toHaveProperty('result');
    expect(addProductData.result).toBe('item added or updated');

  } finally {
    // Step 5: Clean up — runs even if an assertion fails
    if (cartId) {
      const deleteCartResponse = await request.delete(`/carts/${cartId}`);

      expect(deleteCartResponse.status()).toBe(204);
    }
  }
});