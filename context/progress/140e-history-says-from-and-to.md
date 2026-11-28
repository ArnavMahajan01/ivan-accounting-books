# 140e: History Says What Changed From and To

Spec: [140e](../feature-specs/11-demo-9-settings-help-backup/140e-history-says-from-and-to.md)
Status: Done
Date: 2026-11-29
Branch: feature/11-demo-9-settings-help-backup

## What was done

- `src/domain/entry-diff.ts`: lines are compared by account, not by position. One account out and one in reads "Account changed from X to Y"; otherwise "X removed" and "Y added"; an account on both with a new amount, when the total did not move, says its amounts; the GST account is described on its own ("GST changed from $1.00 to $0.00"); payee and total as before.
- `src/services/get-transaction.ts` passes the GST account (by role).
- Cause of the reported bug: Change and Move rebuild the entry, which can add or drop its GST line, and the old comparison then said at most "The lines of the entry changed".

## Verified

- `npm run check` (typecheck, lint, every test): 1,382 tests in 141 files pass. `npm run format:check` clean. `npm run test:layout` passes (3 tests). `npm run test:e2e`: the package check passes (640 files) and both packaged-app tests pass.
- `entry-diff.test.ts`: a change that adds the GST line, one that drops it, the same lines reordered, a split. `reconcile-and-fix.test.ts`: posting a fee with GST and moving it to Bank fees now reads "Account changed from … to …" and "GST changed from $1.00 to $0.00" (the old code failed this).
- One existing expectation changed: a split that also dropped the payee now says so, which is true of that example.

**Not checked:** the panel by eye after a Change in the running app.

## Notes

- Removed from `context/current-issues.md`.
