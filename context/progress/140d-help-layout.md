# 140d: Help Fits Every Window

Spec: [140d](../feature-specs/11-demo-9-settings-help-backup/140d-help-layout.md)
Status: Done
Date: 2026-11-29
Branch: feature/11-demo-9-settings-help-backup

## What was done

- `tests/layout/layout-sweep.spec.ts` opened `import-a-westpac-file`, a guide renamed by 139f, so the sweep had been checking the "That guide does not exist" page. It now opens `import-a-bank-statement`. No link in the app pointed at the old name (searched).
- `tests/layout/page-checks.ts`: a new check, that a toolbar's title and label never lie under its buttons or run out of their box. Before the fix it failed at 1100 and 1280 ("Bring in a statement from your bank" under All guides and Star; "Sample data" under Tags…).
- `PageToolbar.css`: the toolbar wraps, the title may break onto two lines, and the buttons move to a second line when both do not fit. Shared by every page.
- `HelpPage.css`: a guide's card is as wide as other pages, with the text in one centred column (`--size-reading-width`, a new token, 40rem).
- `PageHelp.tsx` / `.css`: under 1500 wide, a scrim dims the page behind the page's Help panel, and a click on it closes the panel, as Escape does.

## Verified

- `npm run check` (typecheck, lint, every test): 1,382 tests in 141 files pass. `npm run format:check` clean. `npm run test:layout` passes (3 tests). `npm run test:e2e`: the package check passes (640 files) and both packaged-app tests pass.
- The new check failed before the change and passes after it. Help guide screenshots at 1100 and 1700 looked at: no overlap, and the column centred.

**Not checked:** the scrim by eye at 1100 (the sweep's page-help screenshot opens the panel, but the scrim was not looked at separately); dark mode of the Help page after the change.

## Notes

- The sweep's earlier passes did not cover the Help reader at all, because of the renamed guide.
