# 140n: The First-Launch Walkthrough, Then Google

The author asked on 2026-11-29 for a walkthrough the first time the app opens: where everything is, what to do and what not to do, with arrows and a box. It can be skipped, with a warning. After it, or after skipping, the app offers the Google project steps (spec 140k), which can also be skipped with a warning.

**Client sees:** on first launch, after choosing sample data or his own books, a welcome box, then a stop on each part of the app, then the Google setup.

## Depends On

- 140k, 140l, 140m, 047 (the start choice)

## Implementation

1. `src/renderer/walkthrough/walkthrough-stops.ts`: the stops as data (anchor, page to open, title, text, Do, Do not). In this order, each opening its page first:
   1. Welcome (centred): what the app does in two lines, and that everything stays on this Mac unless he publishes, shares or backs up.
   2. The sidebar: every page is here. Command-1 to 9 jump to them.
   3. Home: the four numbers and what needs doing today.
   4. Bank, Import file: bring in a statement from his bank (OFX or CSV). **Do not** edit the file before importing.
   5. To review: give each line an account and post it. **Do** check the GST code. Undo is there for the last post.
   6. Transactions: everything posted, and its history. **Do not** worry about mistakes: a change is kept in the history, never lost.
   7. Rules: lines he gets every month can be posted for him.
   8. Reports: profit and loss, balance sheet, the BAS worksheet. **Do** close and lock a quarter once the BAS is lodged. **Do not** lock it before.
   9. Shared sheets and Accountant changes: what the accountant sees, and his edits waiting for a yes or no. Nothing he types changes the books until accepted.
   10. Settings, Backups: **Do** turn on backups. **Do** keep the recovery key somewhere safe: without it a backup cannot be opened.
   11. Help, and the Help button on every page: every guide, and Play the walkthrough again.
2. `src/renderer/walkthrough/Walkthrough.tsx`, mounted in `AppLayout`: starts when `walkthrough.get` says `not-seen` and books are open (after the start choice). Finish saves `finished` (spec 140l).
3. **Skip walkthrough** asks first: "Skip the walkthrough? You can play it again any time from Settings or Help." **Keep going** (default) or **Skip**. Skip saves `skipped`.
4. After Finish or Skip, when no Google project is set up (spec 140j), a box: "Last step: set up Google, so you can send reports to your accountant." **Set up Google now** opens spec 140k's steps. **Not now** shows a warning: "Without Google, you cannot publish reports or share them with your accountant. You can set it up later in Settings, Google." **Go back** or **Skip for now**. Skip for now saves `googleStepsSkipped`.
5. While `googleStepsSkipped` and Google not set up, Home's to-do list (spec 140a) shows "Set up Google" as one of its jobs.

## Rules And Edge Cases

- Sample data and own books get the same walkthrough. With sample data, the numbers pointed at are invented, and the box says so once.
- If the window is too small for a stop, the centred box is used.
- Quitting during the walkthrough leaves it `not-seen`, so it starts again next launch.
- Invented data only in the text and in any guide images.

## Scope Limits

- No tour for each page on its own (the Help button covers that, spec 135).
- No analytics of where he stopped (hard rule 2).

## Manual Check

- First launch on an empty data folder, sample data: every stop opens its page and points at the right thing; Back returns to the stop and page before; Skip asks; the Google box shows; Not now warns, with Go back working.

## Check When Done

- With `walkthrough.json` deleted, the app shows the walkthrough after the start choice. After Finish it does not show again on the next launch.
- Skip asks first; Keep going returns to the same stop.
- After the walkthrough, with no Google project, the Google box shows; Set up Google now opens step 1 of spec 140k; Not now warns; Skip for now adds "Set up Google" to Home.
- `npm run test:layout` includes each stop at the four window sizes.
- The checks in `README.md` ("Every Spec") pass.
