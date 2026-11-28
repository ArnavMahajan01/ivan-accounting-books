# 139b: OFX From Any Bank

Proves the OFX reader reads the files other banks write, and fixes any dialect it does not.

**Client sees:** nothing new. A CommBank or NAB OFX file imports like a Westpac one.

## Depends On

- 139a

## Implementation

1. Invented fixtures in `tests/fixtures/banks/`, one per dialect, written from the OFX standard and the banks' public help pages (`research-notes.md`), never from a real file: the text layout with unclosed tags, the XML layout, a `.qfx` and a `.qbo` file, a credit card (`CCACCTFROM`, `CCSTMTRS`), dates with a time and zone, amounts with a leading `+`, no `FITID`, `NAME` only and `MEMO` only, and an account id with spaces or dashes.
2. `src/import/ofx.test.ts`: each fixture reads to the expected lines, last four digits and period.
3. Fix `src/import/ofx.ts` only where a fixture shows a real gap. Every fix keeps the reader pure and never-throwing.
4. Record in `research-notes.md` which banks' help pages say they export OFX, QFX or QBO, with the date checked.

## Scope Limits

- No CSV (139c). No bank-specific code: a dialect is handled by reading the standard more loosely, never by checking the bank's name.

## Check When Done

- `npm test` reads every fixture. The Westpac fixtures still give the same results.
- The checks in `README.md` ("Every Spec") pass.
