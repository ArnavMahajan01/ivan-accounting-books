# Name and Logo: Proposals (client question 15)

**2026-11-29: the author chose A, Plumb.** The full kit is in `kit/` (start with `kit/GUIDELINES.md`
and `kit/plumb-board.png`). It is still to be put to the client, and the app is not renamed yet.

Written 2026-11-28 at the author's request, with the outside `logo-design` skill
(github.com/kaankiziltug/logo-design-skill, commit `e9eaddc`, read from a scratch copy and not
installed in the project). **Nothing here is decided.** The app is still called "Accounting Books",
a working title. The final name is the client's choice (client question 15), and it fixes the data
folder and Keychain access, so it must be chosen before go-live and never changed after it
(tracker follow-up "Decide the final product name and app id").

## The brief

- **What it is:** a private bookkeeping app on one Australian small-business owner's Mac. His books
  stay on his Mac; his accountant sees Google Sheets only.
- **Who sees the mark:** the client every day (Dock, window, About), his accountant on sheet headings.
- **Five words:** calm, trustworthy, private, exact, plain-spoken.
- **Clichés in the category, avoided:** coins and dollar signs, upward arrows and charts, ledgers
  with pens, calculators, ticks, shields, piggy banks, the colour blue as the whole idea.
- **Names avoided:** anything near QuickBooks, Xero, MYOB, Reckon or "Ledger" products, and "Tally..."
  (a logo in the skill's library already uses Tallybook).
- **Assumptions:** the client's trade is not used (no real client data, hard rule 3). Colours follow
  the app's own tokens (`src/renderer/styles/tokens.css`): the dark teal surface and the coral accent.

## The three concepts

See `concepts.png` (the overview at real sizes) and `concepts/*.svg` (black, 256 × 256).

| | Name | Mark | Idea in one sentence | Honest risk |
|---|---|---|---|---|
| **A, recommended** | **Plumb** | A plumb bob on its line, the bob split into two equal halves | Your books hang true: two equal halves, debits and credits, on one straight line | "Plumb" can suggest plumbing to some people; the line thins out at 16 px (a 16 px cut without it would be needed) |
| B | Evenkeel | A long, low hull sitting level, keel straight down | Steady and level: a business on an even keel | The weakest: v1 read as a washbasin, v2 reads as a T or a tray on a stand. Recommend dropping |
| C | Ironbark | Growth rings, open where the year closes | One ring a year, like his financial years; an Australian hardwood, built to last | Reads as a target or radar; muddy at 16 px; many Australian businesses already use "Ironbark" |

**Recommendation: A, Plumb.** It says the one thing the app promises (the books always balance) in
one shape, it is not a category cliché, and it survives 32 px and the dark background.

## What was done and not done

- Done: brief, clichés listed, three concepts built in SVG, black first, looked at as rendered images
  at 220, 64, 32 and 16 px, in a lockup, and reversed on the app's dark colour. One revision (B).
- Rendered with Electron's Chromium, not the skill's own scripts (their ~1,400 lines were not read in
  full, so they were not run; the project's rule is to read an outside skill's scripts before running them).
- **Not done (the skill's checkpoint):** the full logo kit (colour, final letterforms instead of the
  system font, small-size cut, app icon and favicon set, usage guide). The skill builds it only after
  a direction is chosen.
- **Not done:** a trademark search. Do one (IP Australia's ATMOSS, and a web search) before choosing.

## Next

1. Done: the author picked Plumb, and the kit is built (`kit/`).
2. Next: a trademark search, then the client's agreement (question 15).
3. Then the rename and the icon go into the app (`package.json` `productName`, `electron-builder.yml`,
   the app id), as their own spec, before go-live and never after.
