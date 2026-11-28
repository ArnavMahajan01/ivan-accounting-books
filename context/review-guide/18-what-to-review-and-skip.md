# 18: What to Review, and What to Skip

There are about 150 specs, 141 test files and hundreds of source files. You cannot read it all, and
you do not need to. Spend review time where a wrong choice costs money, trust, or a rewrite.

## Review: highest value first

### 1. The decisions made without you (an hour, reading)

Each is listed in `context/progress-tracker.md`, **Follow-ups**, as "Review folder NN's choices". The
full lists are copied into files 08 to 12 here. Read each, and for each say yes, no, or "ask the
client". These shape the product; the code follows them.

- Folder 04: sample books' choices (bank names, contacts, Home's numbers opening Accounts, minus sign).
- Folder 05: the closing balance rule (061).
- Folder 06: eight choices (069a's five-day window, 1090 Transfers in transit, payees saved straight
  away, suggestions, 200 lines, undo through `removeEntry`).
- Folder 07: seven choices (shortcuts, rule scope, "Do this every time?" trigger, Change and Select).
- Folder 08: eight choices (one report format, period meanings, no unlock, small expenses at 2%).
- Folder 09: nine choices (plain fetch, workbook per report and period, only Transactions brings
  changes back, GST kept on accept).
- Folder 10: built to the unsigned Admin Dashboard decision.
- Spec 040: change in place with audit history, or reversing entries only.

### 2. The accounting (with the accountant, if you can)

- `src/domain/chart-template.ts`: the 40 accounts and their default GST codes.
- `src/domain/gst.ts`: one eleventh, rounding per line.
- BAS labels (`src/domain/bas-labels.ts` and `src/domain/bas.ts`): G1, 1A, 1B for each GST code.
- The BAS worksheet for the sample's Jul–Sep quarter ($785.16): ask the accountant to redo it from
  the transaction list.
- Cash vs accrual behaviour with invoices (file 12).
- `.claude/skills/au-bookkeeping-rules/SKILL.md`: open each ATO link and confirm each fact. None was
  read directly (ato.gov.au refuses automated fetches).

### 3. Security and privacy (an hour)

- `context/security-context.md` and `context/security-risks.md`: read once; they become spec 142.
- `src/google/`: the scope is `drive.file` only; tokens via `safeStorage`; RAW values.
- `src/backup/`: AES-256-GCM, the key in the Keychain, the recovery key.
- `electron-builder.yml`, the fuses, `src/main/csp.ts`: what the packaged app allows.
- Grep for any real data: `git grep -i "<your bank's name or your surname>"` returns nothing
  unexpected.
- The `books.db` file permission (`-rw-r--r--`) and encryption at rest: open, for folder 12.

### 4. The screens, by using them (files 05 to 13)

Using the app finds more than reading the renderer code. Focus on wording (plain, his words), what
happens on mistakes, and the window at 1100 wide.

### 5. The guides (24 in `guides/`)

Read each in the app's Help, doing its steps as you read. They are what the client reads when you
are not there. Check: plain words, each step true, images current. The newest ones (139f, 140) have
never been read by you.

### 6. The open P2 design items (file 19)

Pick the ones worth fixing before the client sees each screen.

## Skim, do not study

- `src/services/`: names tell you what each does. Read only the ones behind a decision above
  (`post-journal.ts`, `undo-post.ts`, `accountant-changes.ts`, `invoice-payments.ts`, `reconcile.ts`).
- `src/import/`: the OFX and CSV readers are pure and heavily tested with invented files. Read the
  tests' names (`describe` and `it` lines) to see what is covered.
- `src/renderer/`: the React screens. Use the app instead.
- The progress files: read only their **"Not checked"** and **"Notes"** sections.

## Skip

| What | Why |
|---|---|
| `node_modules/`, `out/`, `dist/`, `release/`, `test-results/` | Installed or built |
| `context/archive/` | Old specs from before the 2026-11-22 renumbering. Not to be built from |
| `context/rules/` | Copies of your own kit. Change the kit, not these |
| Applied migrations' SQL | Tested, and must never be edited anyway |
| `src/shared/ids.ts`, `logger.ts`, `result.ts`, `kinds.ts` | Plumbing, tested |
| Vite, TypeScript, ESLint, Prettier, Playwright configs | Tooling. Only the boundary rules in `eslint.config.js` are worth a glance |
| `tools/*.test.ts` guard tests | They guard rules you already know (single writer, no raw colours, GST in one place) |
| `.claude/skills/wireframe`, `impeccable`, `ui-ux-pro-max` | Installed outside skills |
| `wireframe/future/` | Ideas, not the plan |
| Test files in general | 1,367 pass. Read a test only when you doubt a behaviour |

## How to review a branch's code diff, if you want to

```sh
git log --oneline main..feature/11-demo-9-settings-help-backup | wc -l
git diff --stat main..feature/11-demo-9-settings-help-backup | tail -1
```

That is the whole app, too big for one review. Review folder by folder instead, e.g. folder 11
against folder 10:

```sh
git diff --stat feature/10-demo-8-contacts-and-invoices..feature/11-demo-9-settings-help-backup
```

Or ask Claude for `/code-review` on one folder's range of commits.
