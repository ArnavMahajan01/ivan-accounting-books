# 04: Reviewing the Parts With No Screens (Folders 00, 01, 03)

The client never sees these. They are the engine. Review them by running checks and a few terminal
commands. You do not need to read the code line by line.

## Folder 00: Foundations (specs 001 to 014)

What it built: the repository and tooling, the folder skeleton, the boundary lint, `Result`, money,
dates, ids, the logger, env checks, the hardened Electron window on a private `app://` scheme, the
bridge (named functions, each checked with Zod), the data folders and log file, the SQLite store
with hashed migrations, the pre-migration copy and integrity check, packaging with fuses, and the
package contents check.

### Check it

1. `npm run check`: passes (file 02).
2. `npm run package`: ends with `Package check passed: N files`. That check refuses a package with
   source maps, tests, fixtures or `.env` inside.
3. Open `release/mac-arm64/Accounting Books.app` from Finder (right-click, Open). Settings, About:
   a version (no "development"), the data folder, and the books' state.
   *(Follow-up for you: confirm it shows "Schema version ..., integrity: ok". Never checked by hand.)*
4. Look at the log after a run: `~/Library/Application Support/Accounting Books/logs/app.log`.
   Each line is JSON with a time and an event name such as `app.started`, `books.checked`. **Search
   it for any amount, name or description you typed. There must be none.**
5. Look at the permissions: `ls -l ~/Library/Application\ Support/Accounting\ Books/logs/` shows
   `-rw-------`. (`books.db` is `-rw-r--r--`, readable by other accounts on the Mac. Open follow-up,
   decided with encryption at rest in folder 12.)

### What is worth your review

- `src/shared/money.ts` and `src/shared/dates.ts`: money as integer cents, dates as `YYYY-MM-DD`
  strings, day-first Australian parsing. Short files, worth reading once.
- `eslint.config.js`: the boundary rules (`shared` ← `domain` ← `import` ← `data` ← `services` ←
  `google`, `backup` ← `main`; the renderer sees only `shared` and bridge types).
- `electron-builder.yml` and `src/main/csp.ts`: what is locked down.

## Folder 01: Agent Skills (specs 015 to 019)

What it built: the skills in `.claude/skills/` that Claude uses here: the workflow skills
(`next-spec`, `new-spec`, `done-check`, `check-invariants`) and the technology skills (`electron`,
`sqlite-and-migrations`, `au-bookkeeping-rules`, `react-renderer`), plus `google-sheets-drive`
(spec 105), and the outside UI skills `wireframe`, `impeccable`, `ui-ux-pro-max`.

### Check it

1. In a new Claude Code session, type **"next spec"**. Claude should load `next-spec`. (Follow-up:
   never seen working in a new session.)
2. Type **"check invariants"** and read the report.
3. **Read `.claude/skills/au-bookkeeping-rules/SKILL.md` and open each ato.gov.au link in a
   browser.** The ATO site refuses automated fetches, so every tax fact was read through search
   results only. This is a real follow-up, and the accountant could do it with you.

## Folder 03: The Ledger Core (specs 030 to 045)

What it built: business settings, the financial year and BAS periods, the default chart of 40
accounts, the four GST codes, GST maths (one eleventh of a GST-inclusive amount), BAS labels, the
journal and audit tables, entry validation, the posting service (post, change, remove), the guard
that only it writes the books, balances and the trial balance, the books check on launch, and the
terminal tool.

### Check it with the terminal tool

```sh
mkdir -p /tmp/ab-ledger-test
npm run ledger -- init --file /tmp/ab-ledger-test/books.db
npm run ledger -- check --file /tmp/ab-ledger-test/books.db
npm run ledger -- trial-balance --file /tmp/ab-ledger-test/books.db
npm run ledger -- trial-balance --file /tmp/ab-ledger-test/books.db --from 2026-07-01 --to 2026-09-30
```

Expected (run while writing this guide):

```
Books ready at /tmp/ab-ledger-test/books.db. The sample business and its default chart are in.
Books check: ok (0 entries, 0 lines).
No entries in this range.
Total   $0.00   $0.00
Balanced: yes
```

Also try what must be refused:

- `npm run ledger -- init --file /tmp/ab-ledger-test/books.db` again: refused, "already-set-up". The
  books are not changed.
- `npm run ledger -- trial-balance --file /tmp/nothing-here.db`: "There are no books at ... Make
  them with: init".
- Pointing `--file` at the app's own data folder: refused (exit code 2).
- `--from 2026-13-01`: "Dates must look like 2026-07-01."

### The ten invariants (`context/architecture-context.md`)

Each one is guarded by tests. You can ask Claude to "check invariants" at any time.

1. Every journal entry's lines sum to zero cents.
2. Money is integer cents in AUD everywhere in `domain`, `import`, `data` and `services`. No floats.
3. Only the posting service writes journal entries and lines, and each write adds an audit log row in
   the same transaction. (Guarded by `tools/single-writer.test.ts`, `tools/sql-writes.test.ts`,
   `tools/audit-append-only.test.ts`.)
4. Importing the same bank file, or an overlapping one, never stores a statement line twice.
5. The SQLite file is the only source of truth. Nothing from Google changes the ledger until the
   client accepts it.
6. Nothing changes on or before the lock date.
7. `src/domain` and `src/import` are pure: no file system, database, network, Electron, clock or
   randomness.
8. The renderer never touches files, the database, tokens or the network.
9. No client-specific value in code. They are data.
10. Data leaves the Mac only through an action or setting of the client's: publish, share, backup.

Other guard tests worth knowing: `tools/gst-only-in-gst-ts.test.ts` (one eleventh is worked out in
one place only), `tools/no-raw-colours.test.ts` (no colours outside the tokens),
`tools/no-bank-name-in-screens.test.ts` (no "Westpac" in screen code since any-bank),
`tools/guide-problems.test.ts` (guides are well formed).

### What is worth your review (decisions that are yours)

- **The default chart and GST codes:** `src/domain/chart-template.ts`. Check especially:
  Bank fees, Interest paid and Interest income as **input taxed**; Suspense as a **liability**;
  1090 Transfers in transit. Then the accountant confirms them. (Open follow-up.)
- **The spec 040 decision:** a posted entry is changed or removed in place, with the full history in
  the audit log. The alternative is reversing entries only. Adopted on the spec's recommendation;
  you have not confirmed it. Accountants often prefer reversals. Ask the accountant.
- **GST rounding:** GST is rounded on each bank line. Imported invoices keep the Admin Dashboard's
  GST. (Client question 27.)
- **Selling a business asset:** a taxable credit to an asset account feeds no BAS label. Not
  supported yet (client question 28). The ATO page was never read for this.

### Not worth your review

- The migration test plumbing, the logger internals, the id format, the Vite and TypeScript configs.
  They are tested and not product decisions.
