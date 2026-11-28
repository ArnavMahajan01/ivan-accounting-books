# 07: Folder 05, Demo 3: Importing a Bank File (specs 055 to 067)

## What was built

| Spec | What |
|---|---|
| 055 | Bank accounts in the books (sub-accounts, rename, deactivate) |
| 056 | Statement lines and import batches (migration 0009, unique per account) |
| 057 | The invented fixture files (`tests/fixtures/westpac/`) |
| 058 | The OFX reader (text and XML forms), pure, never throws, names each bad line |
| 059 | Westpac CSV reader: **not built as its own reader.** Since 2026-11-28 a CSV from any bank is read with a column map (139c to 139e). When client question 16 is answered, 059 becomes a Westpac preset map |
| 060 | Duplicates: the bank's `FITID`, or the day, amount, description and balance if there is none |
| 061 | The closing balance check (against lines imported so far, not the ledger; your decision to confirm) |
| 062 | The import preview (writes nothing) |
| 063 | Committing an import (one transaction, an audit row; a forced failure writes nothing) |
| 063a | Undo the last import (service) |
| 064 | The Bank page, Import file, a drop anywhere on the window |
| 065 | The import sheet in plain sentences |
| 065a | The undo import screen |
| 065b | Clearer wording for a balance that does not match |
| 065c | Table columns and the layout sweep (`npm run test:layout`) |
| 066 | Guide: now "Bring in a statement from your bank" (renamed by 139f) |
| 067 | The demo: prepared, **not held** |

## Before you start

1. Fresh sample books (Settings, Developer, Clear, Load).
2. Copy these four files from `tests/fixtures/westpac/` to the Desktop:
   `business-one-2-13-nov-2026.ofx`, `business-one-9-20-nov-2026.ofx`,
   `business-one-16-23-nov-2026-bad-date.ofx`, `other-account-16-nov-2026.ofx`.

## The walk (about 10 minutes)

1. **Bank** (Command-3). Business One ··4821 and Business Cash Reserve ··7730. "None imported yet".
   A line under the table links to the guide.
2. **Import file.** Choose `business-one-2-13-nov-2026.ofx`. The sheet reads as sentences:
   - "This file is for Business One ··4821, from 02/11/2026 to 13/11/2026."
   - "11 new lines will go to To review."
   - "First file for this account."
   Click **See all lines** (closed until asked for). Click **Import 11 lines**: "11 lines added to To
   review". The sidebar shows **11** beside To review. **Done**.
3. **The same file again.** "Nothing is new. 11 lines are already in your books." Only **Close**.
4. **Drag a file in** from Finder onto the window, from any page: `business-one-9-20-nov-2026.ofx`.
   The Bank page opens with the sheet: "7 new lines", "6 lines are already in your books from an
   earlier import. They will be skipped.", a tick: "Closing balance matches". **Import 7 lines**:
   the count is 18.
   **This real drag has never been seen working** (tests cannot drag from Finder). If it does not
   open the sheet, that is a bug: write it in file 20.
5. **A file with a problem:** `business-one-16-23-nov-2026-bad-date.ofx`.
   - "1 line could not be read: line 81 has the date "31/11/2026", which is not a real date. It will
     not be imported."
   - A mark, not a tick: "Closing balance does not match." The difference, $100.00, is the line that
     could not be read.
   **See all lines**, **Show**, **Could not be read**. **Import 3 lines**.
6. **Undo import.** Under the table, **Last import** names that file. **Undo import**. The question
   says how many lines leave To review and that the file can be imported again. Confirm. The count
   goes down. Import it again if you carry on. (Only the last import, and only while none of its
   lines has been dealt with.)
7. **The wrong account:** `other-account-16-nov-2026.ofx`. "This file is for an account ending 9999,
   which is not one of your bank accounts." Only **Close**.
8. **To review** (Command-2): lines waiting.
9. **Help**: **Bring in a statement from your bank**. Read every step against the screen.

## More things to try (not in the demo)

- `business-one-2-13-nov-2026-xml.ofx` into fresh sample books: reads exactly like the text form.
- `empty.ofx` and `business-one-no-transactions.ofx`: a clear message, nothing imported.
- `cash-reserve-jul-nov-2026.ofx`: goes to Cash Reserve by its last four digits.
- Rename a fixture to `.txt` and try it: the reader goes by the contents, but the file chooser
  offers OFX, QFX, QBO and CSV only.
- A file from `tests/fixtures/banks/` (file 03 explains the account number catch).
- Press Escape on the sheet at each step: it closes, nothing is imported.
- Import, then quit the app before pressing Import: nothing is written.

## What to check

- [ ] Importing the same or an overlapping file never adds a line twice (invariant 4).
- [ ] A bad line is named by line number and reason, and does not stop the rest.
- [ ] The closing balance tick or mark is right, and the difference is explained.
- [ ] The file for an unknown account is refused, and nothing from it goes in.
- [ ] Undo import works once, for the last import only, and is refused after a line is posted.
- [ ] The To review count in the sidebar matches the page.
- [ ] A real drag from Finder works.
- [ ] The sheet keeps keyboard focus, and Escape closes it.

## Things that look unfinished, on purpose (for Demo 3)

- **CSV:** since 2026-11-28 CSV works through the column screen (file 13, specs 139c to 139e). The
  Demo 3 script still says "only OFX works"; it is stale (file 19).
- **His own file:** the Demo 3 script says it "cannot be done yet" because there was no way to add a
  bank account. **Adding a bank account now exists** (Settings, Bank accounts, spec 133). The
  missing part now is setting up the business in empty books (file 15).
- Reconciled says "Not yet" until Demo 5.

## Open items and decisions for you

- **Confirm the closing balance rule** (061): checked against earlier imports, not the ledger.
- Ask the client questions 16, 31, 32 (CSV header row; OFX date format and 30 masked lines; unique
  `FITID`).
- **Review the fixture files** in `tests/fixtures/westpac/` and confirm they are all invented.
- Open P2: no Command-O for Import file; the import result is not announced to screen readers; the
  screen was not measured with 10,000 lines. Then Impeccable `polish`.
- Home's "Recent imports" list is in no spec, so not built. Add a spec if the client wants it.
