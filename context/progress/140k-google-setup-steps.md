# 140k: Set Up Your Google Project, Step By Step

Spec: [140k](../feature-specs/11-demo-9-settings-help-backup/140k-google-setup-steps.md)
Status: Done, apart from the author's run against the real console
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- `src/renderer/sheets/google-setup-steps.ts`: the 8 steps as data (what to do, a "Watch out" line where something is easy to get wrong, the console page to open, the permission to copy).
- `src/renderer/sheets/GoogleSetupSheet.tsx`: one step at a time on the shared `Sheet`, "Step 3 of 8", Close, Back, Next. The step reached is kept while the app is open. Step 7 has two masked fields (no Show button, no autocomplete or spell check), emptied on Save and on Close. Refusals name the field.
- `src/shared/google-setup-pages.ts` and the bridge function `google.openSetupPage`: the screens ask for a page by name from a fixed list of six console addresses; only the main process opens it, through the existing https-only `openInBrowser`.
- `GoogleCard.tsx`: Not set up, with Set up Google…; with his own project saved, "Uses your own Google project" with Change… (opens at the paste step) and Remove… (asks first, then `google.clearClient`). After the last step, Connect Google closes the sheet and connects.
- Guide `connect-google.json`: a new first section "Make your Google project (once)", and new lines under "If something goes wrong".
- No images: the spec allows them, but a real console screenshot could hold a real id.

## Verified

- `npm run check`: typecheck and lint pass; 1421 of 1422 tests pass. The one failure is `settings.test.tsx` "says what needs attention", which is not from this change: its pretend last backup (21 November, 09:14) counts as 8 days old after 09:14 on 29 November, so a second attention line appears. It passed earlier the same morning. Listed for the author.
- `google-setup.test.tsx` (8 tests): Set up offered when not set up; Next through all 8 and Back to 1; the "Watch out" text and the named console page; Copy of the permission; masked fields, Save sends once, fields emptied, neither value on screen after; a wrong id named and the step kept; the step remembered after closing; Change opens step 7 and Remove asks first.
- Built app (`tests/layout/google-setup.spec.ts`, real Google code, throwaway data folder): steps 1 to 7, an invented id saved through the real Keychain, `google-client.bin` holds neither value in readable form, "Not connected" and "Uses your own Google project" after a restart, Remove… deletes the file, and the log holds neither value. The layout checks found no problem on the paste step and a warning step at 1100 and 1700 wide, light and dark.
- Looked at the screenshots: Copy first wrapped away from its text and the browser icon sat high; fixed (Button `icon`, the copy text and Copy kept together), and looked at again.

**Not checked:** the steps against the real Google Cloud console, clicking through with a real account (the author's spec 106 run). The six console addresses were not opened.
