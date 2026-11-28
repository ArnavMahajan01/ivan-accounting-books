# 140g: A Credit Card as a Bank Account

Spec: [140g](../feature-specs/11-demo-9-settings-help-backup/140g-credit-card-accounts.md)
Status: Done
Date: 2026-11-29
Branch: feature/11-demo-9-settings-help-backup

## What was done

- `src/services/add-bank-account.ts`: a bank account's balance may sit in an asset or a liability (a card), never in an account with a role (GST, transfers, receivables, sales). `addBankAccountWithNewLedger` makes a ledger account of its own, named after it, with no GST, in the same transaction (a refusal undoes both). Its code is the first free one counting up in tens from 1000 (bank) or 2000 (card); if all ten are taken he is told to add one in Accounts.
- Bridge `bankAccounts.add` takes an account id or `new-bank` / `new-card`. `bankAccounts.settings` offers unlinked assets and liabilities, with their type.
- `BankAccountsCard.tsx`: **A bank account / A credit card**; **Make a new account for it** is first and chosen; the list shows only accounts of the right type; card wording ("card number").
- Home's bank balance counts asset bank accounts only, so card debt is not taken from it.

## Verified

- `npm run check` (typecheck, lint, every test): 1,382 tests in 141 files pass. `npm run format:check` clean. `npm run test:layout` passes (3 tests). `npm run test:e2e`: the package check passes (640 files) and both packaged-app tests pass.
- `contacts-and-bank-accounts.test.ts`: a card in 2000 is accepted, the GST account refused; a new ledger account 2010 named after the card, with its audit row; a refused card leaves nothing; the code rule. `settings.test.tsx`: the default is a new account, an existing one can be chosen, a card offers only liabilities and sends `new-card`.
- **Walked in the built app:** added "Business Visa", NAB, 9012, as a credit card with a new account: Accounts shows "2010 Business Visa, Liability, $0.00".

**Not checked:** importing and posting a card statement in the running app (the posting rules are the same signed cents as a bank account, and a liability's balance shows as owed, but it was not walked); reconciling a card at a negative statement balance.

## Notes

- Closes findings rows 3 and 4 of the review guide. Client question 4 (does he have a card) still decides whether it is used.
