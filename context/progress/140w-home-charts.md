# 140w: Home's Charts, Month by Month

Spec: [140w](../feature-specs/11-demo-9-settings-help-backup/140w-home-charts.md)
Status: Done
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- `getHomeTrends` (service), `home.getTrends` (bridge), `moneyInBankAccountIds` shared with Home's summary.
- `chart-scale.ts`, `HomeTrends.tsx`, `HomeTrends.css`; on Home under To do and Numbers.
- `--color-chart` token: `#4f46e5` light, `#7c7ff2` dark, both passing the dataviz skill's validator; the dark brand `#a5b4fc` failed its lightness band (0.785).

## Verified

- `get-home-trends.test.ts` (3): the months of the year so far, ending today; the last balance is Home's; the months add up to Home's profit; none for new books. `chart-scale.test.ts` (5), `home-trends.test.tsx` (3), the bridge test.
- Looked at in the built app at 1280, light and dark, with the tooltip on a column and on the line; the layout sweep passes at 1100 to 1700.

**Not checked:** a year with many losing months by eye (the negative columns are tested and drawn below the line in the sample's test data).
