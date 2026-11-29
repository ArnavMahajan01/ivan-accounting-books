# 140t: Bank Statement Files, Bank by Bank

The author asked (2026-11-29) for Settings to show, for each Australian bank, how to download a statement file the app reads, and what to do and not do with it. CommBank's new NetBank no longer exports OFX (research notes, "Other Banks' Statement Files"), so the guide also has to say plainly that CSV is the route there. So that Settings does not get crowded, the banks are on their own page under Settings, one bank shown at a time.

**Client sees:** a "Bank statement files" card in Settings. Its button opens a page with the rules for every bank at the top, a list of banks down the side, and the chosen bank's steps, the format to pick, Do and Watch out lines, the bank's own help page to copy, and the date it was checked.

## Depends On

- 133 (Settings cards), 139a to 139e (OFX and CSV from any bank), 140h (a page under Settings, `#/settings/<id>`)

## Implementation

1. `src/renderer/settings/bank-files.ts`: the banks as data (name, best format, the formats the bank offers, steps, Do and Watch out lines, the source page and the date it was read), the rules for every bank, and `bankFilesHref` and `isBankFilesHash` for `#/settings/bank-files`.
2. `src/renderer/settings/BankFilesPage.tsx` and `bank-files.css`: the page, on the Help reader's surface. Back to Settings; the banks as a list of buttons (the chosen one `aria-current`), and the chosen bank's panel. Its source page is shown as an address to copy, as the legal pages do (`LinkLine`, now exported from `LegalReader.tsx`).
3. `src/renderer/settings/BankFilesCard.tsx`, added to the Settings cards after Bank accounts; `SettingsPage.tsx` shows the page when the address names it.
4. `tests/layout/layout-sweep.spec.ts`: the page is swept at every window size.
5. `guides/import-a-bank-statement.json`: one line pointing to the page. `context/research-notes.md`: the banks' pages, and the converters looked at (not shown in the app).

## Rules And Edge Cases

- Only what each bank's own help pages say. Where a bank's page was not found, the step says to look for Export or Download, and the source names what was checked; nothing is invented.
- The app reads OFX (QFX, QBO) and CSV only. Formats a bank offers that the app does not read (QIF, PDF, Excel, OFC, ASCII, BAI2) are named as ones not to choose.
- No converter is suggested in the app. Converters were looked at and are recorded in the research notes only: the app reads CSV directly, and an online converter would send the bank file to someone else (hard rule 2's spirit).
- Each bank says the date it was checked, because banks change these screens (CommBank did in 2026).
- No link opens from the app: the address is copied, as on the legal pages.

## Scope Limits

- No choosing a bank per bank account, and no import from this page. QIF and Excel reading stay unscheduled (research notes).
- The steps have not been followed in a real bank's online banking. That needs someone with an account at each bank.

## Check When Done

- The card opens the page; each bank's steps show; Back to Settings returns; every bank has a source page and a checked date.
- `npm run check` passes; `npm run test:layout` passes with the page in the sweep; light and dark looked at.
- The checks in `README.md` ("Every Spec") pass.
