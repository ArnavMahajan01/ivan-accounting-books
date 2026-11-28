# 139b: OFX From Any Bank

Spec: [139b](../feature-specs/11-demo-9-settings-help-backup/139b-ofx-any-bank.md)
Status: Done
Date: 2026-11-28
Branch: feature/11-demo-9-settings-help-backup

## What was done

- Five invented files in `tests/fixtures/banks/`, written from the OFX standard (README there), with a loader (`bankFixture`):
  - SGML with Windows line endings, times and zones, a `+` amount and one decimal;
  - XML with `<?xml?>` and `<?OFX?>` headers, dashes in the account number, and `&amp;`;
  - a QBO file all on one line, with Intuit's tags and a `PAYEE` block;
  - a credit card in lower-case tags, with a byte order mark, a masked number, MEMO only, an accented letter and no FITID;
  - two accounts in one file.
- `src/import/ofx-banks.test.ts` reads each one. `src/services/import-any-bank.test.ts` imports one into a "CommBank" bank account end to end: three lines added, the same file again adds nothing, the books balance.
- **The reader needed no fix:** every style read as expected, and two accounts in one file are refused as before ("export one account at a time").
- `research-notes.md` records each bank's own help page, checked today:
  - **CommBank NetBank now exports CSV only** (OFX and QIF were removed);
  - **NAB lists CSV and QIF, not OFX**;
  - ANZ (New Zealand page) lists OFX and QIF;
  - Suncorp lists CSV, OFX, QIF and ASCII.
  - So CSV with a column map (139c to 139e) is what makes the big banks work.

## Verified

- `npm run check`: 1,351 tests pass (6 new).

## Notes

- **A QIF reader is not scheduled.** It would only matter for a bank that offers neither OFX nor CSV, and NAB and CommBank both offer CSV.
- The files are written from the standard, not from real exports, so a real export from each bank is still worth one try.

**Not checked:** a real export from any bank other than Westpac (hard rule 3: no real files in the code; the author or client can try one on his own Mac).
