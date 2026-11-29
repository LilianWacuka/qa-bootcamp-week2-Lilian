# QA Bootcamp Week 2 Suite

This repository contains the TypeScript and Playwright exercises for Week 2 of the QA bootcamp. It includes TypeScript examples, a Playwright page object example, UI tests, API tests, and a configuration check for the Toolshop website and API.

The suite is a practice project. Tests should be used to verify behavior, detect defects, and observe failures. A failing test may indicate either a bug in the application or an incorrect test, so investigate the details before changing the test.

## Requirements

Install the following before setup:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 20 LTS or newer
- [npm](https://docs.npmjs.com/downloading-and-installing-node-js), included with Node.js
- [Visual Studio Code](https://code.visualstudio.com/) or another code editor
- Internet access for the Toolshop website and API
- A Chromium browser for Playwright tests

No separate TypeScript or Playwright installation is needed; they are installed from the project dependencies.

## Project setup

From a terminal in the repository root:

```bash
git clone <repository-url>
cd qa-bootcamp-suite
npm install
npx playwright install chromium
```

If the repository is already cloned, start at `npm install`.

### Configure environment variables

Create a local `.env` file:

```bash
cp .env.example .env
```

On Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

Add or confirm these values in `.env`:

- `TOOLSHOP_URL` is the website base URL used by Playwright.
- `TOOLSHOP_API_URL` is the API base URL used by `npm run check`.
- `API_URL` is used by API cart tests.

Never commit `.env`. It is ignored by Git and may contain private configuration or secrets in later exercises.

## Verify the setup

Run the environment and API check:

```bash
npm run check
```

A successful check prints output similar to:


- `HTTP status: 200` means the products endpoint responded successfully.
- `Products` is the number reported by the API.
- `PASS` confirms that this setup check completed successfully.

If the output says `Missing: TOOLSHOP_API_URL`, create `.env` and set the variable. If no HTTP status is reported, check internet access and the API URL.

## Run the tests

Run the full Playwright suite:

```bash
npm test
```

The Chromium project is configured in `playwright.config.ts`. A successful run lists each test and ends with a summary such as:

```text
<passed> passed
```

Generated local artifacts are written to:

- `test-results/` for failed test traces and run artifacts
- `playwright-report/` when an HTML report is configured or generated

Run a single test file while developing:

```bash
npx playwright test tests/homepage.spec.ts
```

Run tests with the interactive runner:

```bash
npx playwright test --ui
```


## Project files

| Path | Purpose |
| --- | --- |

| `.env` | Local configuration; must not be committed |
| `.gitignore` | Excludes dependencies, reports, environment files, and generated test output |
| `scripts/check.ts` | Checks the API URL, retrieves `/products`, and validates basic connectivity |
| `tests/` | Playwright UI and API specifications |
| `tests/homepage.spec.ts` | Website homepage and title/link check |
| `tests/get.spec.ts` | Product API status check |
| `tests/cart.spec.ts` | Cart API behavior tests |
| `tests/api-cart.spec.ts` | Cart creation, product addition, retrieval, cleanup, and missing-cart tests |
| `tests/quantity.spec.ts` | Product quantity UI test |
| `tests/search.spec.ts` | Product search UI test |
| `tests/invalidLogin.spec.ts` | Invalid-login UI test |

## npm scripts

| Command | Description |
| --- | --- |
| `npm run check` | Loads `.env`, calls the Toolshop products endpoint, and prints a pass/fail setup result |
| `npm test` | Runs all Playwright tests, even when no tests are currently present |

The `npm test` script is equivalent to `playwright test --pass-with-no-tests`. It returns success when the repository contains no tests, but this does not mean that tests pass; wait for test results and review each test status.

## Troubleshooting

- **Missing browser:** Run `npx playwright install chromium`.
- **Missing dependencies:** Run `npm install`.
- **Environment variable error:** Confirm `.env` exists and contains `TOOLSHOP_API_URL`.
- **Connection error:** Confirm internet access and that the URL does not contain a trailing path or typo.
- **Test artifact needed:** Open the Playwright HTML report or use `npx playwright test --ui`.
- **Unexpected application behavior:** Capture the response or trace, confirm the requirement, and distinguish a product defect from a test defect.
