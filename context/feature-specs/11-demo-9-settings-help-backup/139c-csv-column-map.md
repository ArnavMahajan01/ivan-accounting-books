# 139c: CSV Reader With a Column Map

One pure reader for any bank's CSV, told by a column map which column holds what (`decisions/any-bank.md`).

**Client sees:** nothing directly (the screen is 139e).

## Depends On

- 139b

## Implementation

1. `src/import/csv.ts` (pure): split CSV text into rows, with quoted fields, commas and new lines inside quotes, `""` for a quote, CRLF or LF, and a byte order mark.
2. `src/import/column-map.ts`: the `ColumnMap` type and its Zod schema: header rows to skip; the date column and its order (day first by default, or year first); the amount as one signed column, or separate money-out and money-in columns; one or more description columns joined by a space; an optional balance column and bank id column.
3. `readCsvWithMap(text, map)` returns the same `ParsedStatement` as OFX. Amounts go through `parseCents` (with `$`, thousands commas, brackets or a trailing `CR`/`DR` as the bank writes them). Each bad row is a `RejectedLine` naming its row. `accountLastFour` is null; the caller supplies the account.
4. `guessColumnMap(rows)` (pure): a first guess from header names and the values seen (dates, amounts), for the screen to show. It is only a suggestion.
5. Invented fixtures in `tests/fixtures/banks/` for several layouts, and tests for each, including a file where the guess is wrong.

## Rules And Edge Cases

- A date such as 03/04/2026 is 3 April unless the map says year first. An ambiguous file is never guessed silently: the screen asks.
- A row with both money out and money in, or neither, is rejected and named.

## Scope Limits

- No saving the map, no screen (139d, 139e). The Westpac preset waits for client question 16 (spec 059 becomes that preset).

## Check When Done

- `npm test`: every layout reads to the expected lines; bad rows are named; nothing throws on random text.
- The checks in `README.md` ("Every Spec") pass.
