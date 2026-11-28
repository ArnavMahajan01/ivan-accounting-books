# 140b: Set Up Your Business, and a Live Getting Started

Spec: [140b](../feature-specs/11-demo-9-settings-help-backup/140b-set-up-your-business.md)
Status: Done
Date: 2026-11-29
Branch: feature/11-demo-9-settings-help-backup

## What was done

- Bridge `business.setUp` (`src/shared/bridge-contract.ts`, `src/main/handlers.ts`) calls the existing `setupBusiness`, which writes the business and the default chart in one transaction with its audit row, and refuses books that already have a business. Registered for GST is passed as true (client question 3's assumption, as in the sample).
- `src/renderer/settings/BusinessCard.tsx`: "Not set up yet." now has **Set up your business…**, opening the same form, titled "Set up your business", empty, saving through `business.setUp`.
- `src/renderer/pages/GettingStarted.tsx`: the four steps read their real state (business, active bank accounts, lines imported, Google) and have their button; a done step is ticked. "Coming in a later version" is gone. When Google is not set up in this copy, Connect has no button.

## Verified

- `npm run check` (typecheck, lint, every test): 1,382 tests in 141 files pass. `npm run format:check` clean. `npm run test:layout` passes (3 tests). `npm run test:e2e`: the package check passes (640 files) and both packaged-app tests pass.
- `settings.test.tsx`: in books with no business the card offers Set up, and Save calls `business.setUp` with the typed values, not `business.change`.
- **Walked in the built app** (Playwright on `out/main/index.js`, a new empty data folder, 1280 wide): Start my own books → Getting started with four buttons → Set up → Set up your business… → name and ABN → Save → the sidebar shows the business name and steps 1 and 2 are ticked after adding a card. Screenshots looked at.

**Not checked:** dark mode of the new sheet; the packaged app's first launch by hand.

## Notes

- This closes the gap in the review guide (findings row 1): own books can now be started from the app, with no terminal step.
