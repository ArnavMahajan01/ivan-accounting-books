# 140e: History Says What Changed From and To

After **Change** or **Move** in Transactions, the history shows that the entry changed but not from which account to which (`context/current-issues.md`). `describeEntryChange` (`src/domain/entry-diff.ts`) compares lines by position, and only when the count is the same, but a change rebuilds the entry and can add or drop the GST line or reorder the lines.

**Client sees:** "Account changed from Tools and small equipment to Office supplies", and "GST changed from $0.00 to $10.00" when it did.

## Depends On

- 040, 052, 083

## Implementation

1. `src/domain/entry-diff.ts`: compare the lines by account, not position. The caller passes the GST account id. Accounts that left and arrived (other than the GST account) pair into "Account changed from X to Y" when one left and one arrived, otherwise "X removed" and "Y added"; the GST account's total is compared on its own; payee and total as now.
2. The callers (`src/services/get-transaction.ts` or wherever history is built) pass the GST account.
3. Tests: a change that adds the GST line, one that drops it, reordered lines, a payee change, and nothing changed.

## Check When Done

- In the app, Change on a no-GST line to a GST account: history says the account and the GST changed, from and to.
- `npm run check` passes. The issue is removed from `current-issues.md`.
