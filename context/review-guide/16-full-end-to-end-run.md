# 16: One Full Run, Start to Finish

One continuous pass through the whole app, in the order the client would meet it. Allow 2 to 3 hours.
Do it in the **packaged app** for the closest thing to what he gets, then once more at 1100 wide in
dark mode. Tick each box. Write anything wrong in file 20 as you go.

Section letters (A, B, ...) so you can stop and resume.

## A. Build and checks (15 min)

- [ ] `git status`: on `feature/11-demo-9-settings-help-backup`, no unexpected changes.
- [ ] `npm install`
- [ ] `npm run check`: 1,367 tests pass (or more, if things were added).
- [ ] `npm run format:check`: clean.
- [ ] `npm run test:layout`: passes. Look at a few screenshots in `test-results/layout/`.
- [ ] `npm run test:e2e`: passes. It packages the app as well.
- [ ] Ask Claude "check invariants": clean.

## B. First launch (5 min)

Start on a **new empty data folder** so you see what the client sees. Either rename the packaged
app's folder out of the way (only if it holds nothing you need), or use the built app with
`--data-dir=$HOME/AB-run-1` (file 02).

- [ ] The app opens (right-click, Open, the first time).
- [ ] The choice: **Start with sample data** / **Start my own books**. Choose sample.
- [ ] "Sample data" beside every page title.
- [ ] Window can be resized; reopens at the same size.

## C. The shell (file 05) (10 min)

- [ ] Every sidebar page opens by click and by Command-1 to 9, Command-comma, Command-?.
- [ ] Control-Command-S hides and shows the sidebar.
- [ ] View menu lists every page with its key.
- [ ] Tab through Home, To review and Settings: every control has a focus ring.
- [ ] Settings, Appearance: Light, Dark, Same as Mac.

## D. Reading the books (file 06) (10 min)

- [ ] Home's four numbers (compare to file 03).
- [ ] GST owing opens Accounts; same figure on the GST account.
- [ ] Accounts search; Enter opens Transactions filtered.
- [ ] Transactions: filters, search `342.15`, the Bunnings history.
- [ ] Help: Reading your books, every step true.

## E. Importing (file 07) (15 min)

- [ ] Import `business-one-2-13-nov-2026.ofx`: 11 new, first file.
- [ ] Same file again: nothing new.
- [ ] Drag `business-one-9-20-nov-2026.ofx` from Finder: 7 new, 6 skipped, balance matches.
- [ ] Wrong account file: refused.
- [ ] Undo import of the last file; import it again.
- [ ] (Separately, on a fresh sample) the bad-date file: one line named, $100 difference explained.

## F. To review (file 08) (20 min)

- [ ] Post all suggested (Match) for the first two files.
- [ ] Import both demo-4 files; 13 lines.
- [ ] Return to post, type a code and Return.
- [ ] A payee fills other lines.
- [ ] Post 3 selected with Command-Return; one without an account is reported.
- [ ] Split OFFICEWORKS; only saves at $0.00 left.
- [ ] Pair the transfer; 2 posted.
- [ ] Wrong post, Command-Z.
- [ ] Transactions and Home have moved.

## G. Rules, fixing, accounts, reconciling (file 09) (20 min)

- [ ] Rules page: three sample rules, order arrows, On.
- [ ] A rule from a line ("Do this every time?"), Test, Save.
- [ ] Rules posting by themselves; import the demo-5 file: "3 lines were posted by your rules".
- [ ] Change an account in Transactions; history line; Move 2.
- [ ] New account, Edit, Stop using.
- [ ] Reconcile Business One to 20/11/2026 $18,642.35: agrees. Finish.
- [ ] Try 26/11/2026 $22,373.35: difference explained by waiting lines.

## H. Reports, BAS, locking, exports (file 10) (25 min)

- [ ] Profit and loss for this quarter and this financial year; click a figure; Open in Transactions.
- [ ] Balance sheet balances; trial balance balances.
- [ ] BAS Jul to Sep 2026: **$785.16**. Click 1B.
- [ ] Close the last quarter; lock Jul–Sep 2026 (sample only!). Transactions say Locked.
- [ ] Try Change on a locked transaction: refused.
- [ ] Export PDF and CSV of each report; **open each and look**.
- [ ] Customise, New column, Save as my report; reopen it; rename; delete.

## I. Invoices and contacts (file 12) (20 min)

Refresh the sample books first (Clear, Load) so the invoice deposits are still in the demo-4 file's
lines, then:

- [ ] Link the folder; 4 invoices arrive; Add to books; Import 4.
- [ ] Bands, PDF, Home's overdue job.
- [ ] The 11-25 file: version 2 and credit note.
- [ ] BAS this quarter leaves unpaid invoices out.
- [ ] Import the demo-4 bank file; Match INV-1061; paid; GST now in the BAS.
- [ ] Split across invoices for Ellis Bathrooms; undo; match again.
- [ ] Contacts list, a contact's page, Edit details.
- [ ] New contact "Timberlink Supplies"; Merge with Timberlink.

## J. Google (file 11; real Google needs file 14) (30 min)

- [ ] Connect Google; Connected as; restart; still connected.
- [ ] Publish the profit and loss with the preview; open in Sheets; RAW text.
- [ ] Add a tab and a column in Sheets; publish again; both kept.
- [ ] Ready formulas tab works; Copy in the app.
- [ ] Publish Transactions; share as Editor to the test accountant; Check before sharing.
- [ ] As the accountant: amount protected; change an Account and a Note.
- [ ] Accountant changes: Accept one, Reject one. Transactions history.
- [ ] Publish again: rejected note put back.
- [ ] Open here (in-app) and side by side. Note which worked.
- [ ] Stop sharing; Disconnect.
- [ ] No token in files or logs.

## K. Settings, Help, backups, export, any bank (file 13) (25 min)

- [ ] Settings attention line: Backups are off.
- [ ] Business Change…, a wrong ABN refused, Monthly warning, Cancel.
- [ ] Bank accounts: Add bank account… (cancel, or add a test one with invented digits).
- [ ] Turn on backups to a folder; recovery key; Back up now; file encrypted.
- [ ] Change the name; Restore; name back.
- [ ] Export all data; open `entries.csv`; debits equal credits.
- [ ] Help: star, tag, filter by tag, Keep on screen panel across pages, page Help buttons.
- [ ] CSV import with the column screen (`split-debit-credit.csv` into Business One); a second file
      uses the saved columns.
- [ ] An OFX from `tests/fixtures/banks/` (add a bank account with its last four digits first).

## L. Own books and real data (file 15) (optional, 30 min)

- [ ] `npm run ledger -- init` into a new folder; open with `--data-dir`.
- [ ] Rename the business; add your bank account.
- [ ] Import a real file of your own; post; reconcile; reports; backup; clean up.

## M. Close out

- [ ] Quit the app. Look in the data folder: `books.db`, `logs/`, backups where you chose.
- [ ] `grep` the logs for any amount or description you typed: none.
- [ ] Everything wrong is in file 20.
- [ ] Decide which findings become entries in `context/current-issues.md` for Claude to fix.
