# 140t: Bank Statement Files, Bank by Bank

Spec: [140t](../feature-specs/11-demo-9-settings-help-backup/140t-bank-statement-files-by-bank.md)
Status: Done
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- `src/renderer/settings/bank-files.ts`: the rules for every bank, eight banks (Westpac, CommBank, NAB, ANZ, Suncorp, Macquarie, Bendigo Bank, BOQ) and "Another bank", each with the format to choose, what it offers, steps, Do and Watch out lines, its help page and the date read. `#/settings/bank-files`.
- `BankFilesPage.tsx` and `bank-files.css`: its own page under Settings (the author asked for it not to crowd Settings). Back to Settings, the rules for every bank, then a list of banks with one bank's panel at a time. The source is an address to copy (`LinkLine`, now exported from `LegalReader.tsx`).
- `BankFilesCard.tsx` in the Settings cards after Bank accounts; `SettingsPage.tsx` shows the page for its address.
- `guides/import-a-bank-statement.json`: one sentence pointing to the page. `context/research-notes.md`: each bank's page, and the CSV to OFX converters looked at (in the notes only; nothing in the app).
- The layout sweep visits the page.

## Verified

- `bank-files.test.tsx` (5 tests): every bank has steps, a format the app reads, a source and a date; CommBank says CSV; the address; the card opens the page; choosing a bank, copying its link, Another bank, Back to Settings.
- Typecheck and lint clean. `npm run test:layout`: 5 tests pass, the page at 1100, 1280, 1440 and 1700. Looked at: the page at 1100 and Settings at 1440, light.
- Full unit run: see the commit's report; the one failure is the known clock-dependent Settings test.

**Not checked:** the steps in each bank's real online banking (no accounts); the page in dark by eye; St.George, Bank of Melbourne, BankSA and ING (no page of theirs found, so they fall under Another bank).

## Notes

- Banks change these screens (CommBank did in 2026), so each bank shows the date it was checked. Re-check before go-live.
