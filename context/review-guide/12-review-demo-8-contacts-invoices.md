# 12: Folder 10, Demo 8: Contacts and Invoices (specs 122 to 131)

**Built to an unsigned decision.** `context/decisions/admin-dashboard-link.md` is still **Open**,
and client question 24 is unanswered. Folder 10 follows that decision's recommendation (the Admin
Dashboard writes a versioned file; this app imports it, or picks it up from a linked folder). The
Admin Dashboard does **not** write that file yet: `context/admin-dashboard-invoice-export.md` is the
spec to place in the Admin Dashboard project. Until then, only the invented files exist.

## What was built

| Spec | What |
|---|---|
| 122 | Contacts data: email, phone, ABN, notes; add by hand, edit, audited (migration 0015) |
| 123 | Contacts list (Customers, Suppliers, search, Added from) and a page per contact; a summary panel from Invoices |
| 124 | Merge duplicate contacts: pairs by ABN, bank words or similar names; Merge or Keep both (migration 0018) |
| 125 | The invoice exchange file: versioned JSON, a Zod reader that names the bad field |
| 126 | Import invoices: versions, credit notes, the Invoices page; posted through the posting service (migration 0016) |
| 127 | Linked folder: checked on open and every five minutes, Add to books, PDF |
| 128 | Balances and overdue: owed after credits and payments, statuses in words, bands, Home's overdue job |
| 129 | Match a deposit to invoices: part and over payments, several invoices, undo, cash-basis GST when paid (migration 0017) |
| 130 | Guides: Bring in invoices from the Admin Dashboard, Match a customer's payment, Your customers and suppliers |
| 131 | The demo: prepared, **not held** |

## Before you start

1. Fresh sample books.
2. A folder on the Desktop, `Admin Dashboard invoices`, holding
   `tests/fixtures/invoices/admin-dashboard-invoices-2026-11-22.json` and any small invented PDF
   renamed `INV-1061.pdf`.
3. Keep `admin-dashboard-invoices-2026-11-25.json` aside for step 4.
4. Have `tests/fixtures/westpac/business-one-21-23-nov-2026-demo-4.ofx` at hand.

Dates are invented around 22 to 25 November 2026. On another day the "overdue by" words move; the
amounts do not.

## The walk (about 20 minutes)

1. **Link the folder.** Settings, **Admin Dashboard** card, **Choose folder…**, pick
   `Admin Dashboard invoices`. Only the folder's name is shown.
2. **Invoices arrive.** **Invoices** (Command-8): "4 new invoices arrived from the Admin Dashboard.
   INV-1061, INV-1062, INV-1063 and INV-1064." **Add to books**. Preview: 4 invoices with total and
   GST, Coastal Body Corporate as a new contact, "1 quote is not imported". **Import 4 invoices**.
3. **Where each is up to.** Bands: Unpaid, Overdue (INV-1064, in words and colour, never colour
   alone), Paid in the last 30 days. **PDF** beside INV-1061 opens the PDF. Home's To do: "1 invoice
   overdue".
4. **A changed invoice and a credit note.** Copy `admin-dashboard-invoices-2026-11-25.json` into the
   folder. Within five minutes, or when you click back into the app: a newer version of INV-1064 and
   credit note CN-0012. **Add to books**: "INV-1064 was replaced by version 2". Ellis Bathrooms now
   owes $660.00 less.
5. **Cash-basis GST.** Reports, **BAS worksheet**, this quarter: the unpaid invoices are not in it.
6. **The money arrives.** Bank, **Import file**, the Demo 4 file. To review: **DEPOSIT HARBOURVIEW
   DEVELOPMENTS INV 1061** shows "Invoice · INV-1061 · Harbourview Developments, its number is in
   the description". **Match**. Invoices: INV-1061 "Paid 22/11/2026". BAS worksheet: its $380.00 GST
   is now in this quarter.
7. **A part payment.** **DEPOSIT ELLIS BATHROOMS INV 1062**, **Split across invoices…**. Type
   $2,000.00 on INV-1062: "Left to split: $640.00". Put the rest on an account under **The rest goes
   to**, or $640.00 on INV-1063. **Save split**. Each invoice keeps what is still owed.
8. **Undo.** Command-Z: the deposit is back in To review, the invoice owed again. Match again.
9. **Contacts** (Command-9): Customers and Suppliers, what each owes, oldest unpaid in words, and
   "Added" (from an invoice, a bank line, by hand). Search `smith`.
10. **A contact's page.** **Harbourview Developments**: Owes you, Invoiced and Paid this financial
    year; tabs **Invoices**, **Payments**, **Bank lines**, **Details**. **Edit details**: add a
    phone, **Save**. On Invoices, click a customer's name for the summary panel, **Open full page**.
11. **Duplicates.** Contacts, **New contact**: `Timberlink Supplies`, supplier, **Save**. Back on
    Contacts: "1 pair looks like the same contact. Timberlink and Timberlink Supplies, similar
    names". **Merge**, keep **Timberlink**, **Merge**. (Or **Keep both**: not offered again.)
12. **Help:** the Invoices and contacts group, three guides.

## More things to try

- Put a broken JSON file (invented) in the linked folder: the app names the bad field and imports
  nothing from it.
- Import the 11-22 file again: nothing new.
- Over-pay an invoice in a split: the extra goes to an account you choose.
- Switch Business to **Accrual** (Settings, Business, Change…) and look at the BAS: unpaid invoices
  now count. Switch back to **Cash**. (Do this in sample books only.)
- Lock a quarter (Demo 6), then try to merge away a contact with transactions in it: refused.
  Keeping that one's name works.
- Unlink the folder, relink it.

## What to check

- [ ] Each invoice posts a balanced entry to accounts receivable through the posting service.
- [ ] A new version replaces the old one; the old one is not double-counted.
- [ ] A credit note reduces what is owed and the GST.
- [ ] Cash basis: GST counts when paid, in the quarter it is paid. Accrual: from the invoice date.
- [ ] Part payments leave the right amount owing, to the cent.
- [ ] Undo of a match brings the invoice back to owed.
- [ ] Merge moves every transaction, invoice and payment to the kept contact, with an audit row.
- [ ] Overdue is said in words, not colour only.
- [ ] The PDF opens; the app shows only the folder name, never the full path.

## Things that look unfinished, on purpose

- The Admin Dashboard does not write the file yet.
- "Invoiced this financial year" counts Admin Dashboard invoices only; the sample's earlier sales were
  cash receipts, shown under Bank lines.
- Transactions calls an imported invoice "Invoice payment" (follow-up: should be "Invoice").

## Open items and decisions for you

- **Sign `decisions/admin-dashboard-link.md`**, and ask question 24. Place
  `context/admin-dashboard-invoice-export.md` as a spec in the Admin Dashboard project.
- Merging refuses a contact with locked transactions. Right for the client?
- A contact's summary opens only from the Invoices page. The spec says "anywhere". Where else?
- **Home's "GST owing" reads the GST account**, so on the cash basis it counts an unpaid invoice's
  GST from the invoice date, while the BAS counts it when paid. Home and the BAS can disagree. Decide
  whether Home shows the BAS figure. (This one will confuse the client if not fixed.)
- Command-1 to 9 stop at Contacts; Shared sheets and Accountant changes have no key.

Ask the client: questions 3, 24, 25, 26, 27; where else a customer's name should open their summary.
