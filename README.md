# QA Bootcamp – Week 2
This branch contains a Playwright API test suite for creating and managing shopping carts.
This repository contains TypeScript practice examples and Playwright tests completed during Week 2 of the QA Bootcamp. The tests cover browser functionality on the Practice Software Testing website and a Toolshop API connectivity check.

## Access the repository

The project is available on [GitHub](https://github.com/LilianWacuka/qa-bootcamp-week2-Lilian).

Clone the repository:

```bash
git clone https://github.com/LilianWacuka/qa-bootcamp-week2-Lilian.git
cd qa-bootcamp-week2-Lilian
```

Open the project in Visual Studio Code:

```bash
code .
```

## Requirements

- [Node.js](https://nodejs.org/) (LTS version, including npm)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/) (optional)

## Project setup

From the project root, install dependencies and the Chromium browser:

```bash
npm install
npx playwright install chromium
```

If an `.env.example` file is available, copy it:

```bash
cp .env.example .env
```

Otherwise, create a `.env` file and configure the environment variables required by the project scripts and Playwright configuration.

The `.env` file is ignored by Git and should not be committed.

## Day 6 – TypeScript examples

The `src/basics/` folder contains examples covering common TypeScript concepts:

| File           | Description                                       |
| -------------- | ------------------------------------------------- |
| `arrays.ts`    | Arrays and array destructuring                    |
| `enums.ts`     | Numeric enums                                     |
| `functions.ts` | Functions with typed parameters and return values |
| `object.ts`    | Object property types                             |
| `tuple.ts`     | Tuples with fixed element types                   |
| `typealias.ts` | Defining and using type aliases                   |
| `union.ts`     | Union types and narrowing                         |
| `index.ts`     | Basic variables and conditional statements        |

### Run a TypeScript example

From the project root:

```bash
npx tsx src/basics/arrays.ts
```

Replace `arrays.ts` with another example filename to run a different file.

### User profile validator

The file `src/profile/profile-validator.ts` contains a `UserProfile` type and sample profiles.
| Folder     | What it is for |
|------------|----------------|
| `tests/`   | Playwright test specifications. `api-cart.spec.ts` contains the shopping cart API tests. |
| `scripts/` | Helper scripts. `check.ts` checks your setup and is run by `npm run check`. |


## Scripts
It demonstrates optional properties and the use of the nullish coalescing operator (`??`) when checking notification settings.

Run it using:

```bash
npx tsx src/profile/profile-validator.ts
```

## Day 7 – Playwright browser tests

The following tests cover basic website functionality:

| Test file                    | What it tests                                                                    |
| ---------------------------- | -------------------------------------------------------------------------------- |
| `tests/homepage.spec.ts`     | Opens the homepage and checks that the expected navigation link is visible       |
| `tests/search.spec.ts`       | Searches for products and verifies the expected results                          |
| `tests/invalidLogin.spec.ts` | Attempts login with invalid credentials and checks that an error message appears |

## Day 8 – Quantity and API tests

Day 8 extends the Playwright practice with product quantity functionality and API testing.

| File                        | Purpose                                                          |
| --------------------------- | ---------------------------------------------------------------- |
| `tests/quantity.spec.ts`    | Checks that a shopper can increase the product quantity          |
| `src/Pages/quantity.ts`     | Page Object Model for interacting with the product quantity page |
| `src/endpoints/get.spec.ts` | API test that checks the products endpoint                       |
| `features/cartFlow.feature` | Gherkin-style cart scenario notes                                |
| `scripts/check.ts`          | Checks connectivity to the Toolshop API                          |

## Running the Playwright tests

Run all configured tests:

```bash
npm test
```

Run an individual test:

```bash
npx playwright test tests/homepage.spec.ts
```

You can also run the other test files individually:

```bash
npx playwright test tests/search.spec.ts
npx playwright test tests/invalidLogin.spec.ts
npx playwright test tests/quantity.spec.ts
```

Run tests with a visible browser:

```bash
npx playwright test --headed
```

Open Playwright's interactive test runner:

```bash
npx playwright test --ui
```

## Running the API connectivity check

Run:

```bash
npm run check
```

The check requests the Toolshop API's `/products` endpoint and reports whether the API is reachable.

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

## Test reports and artifacts

Playwright displays test results in the terminal. Generated test artifacts, including failure information and traces when configured, are stored in the `test-results/` directory.

## Project configuration

| File                   | Purpose                                           |
| ---------------------- | ------------------------------------------------- |
| `package.json`         | Project dependencies and npm scripts              |
| `playwright.config.ts` | Playwright test configuration                     |
| `tsconfig.json`        | TypeScript compiler configuration                 |
| `.env`                 | Local environment variables; not committed to Git |
| `test-results/`        | Generated test artifacts                          |

**Note:** The Playwright browser tests run against the hosted Practice Software Testing website. They do not start a local website.
