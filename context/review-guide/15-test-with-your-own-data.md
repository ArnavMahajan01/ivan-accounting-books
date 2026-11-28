# 15: Testing With Your Own Books and Your Own Bank File

The sample book is the safe way to test everything. This file is for when you want to try the app the
way the client will use it: **his own books** (not sample), a bank account added by hand, and a
**real** statement file from your own bank.

## First, the rules (CLAUDE.md hard rule 3, `security-context.md`)

Your own bank file is real personal data. The app is built so it stays on the Mac. Keep it that way:

- Keep your real files **outside the project folder** (e.g. `~/Documents/AB-private/`), or in
  `tests/private/`, which git ignores. Never in `tests/fixtures/`.
- Never paste a real file's contents, or a screenshot of real lines, to Claude or anywhere else.
- Never take a guide screenshot (`guides/images/`) while real books are open.
- Never `git add` anything from a real-data test. `*.db` and `tests/private/` are ignored, but check
  `git status` before any commit.
- Do not test with the **client's** real file on your Mac. If he wants to try his own file, it is on
  his Mac, into a trial book that is deleted afterwards (Demo 3 script, "Optional").
- Use a separate data folder (below), so the test books never mix with the development or packaged
  app's books, and you can delete them cleanly when done.

## Update 2026-11-29: the gap below is fixed (spec 140b)

In new books, Home's Getting started now has **Set up**, and Settings, Business has **Set up your business…**. You no longer need the terminal workaround: start on an empty folder, click **Start my own books**, then follow Getting started. The rest of this file still applies (where to keep real files, adding your bank account or card, importing, cleaning up). A credit card can now be added too (spec 140g).

## The gap you hit before 2026-11-29: "Start my own books" could not be set up

If you launch on an empty data folder and click **Start my own books**, you get empty books with
**no business and no chart of accounts**. Settings, Business says "Not set up yet." with no button.
No screen in the app creates the business: `setupBusiness` (`src/services/setup-business.ts`) is
called only by the sample builder and the terminal tool. Without a chart there is no account to
choose for **Its balance is kept in** when adding a bank account, and nothing to post to.

This is a **real gap before go-live** (listed in file 19). Folder 12's QuickBooks move (specs 146
and 147) assumes his accounts and opening balances come in another way, but the client still needs
a first-run path. Ask Claude for a new spec for it when you decide.

## The workaround (tested 2026-11-28)

Make the books with the terminal tool, then open them in the app with `--data-dir`.

### Step 1: make the books

```sh
mkdir -p "$HOME/AB-own-test"
npm run ledger -- init --file "$HOME/AB-own-test/books.db"
npm run ledger -- check --file "$HOME/AB-own-test/books.db"
```

Expected:

```
Books ready at /Users/<you>/AB-own-test/books.db. The sample business and its default chart are in.
Books check: ok (0 entries, 0 lines).
```

These books have: the business **named "Harbour Lane Joinery Pty Ltd" with an invented ABN**
(the tool always uses the sample business's details), GST registered, cash basis, quarterly; the
default chart of 40 accounts; the four GST codes. **No entries, no bank accounts, no contacts, no
rules.** You rename the business in the app in step 3.

The folder must be named exactly as you like, but the file inside must be **`books.db`**, because that
is what the app opens in a data folder.

### Step 2: open the app on that folder

```sh
npm run build
env -u ELECTRON_RUN_AS_NODE npx electron out/main/index.js --data-dir="$HOME/AB-own-test"
```

- The app opens straight into these books (no first-launch choice, because the business exists).
- No "Sample data" label. The sidebar shows the business name.
- Add `GOOGLE_FAKE=1` in front for the in-memory Google, or leave it off for real Google if
  `.env` is set (file 14).
- `--data-dir` is ignored by the packaged app, by design.

### Step 3: set up the business

1. Settings, **Business**, **Change…**. Change the name (to an invented test name, or your own).
   Leave the invented ABN, or enter your own valid one. Pick Cash or Accrual, Quarterly or Monthly.
   **Save**.
2. Check the sidebar shows the new name.

### Step 4: add your bank account

1. Look at your statement file first. For **OFX/QFX/QBO**: open it in TextEdit and find `<ACCTID>`.
   Note **only the last four digits**. For **CSV**: no account number is needed.
2. Settings, **Bank accounts**, **Add bank account…**:
   - **Name:** e.g. `Everyday ··1234`.
   - **Bank:** your bank's name (type it or pick from the list).
   - **Last four digits of the account number:** the four from step 1.
   - **Its balance is kept in:** an account from the chart: **1000 Business cheque account** for an
     everyday account, **1010 Business savings account** for a savings one. **A credit card
     cannot be added today:** the app only lets a bank account's balance sit in an *asset* account,
     and 2000 Business credit card is a liability, so it is refused (found 2026-11-28, file 19).
   - **Save**.
3. Bank (Command-3): your account is listed, "None imported yet".

### Step 5: download a statement from your bank

- **Westpac:** Online Banking, the account, export transactions; choose OFX (Money/Quicken) or CSV.
  The app's guide "Bring in a statement from your bank" has Westpac's published steps.
- **Other banks:** OFX, QFX or QBO if offered; otherwise CSV. (Research notes say CommBank exports
  CSV only now, NAB CSV or QIF. QIF is **not** read.)
- One account per file. A file with two accounts is refused.
- Start with **a short range** (two weeks), so you can check every line by eye.
- Save it in `~/Documents/AB-private/` (not in the project).

### Step 6: import it and work through it

1. Bank, **Import file**, choose the file (or drag it onto the window; this is also the first test
   of a real Finder drag).
2. **OFX:** the sheet names your account by the last four digits. If it says "not one of your bank
   accounts", the four digits in Settings do not match `ACCTID`. Fix them and try again.
3. **CSV:** pick the account under **This file is for**, then match the columns (file 13, the CSV
   walk). Check the guess. The first rows of your own file show on screen; this is your eyes only.
4. **First file for this account**: no closing balance to check yet.
5. **Import**. To review fills.
6. Import the **same file again**: nothing new. Import an **overlapping** later file: only the new
   days come in. (This is the most useful real-file test: it checks your bank's `FITID` or the
   date, amount and description key; client question 32.)
7. To review: give each line an account and post it. Make a rule from a line you repeat. Split one.
   If you have two accounts, mark a transfer.
8. Bank, **Reconcile** to the statement's closing balance and date. It should agree.
9. Reports: profit and loss, balance sheet, trial balance (Balanced), BAS worksheet for the quarter.
   **Check a few BAS figures by hand:** GST on a $110.00 purchase is $10.00.
10. Settings, Backups: choose a folder **outside the project**, turn on, back up, restore.
11. Export all data to `~/Documents/AB-private/` and open the CSVs.
12. Google (real, file 14, your **test** owner account): publish the profit and loss. Note: this
    puts your real figures in that Google account. **Only do this with an account you own**, and
    delete the sheet afterwards. Do not share it with anyone except your own test accountant
    account.

### What to write down (without real data)

In file 20, write what happened in **kinds**, not values. For example: "Westpac OFX, 2 weeks: read
fine, FITID present, closing balance matched" or "Bank X CSV: the guess put Balance in Amount".
Never the amounts, descriptions or account numbers. These answers help settle client questions 16,
31 and 32 without the client sending anything.

### Step 7: clean up

1. Quit the app.
2. Look inside `$HOME/AB-own-test/` first, then delete the folder yourself if you are done.
3. Delete `~/Documents/AB-private/` exports and backups you no longer need.
4. If you published to Google: delete the "Accounting Books" folder in that Drive.
5. `git status` in the project: nothing from this test should appear.

## Another way: own books in the development app's normal folder

If you want own books in `~/Library/Application Support/Accounting Books Dev/` instead:

1. Quit the app. Rename the existing ` Dev` folder out of the way (do not delete it).
2. `npm run ledger -- init --file /tmp/ab-init/books.db` (the tool refuses the app's own folder,
   so make it elsewhere).
3. Make a new `Accounting Books Dev` folder and copy `books.db` into it.
4. `npm run dev`.

**Not tried while writing this guide.** The `--data-dir` way above is cleaner.

## Sample and own books side by side

In your own books, Settings, **Developer**, **Load sample data** switches to the sample books (kept in
`sample/` inside the same data folder). **Clear sample data** goes back to your own, untouched. Use
it to compare.
