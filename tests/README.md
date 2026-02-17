# Unit Test Guide (tests/)

This folder stores team unit tests for About-page statistics logic.

## File ownership

- `amanda_tests.mjs` — Amanda
- `yisu_tests.mjs` — Yisu
- `manushri_tests.mjs` — Manushri
- `david_tests.mjs` — David
- `test_members.mjs` — shared member mapping (do not duplicate in each file)

## How to write tests

- Use Node built-in test runner style:
  - `import test from "node:test"`
  - `import assert from "node:assert/strict"`
- Add tests with `test("name", () => { ... })`
- Use assertions like:
  - `assert.equal(true, true)`
  - `assert.equal(actual, expected)`
- Keep tests independent and small.

## Counting rule for About page

- About page counts unit tests by scanning each member file and counting lines with `test(` or `it(`.
- Comments are ignored by the counting logic.
- Total unit tests = sum of all four member files.

## Run tests

```bash
node --test tests/*_tests.mjs
```

## Team convention

- Each member should mainly edit their own `*_tests.mjs` file.
- If shared config changes (usernames/keys), update only `test_members.mjs`.
