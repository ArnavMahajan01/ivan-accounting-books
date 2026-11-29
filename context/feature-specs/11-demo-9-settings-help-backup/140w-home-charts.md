# 140w: Home's Charts, Month by Month

The author asked (2026-11-29) for charts on Home that draw themselves in. Two, for the financial year so far: money in the bank at the end of each month, and each month's profit. Built to the dataviz skill.

**Client sees:** under To do and Numbers, "FY 2026–27, month by month": a line of money in the bank with a light wash under it and its latest figure, and a column for each month's profit (a loss below the line). The line draws left to right and the columns grow one after another. Pointing at a month shows its figure; the other columns step back.

## Depends On

- 048 (Home's numbers), 090 (months of a period), 140g (money in the bank only, not a credit card)

## Implementation

1. `src/shared/views.ts`: `HomeTrends`, `HomeTrendMonth`. `src/services/get-home-trends.ts`: each month from 1 July to today, the bank balance at its end (the accounts `moneyInBankAccountIds` gives, now shared with Home's summary) and its profit, from the journal lines.
2. Bridge `home.getTrends` (contract, handler, test bridge sample).
3. `src/renderer/home/chart-scale.ts`: clean ticks, compact axis money, the y scale. `HomeTrends.tsx` and `HomeTrends.css`: both charts, the hover tooltip, a table of the figures for screen readers; on Home under the overview.
4. Tokens: `--color-chart`, `#4f46e5` in light and `#7c7ff2` in dark, both passing the dataviz skill's validator (lightness band, chroma, at least 3:1 on the surface). The dark brand `#a5b4fc` failed its lightness band, so the chart has its own token.

## Rules And Edge Cases

- One series each: no legend, the title says what is drawn. Labels in text colours, never the chart's.
- 2px line, 10% wash, end dot with a 2px surface ring; columns at most 24px, 4px rounded at the value's end, square at the baseline; hairline solid gridlines; ticks in full under $10,000, compact above.
- Books with no entries: no charts. A failed read: one line, Home is otherwise unaffected.
- The last month ends today, so its balance is Home's bank balance, and the months add up to Home's profit (tested).

## Check When Done

- `get-home-trends.test.ts`, `chart-scale.test.ts`, `home-trends.test.tsx`, and the bridge test pass. Looked at in light and dark, with hover on both charts, at 1100 and 1280.
- The checks in `README.md` ("Every Spec") pass.
