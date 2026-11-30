# QA Bootcamp Week 2 Starter

This project contains Playwright tests and practice materials for the Toolshop website and API.

## Access the repository

Clone this project from GitHub and open the project directory:

```bash
git clone https://github.com/LilianWacuka/qa-bootcamp-week2-Lilian.git
cd qa-bootcamp-week2-Lilian
```

In Visual Studio Code, run `code .` from the project directory, or choose **File > Open Folder** and select the cloned folder.

## Prerequisites

- [Node.js](https://nodejs.org/) (current LTS version, which includes npm)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/) (optional)

## Set up the project

From the repository root, install the project dependencies and Playwright's Chromium browser:

```bash
npm install
npx playwright install chromium
```

`npm test` does not require an environment file. To set custom service URLs, create a `.env` file in the project root:

```dotenv
# Base URL of the Toolshop website
TOOLSHOP_URL=https://practicesoftwaretesting.com

# Base URL of the Toolshop API
TOOLSHOP_API_URL=https://api.practicesoftwaretesting.com
API_URL=https://api.practicesoftwaretesting.com
```

Then run:

```bash
npm run check
```

The check requests the API's `/products` endpoint and prints `PASS` if it is reachable. `.env` is ignored by Git; do not commit it.

### Quick setup and run

From the repository root, run these commands:

```bash
# 1. Install dependencies
npm install

# 2. Install the browser used by Playwright
npx playwright install chromium

# 3. Run all capstone and other test files
npm test
```

Only run files from the repository root. Do not move into `tests/Capstone/Page/` before executing Playwright commands.

## Run the tests

Run all tests discovered in the configured `tests/` directory:

```bash
npm test
```

Run the quantity test only:

```bash
npx playwright test tests/quantity.spec.ts
```

Open the tests in a visible browser or use Playwright's interactive runner:

```bash
npx playwright test --headed
npx playwright test --ui
```

The tests use the hosted Practice Software Testing site; they do not start a local website. Playwright prints results in the terminal and saves generated test artifacts under `test-results/`.

## Capstone tests

The capstone files are in [`tests/Capstone/Page/`](tests/Capstone/Page/). They contain one Playwright page-object example and one API workflow test.

| File | Type | What it tests |
|---|---|---|
| `C1 Search by name.ts` | Page object | Provides methods for opening the shop, searching for a product, and checking search results. |
| `C1 Search by name.spec.ts` | Browser test | Searches the shop for `pliers` and verifies the result count and product names. |
| `C4 Add to a cart .spec.ts` | API test | Creates a cart, adds the first available product, verifies the cart response and cart contents, then deletes the cart during cleanup. |

Before running the capstone tests, install dependencies and Chromium:

```bash
npm install
npx playwright install chromium
```

### Run all capstone files

To run both capstone test files:

```bash
npx playwright test "tests/Capstone/Page"
```

Or run every discovered test in the project, including the capstone specs:

```bash
npm test
```

### Run the search browser test

`C1 Search by name.ts` is a page object, so it does not run by itself. It is imported by `C1 Search by name.spec.ts`, which is the runnable test file.

Run the browser test from the repository root:

```bash
npx playwright test "tests/Capstone/Page/C1 Search by name.spec.ts"
```

Run it in a visible Chromium window:

```bash
npx playwright test "tests/Capstone/Page/C1 Search by name.spec.ts" --headed
```

### Run the add-to-cart API test

```bash
npx playwright test "tests/Capstone/Page/C4 Add to a cart .spec.ts"
```

The API test uses the `API_URL` value from `.env`. If `API_URL` is not set, it uses `https://api.practicesoftwaretesting.com`.

### View test results

```bash
npx playwright show-report
```

The browser test uses `TOOLSHOP_URL` from `.env`, or falls back to `https://practicesoftwaretesting.com`. Playwright writes failure traces and run details to `test-results/`.

## Project files

| File or folder | Purpose |
|---|---|
| `tests/quantity.spec.ts` | Browser test that checks a shopper can increase the product quantity to 2. |
| `src/Pages/quantity.ts` | `AddQuantity` page object: opens the product page and locates/updates its quantity field. |
| `src/endpoints/get.spec.ts` | API test that requests the products endpoint and expects HTTP 200. It is outside the configured `tests/` directory, so `npm test` does not discover it currently. |
| `features/cartFlow.feature` | Gherkin-style cart scenario notes; it is not executable with the current Playwright-only setup. |
| `scripts/check.ts` | Checks the Toolshop API connection; run it with `npm run check`. |
| `tests/Capstone/Page/C1 Search by name.ts` | Page object used by the capstone product-search browser test. |
| `tests/Capstone/Page/C1 Search by name.spec.ts` | Capstone browser test for searching products by name. |
| `tests/Capstone/Page/C4 Add to a cart .spec.ts` | Capstone API test for creating a cart and adding a product. |
| `playwright.config.ts` | Sets `tests/` as the test directory, configures Chromium and the list reporter, and loads environment variables. |
| `package.json` | Lists project dependencies and the `test` and `check` npm scripts. |
| `tsconfig.json` | TypeScript compiler settings for the project. |
| `test-results/` | Generated Playwright test artifacts; this folder is ignored by Git. |
