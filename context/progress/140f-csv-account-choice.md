# 140f: A CSV Import Never Picks the Account for Him

Spec: [140f](../feature-specs/11-demo-9-settings-help-backup/140f-csv-account-choice.md)
Status: Done
Date: 2026-11-29
Branch: feature/11-demo-9-settings-help-backup

## What was done

- `src/renderer/import/CsvSheet.tsx`: the account starts as "Choose the account" with a note, Import is off and nothing is read until he chooses, unless he has only one bank account.
- Choice where the spec left room: saved columns are kept per account, not per file layout, so they do not make the account certain; only a single bank account does.

## Verified

- `npm run check` (typecheck, lint, every test): 1,382 tests in 141 files pass. `npm run format:check` clean. `npm run test:layout` passes (3 tests). `npm run test:e2e`: the package check passes (640 files) and both packaged-app tests pass.
- `tests/layout/csv-import.spec.ts` in the built app: with the sample's two accounts the sheet says to choose, Import is off, choosing the account brings the guessed columns, and the second file uses the saved columns once its account is chosen.

**Not checked:** dark mode of the sheet.

## Notes

- Closes findings row 7 of the review guide (a CSV went into the wrong account).
