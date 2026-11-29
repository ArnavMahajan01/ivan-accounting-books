# 140v: Moments of Done, and Smooth Changes of Place

Spec: [140v](../feature-specs/11-demo-9-settings-help-backup/140v-moments-and-smooth-changes.md)
Status: Done
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- `src/renderer/motion/`: view transitions (`withViewTransition`, `growFrom`), counting numbers, the drawn tick, the shared motion styles.
- Page changes go through one view transition (`use-route.ts`): the sidebar highlight slides, the page fades and rises. The sidebar count bumps on change.
- To review: posted rows glow and fade, the rest slide up (`reload({ smooth: true })`, `Table` `rowsSlide`), Undo arrives, "All caught up" after the last post. Reconcile: the difference counts and turns green with a tick at $0.00. Quarter close: the lock snaps shut. Import: a tick on the done sheet. A transaction row grows into its panel; a report figure into its lines.
- Home's numbers count (from the last value shown this session, or from zero on opening the app); report totals count; placeholders shimmer; light and dark blend.
- `ui-context.md` "Motion" updated to the author's decision (moments up to about a second; the loading shimmer is the one loop).

## Verified

- `npm run check`: 1,468 tests pass, typecheck and lint clean; `npm run format:check` clean.
- `npm run test:layout`: 5 pass. It first caught Home scrolling sideways at 1100: the screen readers' copies (absolutely placed, visually hidden) sat below the window and made it scroll; fixed by giving the chart and the counting number a positioned parent.
- `npm run test:e2e`: 2 pass (11.5 s); the self-check now waits for Home's numbers to finish counting.
- Looked at in the built app at 1280: Home counting with the line drawing and columns growing; a page change; a row growing into its panel; the import tick drawing; two posted rows fading in To review; Home in dark.

**Not checked:** "All caught up" and the lock closing by eye in the built app (covered by the unit test, and the lock by reading the CSS); reduced motion by eye; the theme blend by eye.
