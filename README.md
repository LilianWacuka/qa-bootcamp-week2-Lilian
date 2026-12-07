# QA Bootcamp – Week 2

This repository contains TypeScript practice examples and Playwright tests completed during Week 2 of the QA Bootcamp. The exercises cover TypeScript fundamentals, browser automation, API testing, and shopping cart functionality using the Practice Software Testing website and Toolshop API.

## Access the Repository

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

## Project Setup

From the project root, install dependencies and the Chromium browser:

```bash
npm install
npx playwright install chromium
```

### Environment Variables

The project uses the following environment variables:

```dotenv
# Base URL of the Toolshop website
TOOLSHOP_URL=https://practicesoftwaretesting.com

# Base URL of the Toolshop API
TOOLSHOP_API_URL=https://api.practicesoftwaretesting.com
API_URL=https://api.practicesoftwaretesting.com
```

Create a `.env` file in the project root if you need to configure custom service URLs. The API tests use the default API URL when `API_URL` is not provided.

The `.env` file is ignored by Git and should not be committed.

## Day 6 – TypeScript Examples

The `src/basics/` folder contains examples covering common TypeScript concepts.

| File | Description |
|---|---|
| `arrays.ts` | Arrays and array destructuring |
| `enums.ts` | Numeric enums |
| `functions.ts` | Functions with typed parameters and return values |
| `object.ts` | Object property types |
| `tuple.ts` | Tuples with fixed element types |
| `typealias.ts` | Defining and using type aliases |
| `union.ts` | Union types and narrowing |
| `index.ts` | Basic variables and conditional statements |

### Run a TypeScript Example

From the project root:

```bash
npx tsx src/basics/arrays.ts
```

Replace `arrays.ts` with another example filename to run a different file.

### User Profile Validator

The file `src/profile/profile-validator.ts` contains a `UserProfile` type and sample profiles. It demonstrates optional properties and the use of the nullish coalescing operator (`??`) when checking notification settings.

Run it using:

```bash
npx tsx src/profile/profile-validator.ts
```

## Day 7 – Playwright Browser Tests

The following tests cover basic website functionality on the Practice Software Testing website.

| Test file | What it tests |
|---|---|
| `tests/homepage.spec.ts` | Opens the homepage and checks that the expected navigation link is visible |
| `tests/search.spec.ts` | Searches for products and verifies the expected results |
| `tests/invalidLogin.spec.ts` | Attempts login with invalid credentials and checks that an error message appears |

## Day 8 – Quantity and API Tests

Day 8 extends the Playwright practice with product quantity functionality and API testing.

| File | Purpose |
|---|---|
| `tests/quantity.spec.ts` | Checks that a shopper can increase the product quantity |
| `src/Pages/quantity.ts` | Page Object Model for interacting with the product quantity page |
| `src/endpoints/get.spec.ts` | API test that checks the products endpoint |
| `features/cartFlow.feature` | Gherkin-style cart scenario notes |
| `scripts/check.ts` | Checks connectivity to the Toolshop API |

## Capstone Tests

The capstone files are located in `tests/Capstone/Page/`. They contain a Playwright page-object example and an API workflow test.

| File | Type | What it tests |
|---|---|---|
| `C1 Search by name.ts` | Page object | Provides methods for opening the shop, searching for a product, and checking search results |
| `C1 Search by name.spec.ts` | Browser test | Searches the shop for `pliers` and verifies the result count and product names |
| `C4 Add to a cart .spec.ts` | API test | Creates a cart, adds the first available product, verifies the cart response and contents, and deletes the cart during cleanup |

### Run the Capstone Tests

Run both capstone test files:

```bash
npx playwright test "tests/Capstone/Page"
```

Run the search browser test:

```bash
npx playwright test "tests/Capstone/Page/C1 Search by name.spec.ts"
```

Run it with a visible browser:

```bash
npx playwright test "tests/Capstone/Page/C1 Search by name.spec.ts" --headed
```

Run the add-to-cart API test:

```bash
npx playwright test "tests/Capstone/Page/C4 Add to a cart .spec.ts"
```

## Running the Playwright Tests

Run all configured tests:

```bash
npm test
```

Run an individual test:

```bash
npx playwright test tests/homepage.spec.ts
```

Run tests with a visible browser:

```bash
npx playwright test --headed
```

Open Playwright's interactive test runner:

```bash
npx playwright test --ui
```

## Running the API Connectivity Check

Run:

```bash
npm run check
```

The check requests the Toolshop API's `/products` endpoint and reports whether the API is reachable.

## Test Reports and Artifacts

Playwright displays test results in the terminal. Generated test artifacts, including failure information and traces when configured, are stored in the `test-results/` directory.

Open the HTML report when one has been generated:

```bash
npx playwright show-report
```

## Project Configuration

| File or folder | Purpose |
|---|---|
| `package.json` | Project dependencies and npm scripts |
| `playwright.config.ts` | Playwright test configuration |
| `tsconfig.json` | TypeScript compiler configuration |
| `.env` | Local environment variables; not committed to Git |
| `tests/` | Playwright test specifications |
| `scripts/` | Helper scripts |
| `test-results/` | Generated test artifacts |

**Note:** The Playwright browser tests run against the hosted Practice Software Testing website. They do not start a local website.

## Day 10 – Shopping Cart API Tests

Day 10 focuses on API testing of the Toolshop shopping cart workflow using Playwright's API testing capabilities.

The tests in `tests/api-cart.spec.ts` exercise the shopping cart API through the following steps:

1. Retrieves the available products and dynamically selects a product.
2. Creates a new shopping cart using `POST /carts`.
3. Adds the selected product to the cart using `POST /carts/{cartId}`.
4. Retrieves the cart using `GET /carts/{cartId}`.
5. Verifies the cart ID, item count, product ID, and quantity.
6. Deletes the cart after each test to clean up test data.
7. Sends a request using a nonexistent cart ID and verifies that the API returns `404`.

### Run the Shopping Cart API Tests

Run only the shopping cart API test file:

```bash
npx playwright test tests/api-cart.spec.ts
```

Run the tests with a list reporter:

```bash
npx playwright test tests/api-cart.spec.ts --reporter=list
```

Generate an HTML report with tracing enabled:

```bash
npx playwright test tests/api-cart.spec.ts --trace on --reporter=html
```

Open the report:

```bash
npx playwright show-report
```

The API base URL defaults to `https://api.practicesoftwaretesting.com` and can be overridden using `API_URL` in the `.env` file.

Day 10 reinforces API request methods (`GET`, `POST`, and `DELETE`), HTTP status-code validation, response-body assertions, dynamic test data, test isolation, and cleanup.

