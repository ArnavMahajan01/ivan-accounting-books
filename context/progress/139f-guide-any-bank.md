# 139f: guide-import-from-any-bank

Spec: [139f](../feature-specs/11-demo-9-settings-help-backup/139f-guide-any-bank.md)
Status: Done
Date: 2026-11-28
Branch: feature/11-demo-9-settings-help-backup

## What was done

- The import guide is now **"Bring in a statement from your bank"**, renamed from `import-a-westpac-file` to `import-a-bank-statement` (git keeps its history). The Bank page's "How to download one" link and its Help button point to it. Its sections:
  - **Ways to do this:** OFX (also QFX or QBO), straight to the preview; or CSV, with the account and columns chosen once. It says CommBank offers CSV only and NAB CSV or QIF (`research-notes.md`).
  - **Download the file:** Westpac's steps kept as the example, since it is his bank, and a line saying other banks are much the same.
  - **New: A CSV file: match its columns once:** the account, the choice per column, Amount or Money out and Money in, dates year first, and Import saving the columns.
  - **If something goes wrong:** now for any bank, with the CSV messages and "Closing balance not checked" for a CSV.
- Images: `bank-page.png` retaken (the drop zone now says OFX, QFX, QBO or CSV from any bank); new `csv-columns.png`.
- Getting started and Reconcile an account say "your bank".
- The guard test (`tools/no-bank-name-in-screens.test.ts`) no longer allows the old guide id: no code names Westpac now.

## Verified

- `npm run check`: every guide validates, the page guides exist, and the guard passes.
- Each step followed in the built app by the scripts that took the images: the Bank page, a CSV from Import file, the sheet with its guessed columns and preview. Importing it and the second file going straight to the preview are in `tests/layout/csv-import.spec.ts`.

**Not checked:** a read for plain wording by the author; a real CSV from CommBank or NAB.
