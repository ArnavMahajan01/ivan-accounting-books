# 140g: A Credit Card as a Bank Account

A bank account's balance may only sit in an asset account, so a business credit card (a liability) cannot be added, and its statement cannot be imported (review guide, findings row 3; client question 4). The list for "Its balance is kept in" also offers every free asset, such as Accounts receivable, which is easy to pick by mistake (findings row 4).

**Client sees:** Add bank account… offers **Make a new account for it** first, then unused accounts for cash or cards; a credit card can be added and its statement imported, posted and reconciled like any other.

## Depends On

- 055, 133

## Implementation

1. `src/services/add-bank-account.ts`: accept an asset or a liability ledger account. Optionally create a new ledger account (next free code in its range, named after the bank account) in the same transaction.
2. `src/services/bank-accounts-settings.ts`: the offered accounts are unlinked asset or liability accounts, without receivables, the GST account or the transfers account (by `account_role`, never by code).
3. `src/renderer/settings/BankAccountsCard.tsx`: a **Bank account / Credit card** choice and the new first option.
4. Home's bank balance counts asset bank accounts only, so card debt is not taken from it.
5. Tests: a card added, a purchase posted lowers what is owed the right way, reconcile at a negative statement balance.

## Check When Done

- Add a card, import `tests/fixtures/banks/credit-card-lower-case.ofx` (its last four), post a line, the card's balance in Accounts is what is owed.
- `npm run check` passes.
