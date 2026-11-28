# 139e: "Match Your Bank's Columns" Screen

The first time a CSV comes from a bank account, the client confirms which column is which, on his own file (wireframe W14, from F03's brainstorm).

**Client sees:** his file's first rows, with a choice above each column (Date, Description, Amount, Money out, Money in, Balance, Ignore), and the preview below.

## Depends On

- 139d

## Implementation

1. When a dropped or chosen file is CSV, the import sheet asks which bank account it is for, then shows the first rows with the guessed map (139c).
2. A choice above each column; day first or year first when the dates allow both; how many rows to skip at the top.
3. Below it, the same preview as every import, updated as he changes a column. Import saves the map for that bank account.
4. Next time the same layout comes from that account, the import skips straight to the preview, with "Change columns" to reopen the map.

## Scope Limits

- One map per bank account. No sharing maps between accounts.

## Check When Done

- e2e: an invented CSV is mapped, imported, and a second file from the same account goes straight to the preview.
- Looked at at 1100 and 1440, light and dark. Impeccable `critique`.
- The checks in `README.md` ("Every Spec") pass.
