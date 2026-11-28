# 140a: Home Shows Every Job

Home's To do list shows everything that needs him, so he never has to visit each page to find out. Today six jobs exist in `src/domain/next-steps.ts` but only three are switched on, and some messages (Google, new invoices in the linked folder) never reach Home. Raised by the author on 2026-11-28 while reviewing (`context/review-guide/`).

**Client sees:** Home's To do also lists accountant changes waiting, a bank account to reconcile, the BAS for a quarter that has ended, new invoices waiting in the linked folder, and Google asking him to sign in again.

## Depends On

- 049, 085, 094, 096, 116, 127, 137

## Implementation

1. `src/services/get-home-summary.ts`: switch on `reconcile`, `bas-due` and `accountant-changes` in `AVAILABLE_NEXT_STEPS`, and pass real inputs: bank accounts whose last import's closing balance date is after their last reconciliation (`latestBatchForAccount`, `lastReconciledDate`); the latest BAS period that has ended and is not locked, with its due date (`basDueDate`); `countWaiting` for accountant changes.
2. `src/renderer/pages/HomePage.tsx`: two jobs that live in the main process are read through existing bridge calls and added to the list: `google.getStatus` (only when it is `needs-sign-in`), and `invoices.checkFolder` (only when new documents are waiting). A failed call adds nothing.
3. `src/renderer/pages/next-step-text.ts` and `NextStepsList.tsx`: the words and the one button for each new job, in the words the pages use.
4. Tests: `next-steps.test.ts` and `home.test.tsx` cover each new job, and its absence when nothing is due.

## Rules And Edge Cases

- A job appears only when there is something to do. Google not connected at all is not a job (he may never share sheets).
- The BAS job names the period and its due date in words, and opens Reports.
- Order: review, reconcile, accountant changes, new invoices, overdue invoices, BAS, back up, Google.

## Scope Limits

- No new screen and no new stored data. Home's numbers do not change (the GST owing question stays open in the tracker).

## Check When Done

- In the sample books, Home lists the BAS for Jul–Sep 2026 until it is locked, and a reconcile job after an import.
- `npm run check` and `npm run test:layout` pass.
