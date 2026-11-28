# Review Guide: Start Here

Written 2026-11-28, on branch `feature/11-demo-9-settings-help-backup`, for the author. It is a
working guide for reviewing and testing the whole app from start to finish, folder 02 (Demo 1) to
folder 11 (Demo 9). It is not a spec and is not built from. When it disagrees with the code, the
code wins. When it disagrees with a spec, tell Claude, and the spec or this guide gets fixed.

Everything here was read from the specs, progress files, demo scripts, the tracker and the code on
2026-11-28. On that day `npm run check` passed: typecheck, lint, and **1,367 tests in 141 files**.

## Update 2026-11-29

Walking this guide found problems that are now fixed, as specs 140a to 140g (folder 11): Home shows
every job; "Start my own books" can set up the business (so file 15's terminal workaround is no
longer needed); rows that open something show the hand; Help fits every window; history says from
which account to which; a CSV import makes you choose the account; credit cards can be added. Each is
marked in [20-findings-log.md](20-findings-log.md). On 2026-11-29 `npm run check` passed with
**1,382 tests**, and `npm run test:layout` and `npm run test:e2e` passed. Steps in files 05 to 13
still hold; where a screen changed, the findings log says so.

## The files, in the order to use them

| # | File | What it is for |
|---|---|---|
| 01 | [01-where-things-stand.md](01-where-things-stand.md) | What is built, what is committed, what is pushed, what is waiting, folder by folder. Branches. |
| 02 | [02-setup-and-running.md](02-setup-and-running.md) | Install, run, build, package. Where the data lives. Every check command and what "pass" looks like. Resetting. |
| 03 | [03-sample-data.md](03-sample-data.md) | The invented business Harbour Lane Joinery: what is in it, its figures, loading and clearing, and every invented bank and invoice file. |
| 04 | [04-review-foundations-and-ledger.md](04-review-foundations-and-ledger.md) | Folders 00, 01 and 03 (no screens): how to check the engine underneath. |
| 05 | [05-review-demo-1-app-opens.md](05-review-demo-1-app-opens.md) | Folder 02: window, sidebar, every page, menus, shortcuts, Help reader. |
| 06 | [06-review-demo-2-sample-book.md](06-review-demo-2-sample-book.md) | Folder 04: Home, Accounts, Transactions, the panel, sample switch. |
| 07 | [07-review-demo-3-bank-import.md](07-review-demo-3-bank-import.md) | Folder 05: importing statement files, duplicates, balance check, undo import. |
| 08 | [08-review-demo-4-to-review.md](08-review-demo-4-to-review.md) | Folder 06: posting bank lines, match, split, transfers, suggestions, undo. |
| 09 | [09-review-demo-5-rules-reconcile.md](09-review-demo-5-rules-reconcile.md) | Folder 07: rules, fixing posted entries, accounts, reconciling. |
| 10 | [10-review-demo-6-reports-bas.md](10-review-demo-6-reports-bas.md) | Folder 08: reports, drill-down, BAS, closing and locking, exports, own reports. |
| 11 | [11-review-demo-7-google-sheets.md](11-review-demo-7-google-sheets.md) | Folder 09: Google Sheets, publish, share, accountant changes. In-memory Google and real Google. |
| 12 | [12-review-demo-8-contacts-invoices.md](12-review-demo-8-contacts-invoices.md) | Folder 10: invoices from the Admin Dashboard, matching payments, contacts, merging. |
| 13 | [13-review-demo-9-settings-help-backup.md](13-review-demo-9-settings-help-backup.md) | Folder 11: settings, Help, backups, restore, export, statement files from any bank. |
| 14 | [14-connect-your-own-google.md](14-connect-your-own-google.md) | Every step to set up a Google Cloud test project and test against real Google with your own test accounts. |
| 15 | [15-test-with-your-own-data.md](15-test-with-your-own-data.md) | How to make "own" books (not sample), add your own bank account, and import your own statement file safely. |
| 16 | [16-full-end-to-end-run.md](16-full-end-to-end-run.md) | One continuous run through the whole app, start to finish, as a tick list. |
| 17 | [17-client-show-and-hide.md](17-client-show-and-hide.md) | What to show the client, what not to show, demo order, questions to ask at each demo. |
| 18 | [18-what-to-review-and-skip.md](18-what-to-review-and-skip.md) | Where your review time is worth spending in the code and docs, and what to skip. |
| 19 | [19-open-items-and-next-steps.md](19-open-items-and-next-steps.md) | Everything left: open decisions, client questions, follow-ups, folder 12, stale docs found while writing this. |
| 20 | [20-findings-log.md](20-findings-log.md) | A blank table to write down what you find while testing. |

## How to use this

1. Read 01 to know what state things are in.
2. Do 02 once (install, first run, the checks).
3. Read 03 so you know which numbers are expected.
4. Walk 05 to 13 in order, one folder at a time, with the sample data. Each file has a numbered
   walk, then a list of what to check, the known gaps, and what to look at in light and dark and
   at small and large window sizes.
5. Do 14 when you are ready for real Google (it needs about 30 minutes in the Google Cloud console).
6. Do 15 when you want to try your own books and your own statement file.
7. Do 16 as the last pass before showing the client anything.
8. Use 17 before each client meeting.
9. Write every problem in 20 as you go. When you want one fixed, move it to
   `context/current-issues.md` (one entry per bug) and ask Claude to fix it.

## The three things to know first

- **Everything you see is invented.** The sample business, every bank file in `tests/fixtures/`,
  every invoice file. Hard rule 3: never put real data (yours or the client's) into the
  repository, a screenshot for a guide, a commit, or a prompt to Claude.
- **Google has only been tested against an in-memory fake.** Nothing has ever talked to real Google.
  File 14 is how you change that.
- **"Start my own books" gives you empty books that you cannot set up from the app.** The app has
  no screen that creates the business and chart of accounts. File 15 gives a tested workaround
  (the terminal tool `npm run ledger -- init`). This is a real gap to fix before go-live, listed in 19.
