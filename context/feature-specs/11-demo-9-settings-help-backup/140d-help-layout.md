# 140d: Help Fits Every Window

At full screen a guide is a narrow column pinned to the left; at 1100 wide the page's Help panel lies over the page's toolbar and table with nothing separating them, so the two look broken. The layout sweep did not catch it because it opened a guide that no longer exists (`import-a-westpac-file`, renamed by 139f). Raised by the author on 2026-11-28.

**Client sees:** a guide centred with a comfortable line length at any size; on a narrow window, the page's Help panel clearly on top of a dimmed page, closed by clicking the page or Escape.

## Depends On

- 028, 134, 135

## Implementation

1. `tests/layout/layout-sweep.spec.ts`: open `import-a-bank-statement` (done 2026-11-28), so the sweep checks a real guide.
2. `src/renderer/pages/HelpPage.css`: the reader column is centred in its surface, with its toolbar (back, star, tags, Keep on screen) wrapping instead of overlapping.
3. `src/renderer/guides/PageHelp.tsx` and `PageHelp.css`: below 1500 wide, a scrim over the page behind the panel; a click on it closes the panel, as Escape does. From 1500, unchanged.
4. Screenshots at 1100 and 1700 looked at, light and dark.

## Check When Done

- `npm run test:layout` passes with the real guide; the screenshots show no overlap.
- `npm run check` passes.
