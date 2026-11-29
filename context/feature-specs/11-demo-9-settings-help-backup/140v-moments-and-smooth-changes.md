# 140v: Moments of Done, and Smooth Changes of Place

The author asked (2026-11-29) for the app to be more appealing with motion, and on seeing the list of ideas asked for all of them. This spec is the motion; Home's charts, which also need new figures from the books, are 140w. No motion library: CSS, the motion tokens and the browser's own View Transitions, all off under reduced motion.

**Client sees:** a tick drawing itself when To review is emptied ("All caught up"), when an account is reconciled, and when a file is imported; the lock snapping shut on a quarter; Home's numbers counting up when the app opens and to new values after a change, a report's totals counting to a new period, the reconcile difference counting down to a green $0.00; the sidebar's highlight sliding between pages, pages fading and rising in; a transaction row growing into its panel and a report figure into its lines; a posted row glowing and fading, the rows below sliding up, Undo arriving; the sidebar's count bumping when it changes; a soft light over loading placeholders; light and dark blending instead of snapping.

## Depends On

- 140p, 140u (motion tokens, small motion, hover), 068 to 075 (To review), 087 (reconcile), 096 (lock), 064 (import)

## Implementation

1. `src/renderer/motion/`: `view-transition.ts` (`withViewTransition`, `growFrom`, `reducedMotion`), `use-count-up.ts` and `CountUp.tsx` (counting, Home's figures remembering what was last shown this session), `use-changes.ts`, `DoneCheck.tsx`, `motion.css` (view-transition rules, the drawn tick, bump, arrive, shimmer, theme blend).
2. `use-route.ts`: one hash listener for the window, so a page change is one view transition; `AppLayout` names the page area, `Sidebar.css` the highlight. `Sidebar.tsx`: the count bumps on change.
3. `use-bridge.ts`: `reload({ smooth: true })` blends the old list into the new. `Table.tsx`: `data-row-key` on each row, and `rowsSlide`, a view-transition name per row.
4. To review: the leaving row's glow, rows sliding up, Undo arriving, and "All caught up" with the lines posted while the page was open. Reconcile: the difference counts, green at $0.00, with a tick. Quarter close: the lock snaps shut with a ring. Import: a tick on the done sheet. Transactions and reports: `growFrom` into the panel and the lines.
5. Home's numbers and report totals count; table and Home placeholders shimmer; `AppearanceCard` blends the theme. `self-check.ts` waits for Home's numbers to land before reading them. `ui-context.md` "Motion" records the author's decision.

## Rules And Edge Cases

- Screen readers get the final value while a number counts, never the steps.
- "All caught up" shows only after posting on this visit; arriving at an empty To review keeps the calm empty state.
- A detail already open blends into the next one instead of growing again.
- Where the browser has no View Transitions (the unit tests' DOM), changes are simply made.

## Scope Limits

- No motion library. No confetti or bounce.

## Check When Done

- Unit tests: All caught up after the last post; everything else unchanged. `npm run check`, `npm run test:layout` and `npm run test:e2e` pass.
- Looked at in the built app: counting, a page change, a row growing into its panel, an import's tick, rows leaving To review, light and dark.
- The checks in `README.md` ("Every Spec") pass.
