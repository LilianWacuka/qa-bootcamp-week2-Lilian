
# QA Bootcamp Week 2

This repository contains Playwright browser tests for the Practice Software Testing website, plus a setup check for the Toolshop API.

## Access the repository

The project repository is available on [GitHub](https://github.com/LilianWacuka/qa-bootcamp-week2-Lilian). Clone it and open the project folder:

```bash
git clone https://github.com/LilianWacuka/qa-bootcamp-week2-Lilian.git
cd qa-bootcamp-week2-Lilian
```

To open it in Visual Studio Code, run `code .` from the project folder, or use **File > Open Folder** and select `qa-bootcamp-week2-Lilian`.

If you already have the repository on your computer, open a terminal in its root folder and continue with setup.
# Week 2 - Day 6 TypeScript Examples

## Basic TypeScript example
This folder contains small TypeScript examples covering common language features:

- `arrays.ts` — arrays and array destructuring
- `enums.ts` — numeric enums
- `functions.ts` — functions with typed parameters and return values
- `object.ts` — object property types
- `tuple.ts` — tuples with fixed element types
- `typealias.ts` — defining and using a type alias
- `union.ts` — union types and narrowing
- `index.ts` — a basic number variable and conditional

## How to run an example

From the project root, run a file with `tsx` using `npx`:

- [Node.js](https://nodejs.org/) (current LTS version; includes npm)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/) (optional)

## Set up the project

Run these commands from the repository root:

```bash
npm install
npx playwright install chromium
cp .env.example .env
npm run check
```

The environment file provides the website URL used by the browser tests (`TOOLSHOP_URL`) and the API URL used by the setup check (`TOOLSHOP_API_URL`). The check sends a GET request to the API's `/products` endpoint and should finish with `PASS`.

The `.env` file is ignored by Git. Do not commit it.

## Run the tests

Run all Playwright tests:

```bash
npm test
```

Run one test file:

```bash
npx playwright test tests/homepage.spec.ts
npx playwright test tests/search.spec.ts
npx playwright test tests/invalidLogin.spec.ts
```

Run tests in a visible browser:

```bash
npx playwright test --headed
```

Open Playwright's interactive test runner:

```bash
npx playwright test --ui
```

The tests run against the hosted Practice Software Testing website; this repository does not start a local website. Results are printed in the terminal, and Playwright's generated test artifacts are stored in `test-results/`.

## Test files

| File | What it tests |
|------|---------------|
| `tests/homepage.spec.ts` | Opens the homepage and verifies that the Practice Software Testing navigation link is visible. |
| `tests/search.spec.ts` | Searches for "pliers" and verifies the expected product count. |
| `tests/invalidLogin.spec.ts` | Attempts to log in with invalid credentials and verifies that an error message is displayed. |

## Project folders and files

| Folder or file | Purpose |
|----------------|---------|
| `tests/` | Playwright test specifications. |
| `scripts/check.ts` | Checks that the environment and Toolshop API are reachable. |
| `playwright.config.ts` | Configures the test directory, Chromium browser, reporter, and base URL. |
| `test-results/` | Generated Playwright failure and trace output. |
```bash
npx tsx src/basics/arrays.ts
```

Replace `arrays.ts` with another filename to run a different example. You can
also run a file from inside this folder:
`enums.ts`demonstrates a numeric enum:

- `Size.Small` has the value `1`.
- `Size.Medium` has the value `2`.
- `Size.Large` has the value `3`.

It assigns `Size.Small` to `mySize` and prints `1` to the terminal.
```bash
cd src/basics

```
Use `npx tsx <filename>.ts`; `npx <filename>.ts` makes npm look for a package
with that name instead of executing the local TypeScript file.


## User profile validator

The file [profile/validator.ts](profile/validator.ts) defines a `UserProfile` type and three sample profiles.

- `settings` is optional.
- `isnotified()` reads `settings.notifications`.
- The `?? false` fallback returns `false` when a profile has no notification setting.

The profile examples print `true`, `false`, and `false` when the file runs:

```bash
npx tsx src/profile/validator.ts
```

