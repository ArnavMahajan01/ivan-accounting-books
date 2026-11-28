# 20: Findings Log

Write what you find while testing, one row each. **Never real data**: no real amounts, names,
descriptions or account numbers. Say the kind ("a real Westpac OFX, two weeks") instead.

When you want one fixed, copy it to `context/current-issues.md` (what was done, what was expected,
what happened, where) and ask Claude to fix it. Mark it here as "moved".

Severity: **P0** wrong money or lost data; **P1** blocks a task or a demo; **P2** confusing or ugly;
**P3** nice to have.

| # | Date | File / step | Screen or command | What I did | Expected | What happened | Severity | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | 2026-11-28 | 15 | First launch, "Start my own books" | Chose own books | A way to set up the business | No business, no chart, no button. Workaround: `npm run ledger -- init` | P1 | Fixed 2026-11-29, spec 140b |
| 2 | 2026-11-28 | Step 5 | Command-? | Pressed Command-Shift-/ | Help opens | macOS opens its Help menu search first; click "Accounting Books Help" | P3 | Found by the author |
| 3 | 2026-11-28 | Bank accounts | Settings, Add bank account… | Tried to link a credit card | A card can be added like a bank account | Refused: `add-bank-account.ts` allows only an asset account, and a card is a liability (2000). Client question 4 expects a card | P1 | Fixed 2026-11-29, spec 140g |
| 4 | 2026-11-28 | Bank accounts | Settings, Add bank account… | Looked at "Its balance is kept in" | Only bank-type accounts offered | Every free asset is offered (Accounts receivable, Materials on hand, Plant and equipment, …), so a wrong pick is easy | P2 | Fixed 2026-11-29, spec 140g |
| 5 | 2026-11-28 | Step 8 and 9.7 | To review, "Do this every time?" | Posted the three TOTAL TOOLS MASCOT lines | The offer to make a rule | No offer. The code (`ToReviewPage.tsx` around line 170, `ruleOfferFor` in `src/services/rules.ts`) only asks after **one line posted on its own**, when at least 2 lines with the same words went to the same account, and no rule fits yet. Posting in a group never asks. Likely expected; decide whether a group post should offer it too. Retest: fresh sample, post the Total Tools lines one at a time with Return | P3 | Question for the author |
| 6 | 2026-11-28 | Step 10 | Transactions, Change and Move, then the panel's History | Changed a posted line's account | "Account changed from X to Y" | Shows that it changed, with date and time, but not from which account to which. Likely `entry-diff.ts` compares lines by position only when the line count is unchanged | P2 | Fixed 2026-11-29, spec 140e |
| 7 | 2026-11-28 | Step 6 (CommBank test) and 11.2 | Bank, Import file, CSV, "This file is for" | Imported `split-debit-credit.csv` meaning it for CommBank ··5678 | Lines in CommBank | The 3 lines (+$4,180.00, −$3,300.00, −$2.50, net +$877.50) went into Business One ··4821. Reconcile caught it. Not known yet whether Business One was pre-selected or picked by mistake. If pre-selected, the sheet should make him choose | P1 | It was pre-selected. Fixed 2026-11-29, spec 140f |
| 8 | 2026-11-28 | Step 11.2 | Bank, Reconcile, 26/11/2026, $22,373.35 | Followed the Demo 5 script's reconcile at 26/11 | The difference is only the lines still waiting | The sample "runs on to today" and adds invented entries after 23 Nov (here "Invoice payment" +$1,820.00 on 24/11 and "Materials" −$610.00 to Suspense on 26/11). The bank files were made on 23 Nov and lack them, so on any later day the 26/11 reconcile cannot agree. The Demo 5 script's step 8 will not read true at the demo | P2 (demo) | Decide: hold the sample to 23 Nov for demos, or add these to the fixture files, or reword the script |
| 9 | 2026-11-28 | Step 15 | Invoices, linked folder | Looked at how real issued invoices are saved by the Admin Dashboard | A data file this app can import | The Admin Dashboard saves issued invoices **as PDFs only**. This app imports the versioned JSON exchange file (spec 125); a PDF is only attached. Not a bug here: the Admin Dashboard's export (`context/admin-dashboard-invoice-export.md`) is not built, and `decisions/admin-dashboard-link.md` is unsigned. Until it is, no real invoice can arrive. Reading PDFs instead was not an option in the decision (amounts read from a page layout are unreliable for GST) | P1 for go-live | For the author: sign the decision, place and build the export in the Admin Dashboard project |
| 10 | 2026-11-29 | Review fixes | Home | Looked for every message on Home | Everything that needs him | Reconcile, BAS, accountant changes, Google sign-in and invoices waiting never reached Home | P2 | Fixed 2026-11-29, spec 140a |
| 11 | 2026-11-29 | Review fixes | Rows, Next button | Hovered rows; looked at Next | A hand on clickable rows; Next's arrow level | No hand; arrow sat low | P2 | Fixed 2026-11-29, spec 140c |
| 12 | 2026-11-29 | Review fixes | Help at full screen and at 1100 | Opened a guide | Fits the window | Narrow column at full screen; title under the buttons at 1100 and 1280 | P2 | Fixed 2026-11-29, spec 140d |
| 13 | 2026-11-29 | Review fixes | Rules | Asked whether rules care about capital letters | Not case-sensitive | Already not case-sensitive: rules, suggestions, payees and duplicates all compare in capitals (`src/domain/rules.ts`, `payees.ts`, `duplicates.ts`) | — | No change needed |

## Questions that came up

Things that are not bugs but need a decision. Move product questions to
`context/client-questions.md` (with a safe assumption) or to file 19, section B.

| # | Date | Question | For |
|---|---|---|---|
| | | | |
