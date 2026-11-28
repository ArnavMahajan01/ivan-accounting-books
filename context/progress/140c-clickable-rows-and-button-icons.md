# 140c: Clickable Rows Look Clickable, and Button Icons Line Up

Spec: [140c](../feature-specs/11-demo-9-settings-help-backup/140c-clickable-rows-and-button-icons.md)
Status: Done
Date: 2026-11-29
Branch: feature/11-demo-9-settings-help-backup

## What was done

- `Table.tsx` / `Table.css`: rows that open something get `table__row--clickable`, with the hand cursor and a brand-tinted hover; rows that open nothing no longer change on hover.
- `styles.css`: one base rule gives the hand to every enabled button, link, summary, select, tick box and radio, and labels around them, so figures and names inside rows read as clickable.
- `Button.tsx`: `iconAfter`, drawn after the label with the same icon class. Transactions' **Next** uses it; its own arrow class is removed.

## Verified

- `npm run check` (typecheck, lint, every test): 1,382 tests in 141 files pass. `npm run format:check` clean. `npm run test:layout` passes (3 tests). `npm run test:e2e`: the package check passes (640 files) and both packaged-app tests pass.
- `Table.test.tsx`: the clickable class only on tables whose rows open something. `basic-components.test.tsx`: `iconAfter` renders after the label, as an icon.
- The search for other icons placed inside a button's label found only Next.

**Not checked:** the cursor by eye (screenshots do not show the pointer).

## Notes

- Mac apps often keep the arrow over list rows; the hand was asked for by the author.
