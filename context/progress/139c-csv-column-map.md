# 139c: CSV Reader With a Column Map

Spec: [139c](../feature-specs/11-demo-9-settings-help-backup/139c-csv-column-map.md)
Status: Done
Date: 2026-11-28
Branch: feature/11-demo-9-settings-help-backup

## What was done

- **`src/import/csv.ts` (pure):** splits CSV into rows, keeping each row's line in the file. It handles quoted cells with commas, `""` and line breaks, CRLF or LF, and a byte order mark, and skips blank lines.
- **`src/import/column-map.ts`:** the `ColumnMap` and its Zod schema:
  - rows to skip;
  - the date column and day-first or year-first;
  - one signed amount column, or separate money-out and money-in columns;
  - one to five description columns;
  - an optional balance column and bank id column.
- **`src/import/csv-reader.ts` (pure, never throws):** `readCsvWithMap` returns the same statement as the OFX reader, with format `csv` and no account number (the client picks the account, spec 139d).
  - Dates: 3/11/2026, 03-11-2026, 03.11.26, 03 Nov 2026, 3-Nov-26, or 2026-11-03 when year first. A time after the date is ignored. The order is never guessed.
  - Amounts: signs, brackets, `$` and thousands commas, `$-12.30`, `+12.30`, and `12.30 CR` / `12.30 DR`. Money out in its own column may be written positive or negative.
  - A row it cannot read is named by its line and reason. A new reason, **two-amounts**, covers a row with both columns filled, with its words in the import sheet.
- **`src/import/column-guess.ts`:** `guessColumnMap` makes a first guess for the screen, and says when the date order cannot be told (every day and month 12 or under). It finds:
  - a header row;
  - the date column;
  - debit and credit columns by name, or one amount column;
  - the balance;
  - the description by name, or the longest text;
  - a transaction id.
- `ParsedStatement.accountLastFour` may now be empty for a CSV; the import service refuses such a file until 139d lets him choose the account. `IMPORT_FORMATS` gains `csv`.
- Six invented CSV layouts in `tests/fixtures/banks/` (listed in its README).

## Verified

- `csv-reader.test.ts` (10):
  - splitting;
  - every date and amount form;
  - each layout read with its map;
  - bad rows named by line;
  - random text never throws;
  - the guess right for four layouts, not sure on ambiguous dates, and a guess reading its own file.
- `npm run check`: 1,361 tests pass.

## Notes

- A CSV's closing balance is not taken from its balance column yet: banks list rows newest first or oldest first, so which row is the last is not certain. Each line keeps its balance.

**Not checked:** a real CSV from any bank (hard rule 3). The guess is only a suggestion; the screen (139e) has him confirm it.
