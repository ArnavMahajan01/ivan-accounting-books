# 09: Folder 07, Demo 5: Rules, Fixing Entries, Accounts, Reconciling (specs 078 to 088)

## What was built

| Spec | What |
|---|---|
| 078 | The rules engine (pure): tried in order, first match wins (migration 0011) |
| 079 | The Rules list, with order arrows and On/Off |
| 080 | The rule editor with **Test** |
| 081 | Rules that post by themselves on import |
| 082 | A rule from a line ("Do this every time?") |
| 083 | Fix a posted transaction: **Change** its account, or **Select** several and **Move** |
| 084 | New account and Edit (rename, stop using) |
| 085 | The reconcile service |
| 086 | The reconcile screen |
| 087 | Guides: Make a bank rule, Fix a posted transaction, Reconcile an account |
| 088 | The demo: prepared, **not held** |

## Before you start

1. Fresh sample books.
2. On the Desktop: `business-one-2-13-nov-2026.ofx`, `business-one-9-20-nov-2026.ofx`,
   `business-one-21-23-nov-2026-demo-4.ofx`, `business-one-24-26-nov-2026-demo-5.ofx`.
3. Import the first three from Bank. In To review, **Post all suggested** until only lines with no
   suggestion are left.

## The walk (about 15 minutes)

1. **Rules** (Command-7). Three sample rules, in order: Timberlink always materials; Westpac account
   fee; Phone and internet split 70% and 30%. Arrows to reorder, **On** to switch.
2. **A rule at work.** To review: the Westpac fee line says **from your rule** under Bank fees.
3. **A rule from a line.** Post a TOTAL TOOLS MASCOT line to 6110, then a second one the same way.
   The message: **Do this every time for "TOTAL"?** **New rule from this line**: the editor opens
   filled in. Change the words to `TOTAL TOOLS`, tick **Post matching lines by themselves**, click
   **Test**: "matches 1 line in To review and 2 posted lines". **Save**.
4. **Rules that post by themselves.** **Edit** Timberlink, tick **Post matching lines by
   themselves**, **Save**. **New rule**: name `Bunnings`, Description contains `BUNNINGS`, account
   5000 Materials and supplies, GST, ticked to post by itself. **Save**.
5. **Import and watch.** Import `business-one-24-26-nov-2026-demo-5.ofx`. The sheet: **3 lines were
   posted by your rules**, with **Undo**. To review: only the deposit and the fee wait.
6. **Fix a mistake.** Transactions (Command-4). On a line, **Change** under its account, choose
   6060 Office supplies. The GST is worked out again (the new account's usual code). Click the row:
   **History** says what changed and when. Then **Select**, tick two, **Move 2 to…**, choose an
   account, **Move**.
7. **Accounts** (Command-5). **New account**: `Workshop consumables`, 6200, Expense, usual GST.
   **Edit**: rename it, then **Stop using this account** (it says what happens to its transactions).
8. **Reconcile.** Bank, **Reconcile** beside Business One. Statement of 20/11/2026, $18,642.35:
   "Your books agree with the statement". **Finish**. Bank says **to 20/11/2026**. Then try
   26/11/2026 with $22,373.35: the difference is explained by the lines still waiting, listed, with a
   link to post them.
9. **Help:** the three guides.

## What to check

- [ ] Rules are tried in order; moving one up changes which applies.
- [ ] **Test** counts match what the rule then does.
- [ ] A rule switched Off does nothing.
- [ ] "Post by itself" posts on import and can be undone from the import message.
- [ ] "Post by itself" skips a line that matches an entry already in the books.
- [ ] The 70/30 split rule makes two lines that add to the bank line exactly (no lost cent).
- [ ] Changing an account writes a history line, and the entry still balances.
- [ ] A transaction in a locked quarter cannot be changed (try after Demo 6's lock).
- [ ] Stopping an account says what happens and the account no longer appears in pickers.
- [ ] Reconcile agrees at 20/11, and explains a difference at 26/11.
- [ ] After reconciling, Undo in To review is refused for the lines it covered; Change in
      Transactions still works.

## Things that look unfinished, on purpose

- Home does not say how many lines rules posted at the last import (the import sheet does).
- A rule names one bank account or all, not a chosen few.

## Open items and decisions for you (folder 07's choices)

1. Rules is Command-7, so Settings moved to Command-comma, Accountant changes lost its number.
2. A rule names one bank account or all (the data allows several; the panel offers one).
3. "Do this every time?" comes after the same words went to the same account twice, using the first
   word of 4 or more letters.
4. "Post by itself" skips lines that match an entry already in the books.
5. Transactions: the account changes through **Change**, and ticking needs **Select**, so the table
   fits at 1100. The new GST code is the new account's usual one.
6. Reconciling counts only posted lines; a matched-but-waiting line does not explain a difference; a
   reconciled line cannot be undone from To review.
7. Three invented sample rules, none posting by itself.

Open P2 from the Impeccable pass of 2026-11-27: at 1100 the rule editor's split account boxes cut the
name, and Rules rows wrap to four or five lines.

Reactivating a stopped bank account has no service (follow-up from 055).

Ask the client: question 18; which QuickBooks rules post by themselves today; does he reconcile
monthly or at the BAS, against paper, PDF or the file; is "Change" where he would look.
