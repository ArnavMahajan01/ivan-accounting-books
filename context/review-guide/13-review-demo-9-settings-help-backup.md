# 13: Folder 11, Demo 9: Settings, Help, Backups, Any Bank (specs 132 to 141, 139a to 139f)

## What was built

| Spec | What |
|---|---|
| 132 | Settings, Business: name, ABN (checked), GST basis, BAS frequency; a warning before periods change; audited |
| 133 | Settings as status cards: an attention line, problems first; Bank accounts add, rename, stop; Appearance; About with Show in Finder |
| 134 | Help: stars, tags, Manage tags, Keep on screen (a panel over every page, with ticks, drag and arrow keys) |
| 135 | A Help button in every toolbar; the page's own guide at the side |
| 136 | Encrypted backup: AES-256-GCM, key in the Keychain, a recovery key; keep daily for a week, weekly for a month; one folder he chooses (question 13) |
| 137 | Backup schedule: daily while open and after each import; Home's back-up job |
| 138 | Restore: checked in a new file first, then swapped; old books kept; recovery key for another Mac's backup |
| 139 | Export all data: seven CSV files and a README in a dated folder; the lines reproduce the trial balance |
| 139a | "Your bank" everywhere; OFX, QFX, QBO, CSV in the file chooser; a guard test |
| 139b | OFX from any bank: five invented styles read with no fix needed |
| 139c | CSV reader with a column map, and a first guess (pure) |
| 139d | Saved column maps per account and header; a CSV through the same preview and commit as OFX (migration 0019) |
| 139e | The "Match your bank's columns" screen |
| 139f | Guide: Bring in a statement from your bank |
| 140 | Guides: Change your settings, Back up and restore your books, Export all your data |
| 141 | The demo: prepared, **not held**, **not committed** |

## Before you start

1. Fresh sample books.
2. An empty folder named `Backup`, on a USB drive if you have one, or on the Desktop. Also try your
   Google Drive folder (if Google Drive for desktop is installed) later.
3. Paper and a pen for the recovery key.

macOS may ask to let the app use the Keychain: **Always Allow**.

## The walk (about 20 minutes)

1. **Settings** (Command-comma): "1 thing needs attention: Backups are off." The Backups card first,
   with an orange edge (and words, not only colour).
2. **Business.** **Change…**: name, ABN (try a wrong one: refused), Cash or Accrual, Quarterly or
   Monthly. Click Monthly: the warning. **Cancel**. The financial year is always 1 July to 30 June.
3. **Bank accounts.** The accounts with bank and last four digits. **Add bank account…**: **Name**,
   **Bank** (type it, or pick from a list of Australian banks), **Last four digits of the account
   number** (never the full number), and **Its balance is kept in** (an account in the chart).
   **Cancel**. (Try adding one for real in file 15.)
4. **Appearance.** **Dark**, then **Same as Mac**.
5. **Turn on backups.** **Choose folder…**, `Backup`. **Turn on backups**: the recovery key appears.
   Write it on paper. Tick **I have written down the recovery key**, **Done**.
6. **Back up now.** "Backed up." and "Last backup: today". In Finder: one `.abbackup` file. Open it
   in a text editor: unreadable. The attention line has gone.
7. **Change something.** Business, **Change…**, rename to `Changed After Backup Pty Ltd`, **Save**.
   The card and the sidebar show the new name.
8. **Restore.** **Restore from a backup…**: the backup with its date and number of transactions, and
   the warning. **Restore and replace**. "Restored. Your books are as they were at that backup." The
   name is Harbour Lane Joinery again.
9. **Export all data.** About, **Export all data…**, the Desktop. Open the new folder: README and the
   CSV files. Open `entries.csv` in Numbers.
10. **Help like the Admin Dashboard.** Help: the groups, including **Settings and backups**. Star
    **Back up and restore your books**, then **★ Starred**. Open **Close and lock a quarter**,
    **Tags…**, add `quarter end`, **Save**. Back in the list, click **#quarter-end**.
11. **Keep on screen.** On that guide, **Keep on screen**. Go to Reports: the guide stays in a small
    panel. Drag it, tick a step, make it smaller, close it. Try the arrow keys to move it.
12. **Help on every page.** To review, **Help** in the toolbar: that page's guide at the side. **All
    guides** goes to Help. Try the Help button on every page: each opens a sensible guide.
13. **Home.** The To do says the books are backed up.

## Any bank: the CSV walk (not in the demo script; specs 139a to 139f)

1. Fresh sample books.
2. Bank, **Import file**, choose `tests/fixtures/banks/split-debit-credit.csv`.
3. The sheet asks **This file is for**: pick **Business One ··4821**.
4. First time: the file's first rows, with a choice above each column (Date, Description, Amount (in
   and out), Money out, Money in, Balance, Transaction id, Ignore), started from the app's guess.
   Check the guess ("Column 3 is: Money out" for this file).
5. Change a choice to something wrong (e.g. no Date column): it says so in words ("Choose the column
   with the date").
6. **Other settings:** "Rows above the first transaction". Skipped rows are struck through.
7. As you change things, the usual preview below updates (new lines, duplicates, rows that cannot be
   read).
8. **Import**. The columns are saved for that account.
9. Import a second CSV with the **same header** into the same account: "Read with the columns saved
   for this account", no column choices, **Change columns** if needed.
10. Try each other CSV in `tests/fixtures/banks/`:
    - `ambiguous-dates.csv`: it asks "Dates are written day first or year first".
    - `bad-rows.csv`: each bad row named with its reason; the good row imports.
    - `year-first-cr-dr.csv`: `DR` is money out, `CR` money in.
    - `headers-day-month-name.csv`: `03 Nov 26` read as 3 November 2026.
    - `no-header-signed.csv`: no header row; set "Rows above" to 0.
11. Each import goes to To review exactly as OFX lines do. Import the same CSV again: nothing new
    (duplicates by date, amount and description).
12. Help: **Bring in a statement from your bank**: OFX or CSV, columns matched once.

## What to check

- [ ] The attention line lists real problems only, and goes when they are fixed.
- [ ] A changed GST basis or BAS frequency warns first and writes an audit row.
- [ ] Bank accounts: add, rename, stop. The transfers account is not offered as a bank account's
      home. The last four digits are not shown twice.
- [ ] Backups: the file is encrypted; the recovery key is shown once; after a restore the books are
      exactly as at the backup (check a transaction, a rule, a contact).
- [ ] Restore of a damaged or wrong file is refused before anything is replaced; your books stay.
- [ ] Restore keeps the old books as `books-before-restore.db` in the data folder.
- [ ] Restore of a backup from another Mac asks for the recovery key. **Not checked yet.**
- [ ] The daily backup runs by itself while the app is open. **Not checked yet** (nobody waited).
- [ ] A backup after each import. **Not driven in the built app yet.**
- [ ] Old backups are pruned: daily for a week, weekly for a month (change the Mac's date only in a
      throwaway test if you want to see it; or trust the tests).
- [ ] Export: the entries reproduce the trial balance (add the debit and credit columns in Numbers).
- [ ] Help stars and tags survive a restart. They are per Mac, not in the books, so a restore does
      not change them.
- [ ] Keep on screen panel works by keyboard.
- [ ] CSV import: money parsed straight to cents (try `$1,250.00`, `59.00 DR`, `+12.40`), dates
      day first unless you say otherwise.

## Things that look unfinished, on purpose

- About shows the development version number.
- Google is "not set up in this copy of the app" until file 14.
- **The Demo 9 script says files from other banks are "planned, not built yet". That is stale.**
  They are built (139a to 139f). Fix the script before the demo (file 19).

## Open items and decisions for you

- Client question 13: is one folder (external drive or Google Drive folder) right, or should the app
  upload to Drive itself?
- Not checked: the packaged app's Keychain prompt; a backup to a real USB drive or a synced Google
  Drive folder; a backup made by an older version; another Mac.
- Read the three new guides and the any-bank guide for plain wording.
- Impeccable critique of the Help panel, the Keep on screen panel and the column screen; dark theme
  of the column screen.
- **There is no way in the app to set up the business in empty books** (file 15). Settings,
  Business says "Not set up yet." with no button.
