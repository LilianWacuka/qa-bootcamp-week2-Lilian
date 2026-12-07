# Playwright Tests

These files contain browser tests for the Practice Software Testing website.
Run commands from the project root.

## Run tests

Run all tests:

```bash
npx playwright test
```

Run one test file by passing its path:

```bash
npx playwright test tests/homepage.spec.ts
npx playwright test tests/search.spec.ts
npx playwright test tests/invalidLogin.spec.ts
```

## Test files

- `homepage.spec.ts` — checks that the homepage loads and its site title is visible.
- `search.spec.ts` — searches for “pliers” and checks that four matching products are reported.
- `invalidLogin.spec.ts` — submits invalid login details and checks that an error message appears.
