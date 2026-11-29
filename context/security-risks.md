# Security Risks

The risks in this app, who handles each one, and when. Rules live in `security-context.md`. This file tracks what could go wrong.

**Last reviewed:** 2026-11-29, the whole-app review before go-live (spec 142): see "Review 2026-11-29" below. Before that, 2026-11-24 after folder 05, 2026-11-23 after folder 03, and first written 2026-11-21 from the plan. Review again whenever a new outside service, file type or build is added.

**Severity:** High means someone could read, change or lose the client's financial records, or act in his Google account. Medium means it weakens a protection, or depends on another failure. Low means the impact is limited.

**Owner:** Developer (the author), Client.

**Status values:** `Open`, `Fixed` (with the spec that fixed it), `Accepted` (with the reason, and who accepted it).

## 1. Found In The Current Code

| ID | Severity | Risk | Evidence | Fix | Status |
|---|---|---|---|---|---|
| S1 | Medium | Another user account on the Mac can read the books, logs and encrypted files | The data folder was created `drwxr-xr-x` and `books.db` `-rw-r--r--` (seen 2026-11-29 in a client build's folder) | `makePrivateFolder` sets the data folder to 0700 on every launch, before anything is written | **Fixed 2026-11-29 (142)** |
| S2 | Medium | The author's own Google test client id, once in `.env`, would be built into the client's app as a built-in id | electron-vite puts `.env`'s `MAIN_VITE_` values into the main bundle; checked with an invented id | The client's build (`--mode client`) replaces them with `undefined`; its package check fails on any real-shaped client id | **Fixed 2026-11-29 (144a)** |
| S3 | Low | Disconnecting Google leaves the sheet links in the books unmarked (`security-context.md`, "Google Access") | Follow-up from spec 108 | Nothing reaches Google without a connection, and reconnecting to the same project finds the same files, so a mark changes nothing | Recommended for acceptance, for the author to confirm |
| S4 | Low | Six moderate `npm audit` findings (`minimatch` inside electron-builder) | `npm audit`: 6 moderate; `npm audit --omit=dev`: 0 | Build-time only, never in the app. Recheck when electron-builder updates | Recommended for acceptance, for the author to confirm |

## Review 2026-11-29 (spec 142)

What was run: `npm audit` and `npm audit --omit=dev`; a search of every tracked file and the whole git history for Google keys, client ids, client secrets, refresh and access tokens, private keys and GitHub tokens (only invented test values, such as `GOCSPX-InventedForBridgeTest`); `references/` confirmed ignored and `wireframe/brain/` holding only Markdown; the window settings, the policy, navigation, permission handlers, fuses and launch guard (all in place, each with its test); links opened only as `https` (`openHttps`); every log call (events, codes and counts only, and the logger's own check); the size limits on statement, CSV and invoice files; CSV formula escaping (`=`, `+`, `-`, `@`, tab, return); `RAW` writes to Sheets.

| ID | Status on 2026-11-29 |
|---|---|
| L1 to L4 | Fixed, as recorded |
| L5 | Fixed (096: a locked quarter refuses every change in the posting service) |
| L6 | Fixed (035, 094: one GST helper, BAS tests against hand-worked figures) |
| G1 | Fixed (107: `safeStorage`, main process only, `drive.file`). Since 140j his own client id is encrypted the same way |
| G2 | Fixed (114: full email and role, confirmed; no link sharing) |
| G3 | Fixed (110 `RAW`, 098 CSV escaping) |
| G4 | Fixed (116, 117: proposals accepted one by one) |
| G5 | Fixed (115: who can see what, Stop sharing) |
| G6 | Fixed by decision: the client owns the Google project (`decisions/google-project-owner.md`, 140j, 140k) |
| G7 | Mitigated (118): Google's pages only, isolated, no bridge; its session now in the private data folder |
| U1 | Fixed for OFX and CSV (5 million characters, checked before reading); invoice files 5 MB |
| U2 | Fixed (138: checked before replacing, current file kept until it works) |
| U3 | Fixed, as recorded |
| D1 | **Open, for the author:** FileVault on his Mac (client question 12) and the private data folder (S1) are the protection; encryption of the books file itself (`decisions/local-data-storage.md`) is not built. Accept with FileVault confirmed at handover, or schedule encryption |
| D2 | Built (136 to 138). A backup and a restore on his Mac at handover (151) |
| D3 | Checked: log calls carry events, codes and counts only |
| D4 | Fixed (010; ` Dev` name and folder) |
| B1 | Run: see S4 |
| B2 | Fixed (014), and the client's build also checked for a client id (144a) |
| B3 | Accepted 2026-11-29 by the author (`decisions/go-live-delivery.md`): ad-hoc signed, so macOS may ask once after each new copy to let Plumb use its Keychain item; he chooses Always Allow |
| K1, K2, K4 | Unchanged: Impeccable's live mode and launcher not used |
| K3 | Fixed: `references/` is ignored and untracked; `wireframe/brain/` holds Markdown only |

## 2. The Books

| ID | Severity | Risk | What to do | Owner | Due |
|---|---|---|---|---|---|
| L1 | High | An entry that does not balance is saved, and every report is wrong | One posting service checks every entry. A test posts through every route. A check on launch confirms the trial balance is zero | Developer | Spec 039. **Fixed 2026-11-23:** `postEntry`, `changeEntry` and `removeEntry` (039, 040) are the only writers (guard test 041), every route is tested, and the launch check (043) finds a book that does not balance |
| L2 | High | Money stored as floats drifts by cents | Integer cents only, with a lint rule against `parseFloat` in `src/domain`, `src/import` and `src/services` | Developer | Spec 005. **Fixed 2026-11-22 (005), re-confirmed 2026-11-23 (045):** no float in `domain`, `data` or `services`, and the GST maths (035) is exact integer arithmetic |
| L3 | High | Importing a file twice doubles transactions | Unique keys on statement lines, and a test that imports the same file twice | Developer | Spec 060. **Fixed 2026-11-24 (056, 060, 063):** the key is the bank's id or one worked out from the line, unique per account in the table. Tests import the same file twice, an overlapping file, and a 10,000-line file twice, in the service and in the packaged app |
| L4 | High | A crash or failed migration corrupts the file | Transactions for every write, a copy before each migration, an integrity check after | Developer | Spec 012. **Fixed 2026-11-22 (012), extended 2026-11-23 (039, 043):** every service write is one transaction (tested by forcing a failure halfway), and the books check runs the integrity check on every launch |
| L5 | Medium | A past period changes after the BAS is done | Period lock, enforced in the posting service | Developer | Spec 096 |
| L6 | Medium | Wrong GST rounding or basis gives wrong BAS figures | One tested GST helper. BAS tests against figures worked out by hand | Developer | Specs 035, 094 |

## 3. Google Access

| ID | Severity | Risk | What to do | Owner | Due |
|---|---|---|---|---|---|
| G1 | High | A stolen refresh token gives access to the client's Drive | Encrypt with `safeStorage`, keep in the main process, never log it, and ask only for `drive.file` | Developer | Spec 107 |
| G2 | High | A sheet is shared with the wrong person | Show the full email and role and ask to confirm. No link sharing | Developer | Spec 114 |
| G3 | High | A description starting with `=` becomes a formula in the accountant's sheet | Write `RAW` values. Escape CSV exports | Developer | Specs 110, 098 |
| G4 | Medium | An accountant's edit changes the books unseen | Edits are proposals, accepted one by one | Developer | Specs 116, 117 |
| G5 | Medium | The accountant keeps access after the relationship ends | A clear "who can see what" list, and a one-click Stop sharing | Developer, Client | Spec 115 |
| G6 | Medium | The OAuth project sits in the developer's account, not the client's | Create it in the client's Workspace, and give the developer a limited role, removed at handover | Developer, Client | Spec 106 |
| G7 | Medium | The optional in-app Google Sheet panel (added 2026-11-22): Google may refuse or later block the sign-in inside it, and it keeps a Google sign-in session in the app's data folder | Load only Google's own pages, in an isolated, sandboxed panel with no bridge to the app. No tricks to get past Google's block, which would break Google's rules, unless the author decides otherwise. Always offer Chrome. Clear the session on Disconnect. By the author's choice the app shows no warning about this; the author explains it to the client | Developer, Client | Spec 118 |

## 4. Untrusted Files

| ID | Severity | Risk | What to do | Owner | Due |
|---|---|---|---|---|---|
| U1 | Medium | A huge or malformed bank file freezes or crashes the app | A size limit, a parser that never throws on bad rows, and tests with broken files | Developer | Specs 058 to 060. **Fixed for OFX 2026-11-24 (058, 062):** 5 million characters at most, checked on the file's size before it is read; a line that cannot be read is listed, never thrown; hostile and broken text tested; 10,000 lines read in under a second. The CSV reader (059) waits for the header row, and needs the same tests |
| U3 | Medium | A compromised screen asks the main process to read any file on the Mac, by passing it as the path of a "statement" | The path is only ever read by the main process after checking it is a plain file under the size limit. Only what a statement reader accepts is ever returned, and a refused file gives a reason code and the last four digits of an account number, never its content. Tested: a text file of notes is refused with nothing of it in the answer | Developer | Specs 062, 064. **Mitigated 2026-11-24.** A screen cannot name a path of its own for anything else, and a dropped file's path comes from the preload's `pathForFile` |
| U2 | Medium | A restore from a tampered or wrong file replaces good books | Validate before replacing, keep the current file until the restore succeeds | Developer | Spec 138 |

## 5. Data On The Device

| ID | Severity | Risk | What to do | Owner | Due |
|---|---|---|---|---|---|
| D1 | High | A lost or stolen Mac exposes the books and the Google token | FileVault on, a strong login password, and the steps in section 7. Encryption at rest per `decisions/local-data-storage.md` | Client, Developer | Folder 12 |
| D2 | High | The Mac dies and the books are gone | Automatic encrypted backups, and a restore tested before go-live | Developer, Client | Specs 136 to 138 |
| D3 | Medium | Logs hold financial details | Log ids and counts only. Check the logs before go-live | Developer | Every spec |
| D4 | Medium | The development build opens the real data | A separate `Dev` app name and data folder | Developer | Spec 010 |

## 6. Dependencies And Build

| ID | Severity | Risk | What to do | Owner | Due |
|---|---|---|---|---|---|
| B1 | Medium | A dependency has a known flaw | Run the audit at each dependency change and before each release, and record the result with its date | Developer | Every spec |
| B2 | Medium | A build ships `.env`, fixtures or the developer's home path | Package from a whitelist, and fail the build if the home path appears | Developer | Spec 014 |
| B3 | Medium | An unsigned or re-signed app loses access to its Keychain-backed token | Test after a rebuild. Keep the signing identity and app id fixed | Developer | Specs 107, 144 |

## 6a. Outside Skills (added 2026-11-21)

| ID | Severity | Risk | What to do | Owner | Due |
|---|---|---|---|---|---|
| K1 | High | Impeccable's live mode runs `claude` with permissions bypassed when no chat session is polling | Never use `live` or `generate`. Written in its `SOURCE.md` and `ai-workflow-rules.md` | Developer | Spec W01a |
| K2 | Medium | Impeccable's launcher downloads and runs a native binary that was not read | Use the documented fallback with no launcher, until the author decides otherwise | Developer | Spec W01a |
| K3 | High | Real QuickBooks screenshots with the client's figures end up in `wireframe/brain/` or in git. Since 2026-11-22, 20 unblurred screenshots of his live QuickBooks are in `references/imagesforaccountant/` | Sample company or blurred screenshots where possible. Keep `references/` and `wireframe/brain/` images out of git (`.gitignore` at spec 001, before the first commit), or move them outside the project. Never copy their names or figures anywhere | Developer, Client | Before the first commit |
| K4 | Low | A skill is updated upstream with new behaviour | Pin the reviewed commit. Read any newer commit in full before updating | Developer | W01, W01a, W01b |

## 7. If The Worst Happens

Give the client these steps at handover.

- **The Mac is lost or stolen:** change the Google password and remove the app's access in the Google account security page. Restore the books on another Mac from the latest backup.
- **The Google account is compromised:** remove the app's access, change the password, check the Drive sharing list for each published sheet, then reconnect.
- **A secret leaked:** the developer rotates it at once, and records what happened.
