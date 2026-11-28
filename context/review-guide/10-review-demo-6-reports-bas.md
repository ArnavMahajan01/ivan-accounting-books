# 10: Folder 08, Demo 6: Reports and the BAS (specs 089 to 104)

## What was built

| Spec | What |
|---|---|
| 089 | Report figures (one format for every report, from one request) |
| 090 | Profit and loss screen |
| 091 | Balance sheet screen |
| 092 | Trial balance screen |
| 093 | Drill-down: click any figure, see its lines, total always equals the figure |
| 094 | BAS figures (the simpler BAS: G1, 1A, 1B) |
| 095 | BAS worksheet screen |
| 096 | The lock service (lock date; nothing on or before it can change) |
| 097 | Close the quarter (four steps, then lock) |
| 098 | Export CSV |
| 099 | Export PDF |
| 100 | Customise the profit and loss (last period, % of income, group small expenses) |
| 101 | My reports: save, rename, delete, reopen (migration 0012) |
| 102 | His own columns (notes, picked calculations, with a preview) |
| 103 | Guides: Read your profit and loss, Check the BAS worksheet, Close and lock a quarter, Make your own report |
| 104 | The demo: prepared, **not held** |

## Before you start

1. Fresh sample books. **Locking cannot be undone**, so only ever lock in sample books.
2. An empty folder on the Desktop for exports.

The July to September BAS does not move: **GST to pay $785.16**.

## The walk (about 15 minutes)

1. **Reports** (Command-6): profit and loss, balance sheet, trial balance, BAS worksheet, **Close the
   last quarter**, and **My reports**.
2. **Profit and loss.** Opens on this quarter. Change to **This financial year**. Income, expenses,
   net profit at the bottom.
3. **Click a figure** (Materials and supplies). Its lines open, with their total, always the
   figure. **Open in Transactions**.
4. **Balance sheet**: "Assets equal liabilities plus equity." **Trial balance**: "Balanced: debits
   equal credits."
5. **BAS worksheet.** Opens on last quarter, Jul to Sep. G1, 1A, 1B, **GST to pay (1A less 1B)
   $785.16**. Click 1B: every purchase in it. Note: "The app does not lodge anything with the ATO."
6. **Close the quarter.** Reports, **Close the last quarter**: four steps, each saying done or not.
   Accounts are not reconciled to 30/09 in the sample; reconcile Business One to 30/09/2026 from Bank
   for the tick, or say you would. **Lock Jul–Sep 2026…**: the question says what will be locked;
   Lock stays grey until **The BAS for this quarter is done** is ticked. Lock. Transactions: July to
   September now say **Locked**.
7. **Try to break the lock.** On a locked transaction, **Change** must be refused, and so must
   **Move** with a locked one ticked. Merging away a contact with locked transactions is refused too
   (Demo 8). The sample's statement files are all November, so there is no locked bank line to post
   from To review. (Invariant 6.)
8. **Export.** Profit and loss, **Export PDF**, save to the folder, **open it**: business name, period,
   page numbers, readable at A4. **Export CSV**, **open it in Numbers**: plain numbers that add up.
   Do the same for the balance sheet, trial balance and BAS. *(Never looked at by eye yet; only
   checked to be written. Open follow-up.)*
9. **His own report.** Profit and loss, **Customise**: tick **Last period** and **% of income**; it
   changes straight away. **New column…**: `Change`, **Difference between two columns**, preview,
   **Add column**. **Save as my report**: `Quarterly P&L for accountant`. Back on Reports, under **My
   reports**; open it: same columns. Rename it, then delete it.
10. **Help:** the four guides.

## What to check (the accounting)

- [ ] Profit and loss net profit for this financial year equals the current year's profit shown in
      equity on the balance sheet at the same date. Check with a calculator.
- [ ] Balance sheet balances for any date you choose.
- [ ] Trial balance debits equal credits for any period.
- [ ] Every drill-down total equals its figure.
- [ ] BAS: 1A is one eleventh of the GST-inclusive taxable sales (rounded per line); 1B the same for
      purchases; G1 includes GST.
- [ ] Input-taxed and GST-free lines are not in 1A or 1B.
- [ ] The financial year is 1 July to 30 June.
- [ ] Dates in exports are day first.
- [ ] CSV opens cleanly in Numbers and Excel, with no formulas (no cell starting `=` is run).
- [ ] PDF at A4 has page numbers and no cut-off columns.
- [ ] A locked period refuses every change, from every screen.
- [ ] **Best of all: ask the accountant to check the BAS worksheet** against his own working for the
      sample quarter.

## Things that look unfinished, on purpose

- Customise and My reports work on the profit and loss only.
- Simpler BAS only. No PAYG, no fuel tax credits.
- The trial balance is as at the period's end, from the start of the books.
- On the accrual basis the BAS counts the same lines until invoices exist.

## Open items and decisions for you (folder 08's choices)

1. Every report is one format, drawn by one screen, exported from the same figures.
2. "This quarter" and "this financial year" run to today; "last" ones are whole.
3. The trial balance is as at the period's end from the start of the books.
4. Customise and My reports for the profit and loss only; "small expenses" are under 2% of income.
5. Cash basis assumed (question 3).
6. **No unlock** (question 20). If the accountant finds a mistake in a locked quarter, the fix goes
   in an open one.
7. The close page closes the business's BAS period (a month, for a monthly business).
8. Export buttons sit beside the period, so the toolbar fits at 1100.

Open P2: "Save as my report" is the main (coral) button on the profit and loss, which may be the
wrong emphasis.

Client question 28 (selling a business asset): such a line feeds no BAS label; the worksheet must list
it instead of dropping it. Check that it does, if you can make one.

Ask the client: questions 3, 5, 6, 20; is "Group small expenses as Other" useful, and what is small.
