# 01: Where Things Stand (2026-11-28)

> **Update 2026-11-29:** specs 140a to 140g were added and built on this branch (the author's review
> fixes), with 1,382 tests passing. Specs 132 to 140 and 139a to 139f are committed; 140a to 140g,
> this guide, `context/brand/` and `context/diagrams/` were committed on 2026-11-29. The table below
> is as it stood on 2026-11-28.

## In one paragraph

Folders 00 to 11 are built. That is specs 001 to 141, except spec 029 (the Demo 1 meeting, skipped
at your instruction) and spec 059 (the Westpac CSV reader, which is now covered by "CSV from any
bank", 139c to 139e, and becomes a preset once client question 16 is answered). **No client demo
has been held** (Demos 1 to 9 are all "prepared, not held"). Google Sheets (folder 09) is built
and tested only against an in-memory Google, because the Google Cloud console steps (spec 106) are
yours and not done. Folder 12 (go-live: security review, signing, updates, QuickBooks move,
handover, go-live check) is not started.

## Folder by folder

| Folder | Specs | Built | Committed | Pushed to origin | Demo held | Notes |
|---|---|---|---|---|---|---|
| W, wireframes | W01 to W17 | Yes | Partly | n/a | Signed off 2026-11-22 (W11) | W08 (invoices and bills) waits for client question 1 |
| 00 foundations | 001 to 014 | Yes | Yes: `f898169` (001 to 006) and `dcf82eb` (007 to 014) | Not pushed (no `origin/feature/00-foundations`) | n/a | Repo, Electron window, bridge, SQLite, packaging |
| 01 agent skills | 015 to 019 | Yes | Yes: `c467253` | Pushed | n/a | Skills in `.claude/skills/` |
| 02 Demo 1 | 020 to 029 | 020 to 028 yes. 029 no | Yes | Pushed | **No** (029 skipped) | Tokens, components, layout, pages, menus, Help reader |
| 03 ledger core | 030 to 045 | Yes | Yes, as `150c0cf` together with folder 04 | Pushed | n/a | No screens. Business, periods, chart, GST, journal, posting service, CLI |
| 04 Demo 2 | 046 to 054 | Yes. 054 prepared | Yes, in `150c0cf` on the folder 03 branch | Pushed (folder 03 and 04 branches) | **No** | Sample book, Home, Accounts, Transactions |
| 05 Demo 3 | 055 to 067 | Yes, except 059 | Yes | Pushed | **No** | Import OFX. 059 superseded by 139c to 139e (see below) |
| 06 Demo 4 | 068 to 077 (+069a) | Yes. 077 prepared | Yes | Pushed | **No** | To review |
| 07 Demo 5 | 078 to 088 | Yes. 088 prepared | Yes, on its branch | **Not pushed** (no `origin/feature/07-...`) | **No** | Rules, fix posted, accounts, reconcile |
| 08 Demo 6 | 089 to 104 | Yes. 104 prepared | Yes, on its branch | **Not pushed** (no `origin/feature/08-...`) | **No** | Reports, BAS, lock, exports, own reports |
| 09 Demo 7 | 105 to 121 | Yes, against the in-memory Google. 106 waits for you. 121 prepared | Yes (121 not committed, at your request) | Pushed | **No** | Google Sheets |
| 10 Demo 8 | 122 to 131 | Yes. 131 prepared | Yes (131 not committed) | Pushed | **No** | Contacts and invoices, built to an unsigned decision |
| 11 Demo 9 | 132 to 141, 139a to 139f | Yes. 141 prepared | 132 to 140 and 139a to 139f yes. 141 not | **5 commits ahead of origin**: the 139a to 139f commits are not pushed | **No** | Settings, Help, backups, any bank |
| 12 go-live | 142 to 151 | **No** | Spec files not committed | n/a | n/a | Security, signing, auto update, QuickBooks move, handover |

Check the commit and push columns yourself with:

```sh
git log --oneline --all --graph | head -60
git branch -vv
git status
```

## Branches

Each folder's branch was started from the one before it, so **the current branch,
`feature/11-demo-9-settings-help-backup`, holds everything from folders 00 to 11**. You can review
and test the whole app from this branch alone. Nothing has been merged into `main`.

Two oddities to know about:

- Folder 04 (Demo 2) was built on `feature/03-ledger-core` at your choice, and committed with folder 03
  as `150c0cf`. There is a `feature/04-demo-2-the-sample-book` branch too.
- Folders 07 and 08 have local branches only. They are inside branch 09 and later anyway, because
  each branch grew from the one before it.

## Files not committed (from `git status` at the start of this session)

All are documents, none is code:

- `context/archive/` (the old specs from before the 2026-11-22 renumbering; not to be built from)
- `context/demo-scripts/demo-7-...`, `demo-8-...`, `demo-9-...`
- The demo specs: `029`, `054`, `067`, `077`, `088`, `104`, `121`, `131`, `141`
- `059-csv-reader.md` (with its 2026-11-28 note)
- `context/feature-specs/12-go-live/`, `future-ideas/`, `RENUMBERING.md`, `SPEC-TEMPLATE.md`
- `context/progress/121-demo-7.md`, `131-demo-8.md`, `141-demo-9.md`
- This folder, `context/review-guide/`

You kept the demo files uncommitted until the demos happen. That is fine. Just know they are only on
this Mac.

## What "built" means here, and what it does not

Every built spec has a progress file in `context/progress/` with three parts: what was done, what was
verified, and what was **not checked**. The "not checked" lines are your review list. The main kinds:

1. **Anything against real Google** (specs 107 to 121). Only the in-memory Google was used.
2. **Anything against a real bank file.** All files are invented (hard rule 3). Real Westpac OFX layout
   not confirmed (client question 31). Real CSV layouts from any bank not seen.
3. **A real drag from Finder** onto the window (spec 064). Automated tests cannot do a real drag.
4. **Opening exported PDFs and CSVs by eye** (specs 098, 099, 139).
5. **The packaged app's Keychain prompt** for backups, a backup to a USB drive or a synced Google
   Drive folder (spec 136), a backup made by an older version (138), the hourly backup timer firing
   by itself (137).
6. **Impeccable critique and polish** on several screens (skipped at your request on folders 07 and
   08 at first, later partly done; several P2 items open, listed in file 19).
7. **The release build with the Developer card removed** (`SAMPLE_DATA_SWITCH = false`, spec 150).
8. **The whole demo walk by hand** in the packaged app for each demo. Most were driven by a script in
   the built app; you have not walked them by hand.

## The numbers that grew over time (from the session notes)

| Date | Folder | Tests passing |
|---|---|---|
| 2026-11-22 | 00 (001 to 006) | 130 |
| 2026-11-22 | 00 (to 014) | 225 |
| 2026-11-22 | 02 (to 025) | 289 |
| 2026-11-23 | 02 (to 028) | 354 |
| 2026-11-23 | 03 | 534 |
| 2026-11-23 | 04 | 732 |
| 2026-11-24 | 05 | 863 to 885 |
| 2026-11-25 | 06 | 1,018 |
| 2026-11-26 | 07 | 1,092 |
| 2026-11-26 | 08 | 1,130 |
| 2026-11-27 | 09 | 1,220 |
| 2026-11-28 | 10 | 1,293 |
| 2026-11-28 | 11 | 1,344 |
| 2026-11-28 | 11 + any bank (today) | **1,367**, run while writing this guide |

## Migrations (the database's history)

Numbered SQL files in `src/data/migrations/`. Never edit an applied one.

| Migration | Added by | What |
|---|---|---|
| 0001-init | 00 | The empty store (schema version 1) |
| 0002 to 0006 | 03 | Business, accounts, audit log, tax codes, journal |
| 0007, 0008 | 04 | Contacts, bank accounts (made early for the sample book) |
| 0009 | 05 | Import batches, statement lines (unique per account) |
| 0010 | 06 | Review, `account_role` (GST account, 1090 Transfers in transit) |
| 0011 | 07 | Rules, reconciliations |
| 0012 | 08 | Saved reports (My reports) |
| 0013, 0014 | 09 | Sheet links, accountant changes |
| 0015 to 0018 | 10 | Contact details, invoices, invoice payments, "keep both" for contacts |
| 0019 | 11 (139d) | Saved CSV column maps |

Folder 11 otherwise added no migration: Help stars, tags, appearance and window size are small
files in the data folder, kept per Mac.

## Built to an assumption or an unsigned decision

These work, but rest on something the client or you have not confirmed. Each is a review point.

| What | Rests on | Where it is recorded |
|---|---|---|
| Invoices from the Admin Dashboard by file or a linked folder | `decisions/admin-dashboard-link.md`, **still Open**, and client question 24 | Folder 10 |
| Cash basis GST, quarterly BAS, a company | Client questions 2, 3, 5 | Settings lets him change them |
| A credit balance shown with a minus sign | Client question 29 | Accounts, reports |
| Backups to one folder he chooses (it can be his Google Drive folder) | Client question 13 | Spec 136 |
| A posted entry changed in place, with the full history in the audit log | Spec 040 decision, adopted on its recommendation | Follow-up, for you |
| A new From/To saved straight away with Undo | Client question 26 | Spec 071 |
| No unlocking a locked quarter | Client question 20 | Spec 096 |
| The closing balance check against earlier imports, not the ledger | Spec 061, for you to confirm | Follow-up |
| The accountant may change only Account, GST and Note | Client question 7 | Spec 116 |
| One workbook per report and period | Client question 23 | Specs 109 to 111 |
