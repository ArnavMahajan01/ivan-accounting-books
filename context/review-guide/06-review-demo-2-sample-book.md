# 06: Folder 04, Demo 2: The Sample Book (specs 046 to 054)

## What was built

| Spec | What |
|---|---|
| 046 | The sample data set (Harbour Lane Joinery, deterministic, matches the wireframes on 23 Nov 2026) |
| 047 | Load and clear sample data; the first-launch choice; the "Sample data" label; the Developer card |
| 048 | Home's four numbers: bank balance, lines to review, GST owing, profit for the financial year |
| 049 | Home's To do list (next steps) |
| 050 | The Accounts screen (groups, search, balances) |
| 051 | The Transactions list (filters, paging, search by word or amount) |
| 052 | The transaction panel (amounts, what it did to the books, history) |
| 053 | Guide: Reading your books |
| 054 | The demo: prepared (`context/demo-scripts/demo-2-the-sample-book.md`), **not held** |

## Before you start

Fresh sample books: Settings, **Developer**, **Clear sample data**, **Load sample data**. Check
"Sample data" beside every page title. File 03 has the expected figures.

## The walk (about 10 minutes; the demo script, expanded)

1. **Home** (Command-1). Four numbers. On 23 Nov 2026: Bank balance $43,642.35 across 2 accounts;
   Lines to review 0; GST owing $3,184.20; Profit for the financial year $42,453.50. Later days move a
   little. The To do box: in a fresh sample with nothing imported, a "Bank lines reviewed" job is
   ticked. Since folder 11, there is also a backup job (backups are off in a fresh sample, so it
   says so).
2. Click **GST owing**. It opens **Accounts**. The GST account shows the same figure, with a minus
   sign (money owed).
3. **Accounts** (Command-5). Groups: bank accounts first, then assets, liabilities, equity, income,
   expenses. Type `motor`. Press Enter on **Motor vehicle expenses**.
4. **Transactions** opens filtered to that account. Click **Clear filters**.
5. Pick **Money in** in the first box, then **All transactions**. Type `342.15` in search: one row,
   Bunnings.
6. Click the Bunnings row. The panel: the date, the amounts, **What it did to the books** (debits
   equal credits), and **History**: Posted, then Changed ("Account changed from Tools and small
   equipment to Materials and supplies"). Press **Escape**: the panel closes and focus returns to the
   row.
7. **Help** (Command-?). Open **Reading your books**. Follow its steps on the screen. Each step must
   be true for the app as it is today.
8. **Paging and search.** On Transactions, go to the last page and back. Search for a word that is in
   many descriptions (`BUNNINGS`), then an amount without the dollar sign, then one with cents.
9. **Sample switch.** Settings, Developer, **Clear sample data**. The confirmation says your own
   books are not touched. Confirm. The "Sample data" label goes, the sidebar shows your own business
   (or nothing, in empty books). **Load sample data** again.

## What to check

- [ ] The four Home numbers are in money format, with minus signs where negative.
- [ ] Each Home number opens the right place (today they open Accounts; a choice made without you,
      to review).
- [ ] The GST account's balance on Accounts equals Home's GST owing.
- [ ] Accounts search finds by name and by code.
- [ ] Transactions filters combine (account + money in + search) and **Clear filters** resets all.
- [ ] Every panel's "What it did to the books" balances.
- [ ] History shows every change in plain words.
- [ ] Clearing sample data leaves your own `books.db` unchanged (if you have own books, check a
      transaction you made is still there).
- [ ] Light and dark; 1100 wide and full screen. **Known P2:** under 1500 wide, the panel covers the
      amount columns, including the clicked row's own amount.

## What to show the client and what to say

Follow the demo script. Things that will look unfinished in a Demo 2 on **this** branch: nothing is
greyed any more, because later folders filled every page. If you show Demo 2 from this branch, keep
to Home, Accounts, Transactions, Help, and do not wander into later pages until their demo. Or use
the folder 04 branch (`feature/03-ledger-core`, commit `150c0cf`) to show exactly what Demo 2 was.

Ask him (from the script): are these the numbers he looks at first in QuickBooks (question 30)?
Credit balances with a minus sign, or plain positive (question 29)? Which one thing does he open
every week that he has not seen yet?

## Open items and decisions for you

- **Review the sample books' choices:** the two bank accounts' names, the 25 contacts, Home's
  numbers opening Accounts, the credit minus sign, Home's To do box.
- **Review the default chart and its GST codes** (file 04).
- Impeccable `critique`, `audit` and **`polish`** on Home, Accounts, Transactions, the panel and the
  choice screen (critique and audit run once on 2026-11-24; polish never).
- Home's To do card is sparse at 1440 wide (P2).
- Retake the guide images in `guides/images/` whenever these screens change.
