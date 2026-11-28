# 140c: Clickable Rows Look Clickable, and Button Icons Line Up

A row that opens something shows no hand cursor, and its hover tint is faint, so he cannot tell it can be clicked. The Transactions **Next** button's arrow sits inside the label and drops below the text. Raised by the author on 2026-11-28.

**Client sees:** the hand cursor and a clear hover on every row that opens something; Next's arrow level with its word.

## Depends On

- 021, 022

## Implementation

1. `src/renderer/components/Table.tsx`: rows get `table__row--clickable` when `onRowClick` or `onRowAction` is given. `Table.css`: that class has `cursor: pointer` and a stronger hover from the existing tokens. Rows that open nothing keep the arrow cursor.
2. `src/renderer/components/Button.tsx`: an `iconAfter` prop, drawn after the label with the same `button__icon` class. `TransactionsPage.tsx` uses it for Next.
3. Other clickable non-button elements found in the sweep (guide rows, contact names) get the same cursor.
4. Tests: the class is present only on clickable tables; `iconAfter` renders after the label.

## Check When Done

- Hovering a Transactions, Accounts or Contacts row shows the hand and the tint; Next's arrow is centred on its word.
- `npm run check` and `npm run test:layout` pass.
