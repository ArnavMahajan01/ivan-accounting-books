# 140f: A CSV Import Never Picks the Account for Him

A CSV has no account number, and the sheet's **This file is for** starts on the first account, so a file meant for one account went into another (review guide, findings row 7).

**Client sees:** "Choose the account" until he picks one, unless he has only one bank account. (Saved columns are kept per account, not per file layout, so they do not make the choice certain.)

## Depends On

- 139d, 139e

## Implementation

1. `src/renderer/import/CsvSheet.tsx`: the account starts empty with a "Choose the account" option, unless there is only one bank account; Import stays off and the preview waits until one is chosen.
2. `tests/layout/csv-import.spec.ts`: with the sample's two accounts the sheet waits, Import is off, and choosing the account brings the column screen.

## Check When Done

- With two bank accounts and no saved columns, the sheet waits for a choice.
- `npm run check` and `npm run test:layout` pass.
