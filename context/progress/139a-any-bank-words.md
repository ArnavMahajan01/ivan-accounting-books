# 139a: Any Bank: Words and File Types

Spec: [139a](../feature-specs/11-demo-9-settings-help-backup/139a-any-bank-words.md)
Status: Done
Date: 2026-11-28
Branch: feature/11-demo-9-settings-help-backup

## What was done

- **Screens say "your bank":** the Bank page, the drop zone, the import messages, Getting started on Home, the reconcile sheet and the components page say "your bank" or "your online banking", never Westpac.
- **The drop zone:** "An OFX, QFX or QBO file from any bank, for one account". With no bank accounts, the Bank page points to Settings, Bank accounts.
- **The file chooser:** "Bank statement (OFX, QFX, QBO, CSV)". What the file holds still decides how it is read.
- **Bank names are data:** adding a bank account asks for the bank by name, with common Australian banks suggested (built with spec 133).
- **A guard test** (`tools/no-bank-name-in-screens.test.ts`) fails if code outside comments, sample data and the suggestion list names Westpac. Until 139f renames it, the import guide's id is allowed.
- Comments in the OFX reader, the registry and the file reader say what they read for any bank.

## Verified

- `npm run check`: 1,345 tests pass. Two screen tests that quoted the old words were updated to the new words; what they check is unchanged.
- The guard test fails on the old code and passes now.

**Not checked:** the screens looked at again (wording only; done with 139e's look).
