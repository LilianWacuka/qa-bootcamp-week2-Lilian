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

`npm test` does not require an environment file. To also run the setup/API check, create a `.env` file in the project root and add:


Then run:

```bash
npm run check
```

The check requests the API's `/products` endpoint and prints `PASS` if it is reachable. `.env` is ignored by Git; do not commit it.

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

## Project files

| File or folder | Purpose |
|---|---|
| `tests/quantity.spec.ts` | Browser test that checks a shopper can increase the product quantity to 2. |
| `src/Pages/quantity.ts` | `AddQuantity` page object: opens the product page and locates/updates its quantity field. |
| `src/endpoints/get.spec.ts` | API test that requests the products endpoint and expects HTTP 200. It is outside the configured `tests/` directory, so `npm test` does not discover it currently. |
| `features/cartFlow.feature` | Gherkin-style cart scenario notes; it is not executable with the current Playwright-only setup. |
| `scripts/check.ts` | Checks the Toolshop API connection; run it with `npm run check`. |
| `playwright.config.ts` | Sets `tests/` as the test directory, configures Chromium and the list reporter, and loads environment variables. |
| `package.json` | Lists project dependencies and the `test` and `check` npm scripts. |
| `tsconfig.json` | TypeScript compiler settings for the project. |
| `test-results/` | Generated Playwright test artifacts; this folder is ignored by Git. |
