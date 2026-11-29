# 140n: The First-Launch Walkthrough, Then Google

Spec: [140n](../feature-specs/11-demo-9-settings-help-backup/140n-walkthrough-stops.md)
Status: Done
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- `walkthrough-stops.ts`: 11 stops (welcome, sidebar, Home's numbers, Import file, To review, Transactions, Rules, Reports, Shared sheets, Backups, Help), each opening its page, with Do and "Watch out" lines where something is easy to get wrong. With sample books, the welcome adds that the numbers are made up.
- Anchors placed: the sidebar's `nav` and its Help link, Home's numbers, Bank's Import file, the Backups card, and a new optional `tour` prop on `PageToolbar` for To review, Transactions, Rules, Reports and Shared sheets (the title bar is there whether the page is full, empty or loading). Four anchor names changed from `-list` to `-page` to say what they point at.
- `Walkthrough.tsx`: `WalkthroughProvider`, mounted in `AppLayout` (so only after the start choice). Starts by itself when `walkthrough.json` says not seen; Finish saves finished, Skip asks first (Keep going, Skip) then saves skipped; both go back to Home. Then, when Google is not set up: "Last step: set up Google" with Not now and Set up Google now (spec 140k's steps); Not now warns ("Leave Google for later?") with Go back and Skip for now, which saves `googleStepsSkipped`. Quitting part way saves nothing, so it starts again. `useWalkthrough().start()` plays it again (140o).
- Home: `setUpGoogleStep` adds "Set up Google" to To do while he chose Skip for now and Google is still not set up.
- `tests/layout/walkthrough-seen.ts`: the other built-app tests mark the walkthrough seen in their throwaway data folder, so it does not cover what they test. `layout.test.tsx` now installs the test bridge, because `AppLayout` asks whether the walkthrough was seen.
- Wording changed after looking: "Don't: Do not worry…" read badly, so warnings are labelled "Watch out:" (as in the Google steps), and the two reassuring lines moved into the text.

## Verified

- `walkthrough.test.tsx` (9 tests): starts when not seen, on Home; not when finished; each stop opens its page and Back goes back; Skip asks and Keep going returns; Skip saves, then Google, Not now warns, Go back; Skip for now saves and the Home job appears; Set up Google now opens the steps; Finish saves and skips the Google step once connected; play again.
- Built app (`tests/layout/walkthrough.spec.ts`): after Start with sample data the walkthrough starts; at 1100 light and 1700 dark every stop except the welcome finds its anchor (not centred), and the layout checks find nothing on any stop; Skip asks, Keep going; the Google step and warning; `walkthrough.json` saved as skipped with Google skipped; after a restart it does not start and Home shows Set up Google.
- `npm run test:layout`: all 5 built-app tests pass, including the 1.3-minute sweep.
- `npm run check`: 1444 of 1445 pass. The failure is the clock-dependent `settings.test.tsx` "says what needs attention" noted in 140k, not this change.
- Looked at the screenshots: the sidebar, To review, Backups (dark, 1700) and the Google warning.

**Not checked:** the empty own-books case by eye (the anchors are on elements that exist when empty, and the box falls back to the middle if one is missing).
