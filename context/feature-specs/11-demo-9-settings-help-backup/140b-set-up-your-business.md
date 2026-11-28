# 140b: Set Up Your Business, and a Live Getting Started

"Start my own books" opens books with no business and no chart of accounts, and no screen can set them up, so his own books cannot be started from the app (review guide, findings row 1). Getting started also marks every step "Coming in a later version", though three of them exist now.

**Client sees:** in new books, Getting started with real buttons: Set up your business (a sheet for name, ABN, GST basis and BAS frequency), Add a bank account, Import a statement, Connect Google. Each is ticked when done.

## Depends On

- 030, 032, 132, 133

## Implementation

1. Bridge `business.setUp` (`src/shared/bridge-contract.ts`, `src/main/handlers.ts`): calls `setupBusiness` (`src/services/setup-business.ts`) with Zod-checked input; refused when the books already have a business.
2. `src/renderer/settings/BusinessCard.tsx`: when the books have no business, "Not set up yet." gets a **Set up your business…** button opening the same form as Change….
3. `src/renderer/pages/GettingStarted.tsx`: each step reads its real state (business set up, bank accounts, any import, Google status) and has its button; "Coming in a later version" goes.
4. Tests for the bridge refusal, the card and the steps.

## Scope Limits

- The QuickBooks move (146 to 148) still brings his real chart and history. This only makes new books usable.

## Check When Done

- With an empty data folder, Start my own books, Set up your business, add a bank account, import a fixture file: each step ticks, and Home shows its numbers.
- `npm run check` passes.
