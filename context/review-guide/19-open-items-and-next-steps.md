# 19: Everything Left, and What to Do Next

## A. Found while writing this guide (2026-11-28)

New. Not in the tracker yet. Each needs your decision.

1. **Fixed 2026-11-29 (spec 140b).** ~~No first-run setup for his own books.~~ "Start my own books" opens books with no business and no
   chart. Settings, Business says "Not set up yet." with no button. `setupBusiness` is called only
   by the sample builder and `npm run ledger -- init`. Without it the client cannot start real
   books from the app. **Needs a new spec** (probably in folder 11 as 132a or in folder 12 before
   146), e.g. "Set up your business" on Settings or on the first-launch choice. Workaround for
   testing: file 15.
2. **Stale demo scripts:**
   - `demo-9-settings-help-backup.md`, "Things that look unfinished": says files from other banks
     are "planned, not built yet". They are built (139a to 139f).
   - `demo-3-importing-a-westpac-file.md`: says only OFX can be imported and **Import file** offers
     OFX only; CSV now works through the column screen. Its "Optional: his own file" says there is
     no screen for adding a bank account; there is (Settings, Bank accounts). The real blocker now is
     item 1. Its title and wording say "Westpac" where the app now says "your bank".
   - `demo-2-the-sample-book.md`, "Things that look unfinished": says Import file is greyed and
     several pages say "Coming in a later version". True only on the folder 04 branch, not on this
     one.
   - `demo-6-reports-and-bas.md`: says Publish to Google Sheets is greyed. Not on this branch.
3. **`context/current-issues.md` says "None yet. No code exists."** Out of date. It should be the
   place for bugs from your testing.
4. **The tracker's "Current Goal" section** still describes the wireframe phase (W10, W11, the
   desktop shell decision). Out of date.
5. **The tracker's "In Progress" table** mixes in-progress rows with finished ones (from 124 down).
   Tidy when you next update it.
6. **Branch `feature/11-...` is 5 commits ahead of origin** (139a to 139f not pushed). Folders 00,
   07, 08 have no remote branch.

Ask Claude to fix 2 to 5 when you want; they are document edits.

## B. Waiting on you (not the client)

| # | Item | Blocks |
|---|---|---|
| B1 | **Google Cloud console steps** (file 14), `.env`, `npm run google:check` | Every real-Google check in 107 to 121; Demo 7 |
| B2 | **Sign `decisions/admin-dashboard-link.md`**; place `context/admin-dashboard-invoice-export.md` as a spec in the Admin Dashboard project, **and build it there**. Confirmed by the author on 2026-11-28: the Admin Dashboard today saves issued invoices as PDFs only, so until its export exists no real invoice can reach this app (findings log row 9) | Real invoices arriving; Demo 8 honesty; go-live |
| B3 | Review each folder's "choices" lists (file 18, section 1) | Confidence before demos |
| B4 | Confirm spec 040: change in place vs reversing entries | Fixing and undo behaviour |
| B5 | Confirm the closing balance rule (061) | Demo 3 |
| B6 | Review the default chart and GST codes; then the accountant confirms | Real books |
| B7 | Open each ATO link in the bookkeeping skill and confirm the facts | Trust in GST and BAS |
| B8 | Read the ATO pages for selling a business asset, and for credits relating to input-taxed income (question 28) | BAS correctness for those cases |
| B9 | Decide: Home's GST owing vs the BAS figure on the cash basis | Demo 8 |
| B10 | Decide: number keys for Shared sheets and Accountant changes | Small |
| B11 | Decide: merge refused for contacts with locked transactions | Small |
| B12 | Decide: where else a contact's summary opens | Small |
| B13 | Decide: "Open in Chrome" opening the default browser | Small |
| B14 | Decide whether Impeccable's launcher (a downloaded binary) may run | Design reviews |
| B15 | Decide whether `wireframe/` goes in git (recommended: HTML yes, `brain/` screenshots no) | Tidiness |
| B16 | Final product name and app id (they fix the data folder and Keychain access; must not change after go-live) | Folder 12 |
| B17 | Who owns the Apple Developer account and the Google Cloud project (question 14) | Specs 106 (go-live), 143 |
| B18 | Encryption at rest for `books.db`, and its file permissions | Folder 12 |
| B19 | Look at PDF exports at A4 and CSV exports in Numbers by hand | Demo 6 |
| B20 | A real drag from Finder | Demo 3 |
| B21 | Review the fixture files and confirm they are all invented | Demo 3 |
| B22 | Start a new Claude Code session and type "next spec"; check `/wireframe` shows | Small |
| B23 | Ask Basiq and Fiskil for a price for one business (only before F01, live feeds) | Future |

## C. Waiting on the client

All 32 questions in `context/client-questions.md` are **Open** (and R1 to R8 are "Likely"). The ones
that most change what is built:

| # | Question | Built as |
|---|---|---|
| 1 | Which QuickBooks plan and screens | v1 scope; W08 waits for it |
| 2 | Sole trader, partnership, company or trust | A company |
| 3 | GST registered? Cash or accrual? | Registered, cash |
| 5 | BAS monthly or quarterly; who lodges | Quarterly, the accountant |
| 7 | What the accountant may change | Account, GST, Note |
| 9 | Start date and history | Opening balances at 1 July 2026 plus transactions since |
| 13 | Where backups go | One folder he chooses |
| 16 | Westpac CSV header row | CSV via the column screen; 059 becomes a preset |
| 20 | Unlock a locked quarter? | Never |
| 24 | Keep invoicing in the Admin Dashboard? | Yes, with a file or linked folder |
| 31, 32 | OFX layout and FITID | Standard OFX; FITID per account |

Full list and per-demo order: file 17.

## D. Open follow-ups from the tracker (still open)

Design (P2), from the Impeccable passes:

- The transaction panel covers the amount columns under 1500 wide.
- Home's To do card is sparse at 1440.
- No table of contents in a long guide.
- To review: lines that fail in a batch are not marked in the table; rows tall at 1100.
- Bank/import: no Command-O, no Command-Return; result not announced to screen readers; not measured
  with 10,000 lines.
- Rules: the editor's split account boxes cut the name at 1100; rows wrap to four or five lines.
- "Save as my report" is the main (coral) button on the profit and loss.
- Impeccable `polish` was never run on any screen. Critique and audit ran on most, not on folder 11's
  new panels and the column screen.

Behaviour:

- Transactions labels an imported invoice's entry "Invoice payment" (should be "Invoice").
- Home does not say how many lines rules posted at the last import.
- The Transactions history does not say an accepted change came from the accountant.
- Disconnect does not mark sheet links as disconnected (for the security review).
- Reactivating a stopped bank account has no service.
- Home's "Recent imports" list is in no spec.
- A Command-O shortcut for Import file is in no spec.
- Update the Getting started guide whenever a page changes.
- Retake guide images whenever screens or sample books change.
- `npm audit`: 6 moderate, inside electron-builder (build time only). Recheck later.
- Move to TypeScript 7 when `typescript-eslint` supports it.

## E. Not built: folder 12, go-live (specs 142 to 151)

| Spec | What | Needs |
|---|---|---|
| 142 | Security review of the whole app; every risk in `security-risks.md` updated | Nothing; can start any time |
| 143 | Apple Developer account and signing identity | **A paid account: your decision** (hard rule 5) |
| 144 | Signed and notarized build, a DMG; the Google token and backup key survive a re-signed version | 143 |
| 145 | Automatic updates: signed, his choice when to restart | 144; an update feed you control |
| 146 | QuickBooks move: accounts and contacts, mapped, reviewed by him and the accountant | His QuickBooks exports, **on his Mac only** |
| 147 | QuickBooks move: opening balances matching QuickBooks' balance sheet to the cent | 146; question 9 |
| 148 | QuickBooks move: this year's transactions; bank lines already in QuickBooks marked posted | 146, 147 |
| 149 | QuickBooks move: rules recreated and tested | Sitting with him |
| 150 | Handover guides; "If the worst happens"; **`SAMPLE_DATA_SWITCH = false`** | All demos |
| 151 | Go-live check on his Mac with real data; sign-off; QuickBooks cancelled only after one full BAS quarter matches | Everything |

Item A1 (first-run setup) should be specified before 146, since 146 and 147 need books to put his
accounts into.

## F. Not built and not planned for v1 (future ideas, `feature-specs/future-ideas/`)

F01 live bank feed (Open Banking), F02 scale version (never in his app), F04 Windows build, F05 receipt
capture, F06 online invoice payments, F07 payroll totals import. F03 (other banks) is now built as
139a to 139f.

## G. Suggested order from here

1. Do **file 16** (the full run) yourself, writing problems in file 20. (Half a day.)
2. Ask Claude to fix the stale documents in section A (2 to 5). (Minutes.)
3. Decide item **A1** and have a spec written for first-run setup. Build it.
4. Do **file 14** (Google Cloud) and walk file 11 against real Google. Record results in the 107 to
   121 progress files.
5. Go through **section B** decisions, an hour at a time.
6. Hold the demos (file 17), combining where sensible; record feedback; new specs for changes.
7. Fix the P2 design items you care about; run Impeccable `polish` on the main screens.
8. Folder 12: 142 (security review) first; then the Apple account decision; then the QuickBooks move
   with the client.
