# 140a: Home Shows Every Job

Spec: [140a](../feature-specs/11-demo-9-settings-help-backup/140a-home-shows-every-job.md)
Status: Done
Date: 2026-11-29
Branch: feature/11-demo-9-settings-help-backup

## What was done

- `src/services/get-home-summary.ts`: `reconcile`, `bas-due` and `accountant-changes` switched on with real inputs. Reconcile: an active bank account whose last import's closing balance is newer than its last reconciliation. BAS: the last BAS period that has ended and is not locked, with its usual due date (`basDueDate`), shown only when the books hold an entry on or before its end (new `countEntriesOnOrBefore` in `src/data/journal-queries.ts`). Accountant changes: shown only while some wait.
- `src/renderer/pages/HomePage.tsx`: Google asking to sign in again (`google.getStatus`) and documents waiting in the linked invoices folder, or a folder that cannot be read (`invoices.checkFolder`), added as jobs. A failed call adds nothing.
- `NextStepsList.tsx`: jobs to do first, then these, then ticked ones; "You are up to date" only when nothing waits.
- Choice where the spec left room: "Google not connected" is not a job, since he may never share sheets.

## Verified

- `npm run check` (typecheck, lint, every test): 1,382 tests in 141 files pass. `npm run format:check` clean. `npm run test:layout` passes (3 tests). `npm run test:e2e`: the package check passes (640 files) and both packaged-app tests pass.
- `views.test.ts`: the sample's Jul–Sep 2026 BAS is a job until that quarter is locked; accountant changes are not a job when none wait. `import-file.test.ts`: after an import, reconcile Business One is a job. `next-step-text.test.ts`: the Google and invoice-folder jobs, and none when nothing is due.
- Two existing tests that pinned the old job list were updated to include the jobs this spec switches on.

**Not checked:** the Google and invoice-folder jobs on Home by eye in the running app; the BAS job's wording with the client.

## Notes

- On the sample books the BAS job says Jul–Sep 2026 is overdue (due 28/10/2026), which is true of the invented books until the quarter is locked.
