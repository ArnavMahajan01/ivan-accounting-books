# 140u: Hover on Everything Clickable, and a Page Fade

The author found (2026-11-29) that clicking a figure in a report gave no sign it was clickable, and that the "< Reports" link above a report looked plain, with no hover. Every element that opens or does something now answers the pointer, and a page fades in when it opens. Done with CSS and the motion tokens, not a motion library: the app's motion is short feedback on an action (`ui-context.md`, CLAUDE.md section 7), which CSS does with no new dependency, and the tokens already turn it off under reduced motion.

**Client sees:** a report row tints when the pointer is over it, and a click anywhere on it opens its lines; the Reports list rows tint and open from anywhere; "< Reports" and "< Contacts" are soft pills that tint, their arrow nudging back; every text link deepens and underlines; a new page fades in.

## Depends On

- 090, 093 (reports and their lines), 140c (clickable rows), 140p (small motion)

## Implementation

1. `tokens.css`: `--color-hover` (a light brand tint behind a row) and `--color-link-hover` (a deeper brand for a link), worked out from the brand and surface so dark follows.
2. `ReportTable.tsx` and `reports.css`: a row with a figure that opens lines gets `report__row--drill`: tint on hover, and a click on the row opens its first figure's lines. The figure stays the button for the keyboard. The Reports list rows open from anywhere (the link stretched over the row; Rename and Delete stay above it).
3. `reports.css`: `.report-page__back` as a pill with hover tint, its arrow nudging back.
4. Hover added where there was none: text links on Accounts, Bank, the contact panel and the Google banner; the underlined text buttons (To review, Transactions, the legal contents); the sheet panel's tabs; sortable column headings; the split rows' remove buttons.
5. `AppLayout.tsx` and `AppLayout.css`: the page is keyed by the route and fades and rises 4px in, over `--motion-duration`.

## Rules And Edge Cases

- Only what opens or does something reacts to the pointer (spec 140c). Total and heading rows of a report do not.
- A click on a row's own button, field or link does only that, not the row.
- Under reduced motion the duration token is 1ms: no fade, no nudge.

## Scope Limits

- No motion library (Framer Motion or others). One could be added for spring or layout animations later, as its own decision.

## Check When Done

- A report row opens its lines from its name; a total row does not (test). Hover looked at on Reports, a report and "< Reports", light and dark.
- `npm run check` and `npm run test:layout` pass.
- The checks in `README.md` ("Every Spec") pass.
