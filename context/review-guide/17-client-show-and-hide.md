# 17: What to Show the Client, and What Not To

## Never show or share

| What | Why |
|---|---|
| `references/` (20 unblurred screenshots of his live QuickBooks) | His real data. Keep it out of git and off the screen in a meeting (risk K3) |
| `wireframe/brain/` screenshots | Same kind of material |
| `context/` in general | Planning notes. They name open decisions, risks and assumptions about him. Fine to discuss, not to hand over |
| `context/security-risks.md`, `security-context.md` | A risk register is for you |
| `context/client-questions.md` as a file | Ask the questions in words instead |
| The code, the terminal, `npm` commands, the ledger tool | He never needs them; the app is the product |
| The Developer card in Settings | Say it is yours and goes away in his build (spec 150) |
| `GOOGLE_FAKE` and the in-memory Google | Never call it "Google" to him. If you rehearse with it, say so |
| The future-idea wireframes (`wireframe/future/`, F01 to F07) | Not promised. F02 (scale version) must never show in his app (hard rule 4) |
| `.env`, the Google Cloud console, client ids | Secrets and your test project |
| Anything with real figures (yours or his) | Hard rule 3 |
| The accountant's view of the app | The accountant only ever sees Google Sheets (R5) |

## Show

Every demo uses the **packaged app** and **fresh sample books** (Harbour Lane Joinery), with
"Sample data" beside each title. The demo scripts are in `context/demo-scripts/`. Hold each in this
order, and write what he says in `context/demo-feedback.md` the same day.

| Demo | Folder | Script | Minutes | The one thing he should leave with |
|---|---|---|---|---|
| 1 | 02 | none (spec 029 not written) | 5 to 10 | "It looks and feels like a Mac app, and Help is there" |
| 2 | 04 | `demo-2-the-sample-book.md` | 10 | "My numbers, my accounts, every change kept" |
| 3 | 05 | `demo-3-importing-a-westpac-file.md` | 10 | "Bringing in a bank file is safe: nothing twice, problems named" |
| 4 | 06 | `demo-4-categorising.md` | 15 | "Posting is quick, by keyboard, like QuickBooks For review" |
| 5 | 07 | `demo-5-rules-and-reconciling.md` | 15 | "The everyday ones do themselves; mistakes are easy to fix; books agree with the bank" |
| 6 | 08 | `demo-6-reports-and-bas.md` | 15 | "Reports, the BAS, and a locked quarter" |
| 7 | 09 | `demo-7-google-sheets.md` | 20 | "My accountant gets sheets, and his changes need my OK" |
| 8 | 10 | `demo-8-contacts-and-invoices.md` | 20 | "Invoices from my Admin Dashboard arrive, payments match" |
| 9 | 11 | `demo-9-settings-help-backup.md` | 20 | "My books are safe, and I'm never locked in" |

### Practical choice: nine meetings, or fewer?

Every page is built on this branch. Showing Demo 2 from it means later pages are full, not
"Coming in a later version" as the Demo 2 script says. Options:

1. **Combine.** One or two long sessions: Demos 1 and 2 together, 3 and 4 together (the Demo 3
   script says to run Demo 4's after it if held together), 5 and 6, then 7, 8 and 9. Use fresh
   sample books at the start of each script.
2. **Separate, from this branch.** Just stay on the pages of that demo and do not wander. The
   scripts' "Things that look unfinished" lists will be out of date; tell him the rest is coming.
3. **Separate, from each folder's branch.** Check out the folder's branch, package it, show exactly
   what that demo was. More work; most faithful to the plan.

Recommendation: option 1. The app is far ahead of the demos; let him see it in two or three
sessions and spend the time on his answers.

### Do not show (yet) inside the app

- **Google with the in-memory fake** at a real demo. Do file 14 first. If not done, skip Demo 7 or
  show it as a rehearsal and say plainly it is not real Google.
- **Locking a quarter in anything but sample books.** It cannot be undone.
- **His own file on your Mac.** Only on his Mac, into a trial book, deleted after (Demo 3 script).
- **"Start my own books".** It leads to books that cannot be set up (file 15). Do not let him click
  it until it is fixed.
- **Home's GST owing next to the BAS** after invoices are imported. They can disagree on the cash
  basis (file 12). Fix first, or explain before he asks.
- The four "Coming in a later version" cards in older notes no longer apply; check Settings shows no
  leftover "coming" text before Demo 9.

## Before each demo (checklist)

- [ ] Fix the stale parts of that demo's script (file 19, "Stale documents").
- [ ] `npm run package`, open the packaged app.
- [ ] Settings, Developer, Clear sample data, Load sample data.
- [ ] Copy that demo's fixture files to the Desktop (each review file 06 to 13 lists them).
- [ ] Walk the script once yourself the day before, by hand.
- [ ] Close every other app window; turn off notifications (Focus).
- [ ] Have `context/demo-feedback.md` open to write in, and the questions list below.
- [ ] Light mode unless he uses dark.

## The questions to ask, by demo

The numbers are rows in `context/client-questions.md`. Write each answer there, with the date.

| Demo | Questions |
|---|---|
| Any, early | 1 (QuickBooks plan and screens he uses), 2 (business type), 3 (GST registered, cash or accrual), 4 (how many Westpac accounts, which kinds, lines a month), 5 (BAS monthly or quarterly, who lodges), 9 (start date, how much history) |
| 2 | 29 (minus sign for credits), 30 (what he looks at first) |
| 3 | 16 (CSV header row only), 31 (OFX date format, 30 masked lines), 32 (unique FITID, lines on two files), wording of the sheet |
| 4 | 18 (rules by themselves?), 19 (splits), 26 (save a payee straight away?), "Match" as a word |
| 5 | 18 again, his QuickBooks rules that post by themselves, how he reconciles |
| 6 | 3, 5, 6 (reports the accountant needs), 20 (unlock?), small expenses grouping |
| 7 | 6, 7 (what the accountant may change), 8 (accountant's Google account; Workspace sharing), 21 (anyone else?), 22 (hand calculations), 23 (one workbook or many) |
| 8 | 3, 24 (keep invoicing in the Admin Dashboard?), 25 (paid status back in the Admin Dashboard?), 26, 27 (GST per line or on the total; ask his accountant) |
| 9 | 13 (where backups go), 3, Help like the Admin Dashboard?, where he keeps the recovery key |
| Any, later | 10 (invoices sent now, online payments), 11 (employees, payroll), 12 (which Mac, FileVault), 14 (who owns the Apple and Google accounts), 15 (app name, logo), 17 (start with the Mac?), 28 (selling business assets) |

## After each demo

1. Fill the demo's table in `demo-feedback.md`: what he said, the screen, "client, <date>".
2. Every change he wants becomes a **new spec** with a letter suffix (e.g. 054a) in that folder or a
   later one. Never rewrite an existing spec. Ask Claude: "write a spec for ..." (the `new-spec`
   skill).
3. Update `client-questions.md` statuses.
4. Mark the demo spec done in `progress-tracker.md` and write its progress file.
5. Commit the demo files when you want them in git (they are uncommitted now, at your request).
