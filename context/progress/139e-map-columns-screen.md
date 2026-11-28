# 139e: "Match Your Bank's Columns" Screen

Spec: [139e](../feature-specs/11-demo-9-settings-help-backup/139e-map-columns-screen.md)
Status: Done (committed with 139d)
Date: 2026-11-28
Branch: feature/11-demo-9-settings-help-backup

## What was done

- **`import/CsvSheet.tsx`:** when a CSV is chosen or dropped, the sheet asks **This file is for** (his bank accounts, with an account that already has saved columns first).
  - **Saved columns that fit:** it goes straight to the usual preview, saying "Read with the columns saved for this account", with **Change columns**.
  - **First time, or the columns changed:** it shows the file's first rows with a choice above each column (Date, Description, Amount (in and out), Money out, Money in, Balance, Transaction id, Ignore), starting from the guess.
  - **Other settings:** "Rows above the first transaction", and "Dates are written day first or year first" when the dates could be read either way. Skipped rows are struck through.
  - **As he changes the columns:** the usual preview (new lines, duplicates, rows that cannot be read) updates below. A wrong choice is said in words ("Choose the column with the date").
  - **Import** saves the columns for that account.
  - **With no bank accounts:** it says to add one in Settings.
- `import/column-roles.ts` holds the pure rules between the choices and a map.
- The Bank page's drop zone says "An OFX, QFX, QBO or CSV file from any bank, for one account".

## Verified

- `column-roles.test.ts` (2): choices to a map and back; each problem in words.
- **e2e** (`tests/layout/csv-import.spec.ts`, run by `npm run test:layout`), in the built app:
  - an invented CSV with debit and credit columns opens the sheet with the guess right ("Column 3 is: Money out") and "2 new lines";
  - Import adds them;
  - a second file from the same account says "Read with the columns saved for this account", shows no column choices, and offers Import 1 line.
- `npm run check`: 1,367 tests pass. `npm run test:layout` passes.
- Looked at the sheet in the built app at 1280.

**Not checked:** an Impeccable critique of the sheet; dark theme; a real bank CSV (hard rule 3).
