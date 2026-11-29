# 140l: The App Remembers Whether The Walkthrough Was Seen

Spec: [140l](../feature-specs/11-demo-9-settings-help-backup/140l-walkthrough-seen.md)
Status: Done
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- `src/shared/walkthrough.ts`: the states (`not-seen`, `finished`, `skipped`), `googleStepsSkipped`, and a strict Zod schema shared by main and the screens.
- `src/main/walkthrough.ts`: `walkthrough.json` in the data folder, beside `appearance.json`, mode 0600; a missing or broken file reads as not seen. Kept outside the books, so sample data and restoring never reset it.
- Bridge `walkthrough.get` and `walkthrough.set` (the input is the strict schema), through the handlers' `system` dependencies, wired in `src/main/index.ts`.

## Verified

- `walkthrough.test.ts`: no file, each state kept, four untrustworthy files read as not seen.
- `bridge.test.ts`: get, set, and refusal of an unknown state or an extra field.
- Typecheck and lint pass; `src/main` tests 166 pass.
