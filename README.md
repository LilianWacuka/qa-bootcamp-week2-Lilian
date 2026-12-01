# QA Bootcamp Week 2 Starter

This branch contains a Playwright API test suite for creating and managing shopping carts.

## Prerequisites

Install these before you start:

- [Node.js](https://nodejs.org/) (the current LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/)

## Setup

Run these steps in order from a terminal.

1. Clone the repo and open the folder:

   ```bash
   git clone <repo-url>
   cd qa-bootcamp-week2-starter
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Install the Chromium browser for Playwright:

   ```bash
   npx playwright install chromium
   ```

4. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

   `.env` already contains the Toolshop website URL (`TOOLSHOP_URL`) and the Toolshop API URL (`TOOLSHOP_API_URL`). Only change them if your trainer gives you different URLs.

5. Check that your setup works:

   ```bash
   npm run check
   ```

   This sends a GET request to the Toolshop API's `/products` endpoint (no login needed). If everything is set up correctly, it prints your Node version, the HTTP status (200), the number of products, and a last line that says `PASS`.

> **Warning:** never commit `.env`. It is where your own settings and, later in the course, your secrets (keys, tokens, passwords) live. It is listed in `.gitignore` so Git ignores it. Do not remove it from there.

## Folders

| Folder     | What it is for |
|------------|----------------|
| `tests/`   | Playwright test specifications. `api-cart.spec.ts` contains the shopping cart API tests. |
| `scripts/` | Helper scripts. `check.ts` checks your setup and is run by `npm run check`. |

## Week 2 Day 9: Shopping Cart API Tests

The test suite in `tests/api-cart.spec.ts` exercises the Toolshop cart API and performs the following tasks:

1. Retrieves products and dynamically selects the first available product.
2. Creates a new cart using `POST /carts`.
3. Adds one unit of the selected product to the cart using `POST /carts/{cartId}`.
4. Retrieves the cart using `GET /carts/{cartId}`.
5. Verifies the cart ID, cart item count, product ID, and quantity.
6. Deletes the cart after each test so test data is cleaned up.
7. Sends a request for a nonexistent cart ID and verifies that the API returns `404`.

The API base URL defaults to `https://api.practicesoftwaretesting.com`. It can be overridden with `API_URL` in `.env`.

## Running the API tests

Run all tests:

```bash
npm test
```

Run only the shopping cart API test file:

```bash
npx playwright test tests/api-cart.spec.ts
```

Run the tests with a list of all executed steps:

```bash
npx playwright test tests/api-cart.spec.ts --reporter=list
```

## Scripts

- `npm run check`: checks your `.env` and that you can reach the Toolshop API.
- `npm test`: runs the Playwright tests in `tests/`.
