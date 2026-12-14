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
npx tsx src/profile/profile-validator.ts
```
