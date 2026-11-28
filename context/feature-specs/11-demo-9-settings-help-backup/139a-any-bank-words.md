# 139a: Any Bank: Words and File Types

The screens, messages and file chooser stop saying "Westpac", so a file from any bank reads naturally (`decisions/any-bank.md`).

**Client sees:** "Import a statement file from your bank", and each bank account named with its own bank.

## Depends On

- 139

## Implementation

1. Renderer wording: `BankPage.tsx`, `import/import-text.ts`, `SettingsPage.tsx`, `ReconcileSheet.tsx`, `GettingStarted.tsx` say "your bank" or the bank account's `bank` name, never "Westpac".
2. `src/main/index.ts`: the file chooser's filter is "Bank statement (OFX, QFX, QBO, CSV)" with those extensions. The contents still decide the reader (`src/import/registry.ts`).
3. The add-bank-account form (spec 055) asks for the bank's name as free text, with common Australian banks offered as suggestions.
4. A search test in `tools/`: no "Westpac" in `src/` outside fixtures, comments, the sample data's own bank name and presets.

## Scope Limits

- No new reader here (139b and 139c). Guides are updated in 139f.

## Check When Done

- The Bank page, an import error and the file chooser say "your bank". A bank account set up as "CommBank" shows CommBank.
- The checks in `README.md` ("Every Spec") pass.
