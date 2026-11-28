# 02: Setup, Running and the Checks

## 1. One-time setup

1. Open a terminal in the project folder (`Accounting Books`).
2. Check Node: `node --version` must print 24 or later (`engines` in `package.json`).
3. `npm install`. npm 12 asks about `fsevents`' install script; it is denied on purpose in
   `allowScripts`, so ignore it.
4. `npm run check`. Expected today: typecheck clean, lint clean, then
   `Test Files 141 passed (141)` and `Tests 1367 passed (1367)`. It takes about 15 seconds.

**VS Code terminal:** VS Code sets `ELECTRON_RUN_AS_NODE=1`, which makes Electron behave like
plain Node. `npm run dev` already unsets it. If you launch Electron any other way from VS Code's
terminal, put `env -u ELECTRON_RUN_AS_NODE` in front.

## 2. The three ways to run the app

| Way | Command | App name | Data folder | Use it for |
|---|---|---|---|---|
| Development | `npm run dev` | Accounting Books Dev | `~/Library/Application Support/Accounting Books Dev` | Day-to-day trying, hot reload |
| Development, in-memory Google | `GOOGLE_FAKE=1 npm run dev` | Accounting Books Dev | same | Trying Google screens without a Google account |
| Built, unpackaged, with its own folder | `npm run build`, then `env -u ELECTRON_RUN_AS_NODE npx electron out/main/index.js --data-dir=/absolute/path/to/folder` | Accounting Books Dev | the folder you name | Testing your own books apart from everything else (file 15) |
| Packaged Mac app | `npm run package`, then open `release/mac-arm64/Accounting Books.app` (right-click, **Open** the first time, because it is not signed yet) | Accounting Books | `~/Library/Application Support/Accounting Books` | Demos to the client, the closest thing to what he will get |

Notes:

- The development and packaged apps **never share books**: the ` Dev` suffix gives each its own
  folder and its own single-instance lock.
- `--data-dir=` works only in an unpackaged run, and only with an absolute path. The packaged app
  ignores it, on purpose, so the client's app can never be pointed elsewhere.
- `npm run dev -- -- --data-dir=/absolute/path` should also pass the flag through electron-vite
  (its CLI forwards arguments after `--` to Electron). **Not run while writing this guide**; the
  `npx electron out/main/index.js` form is the one the layout tests use, and it is known to work.
- Closing the window quits the app (client question 17's assumption).
- `GOOGLE_FAKE=1` is ignored by the packaged app.

## 3. What is in the data folder

| File or folder | What it is |
|---|---|
| `books.db` (+ `-wal`, `-shm`) | **His own books**, the one SQLite file that is the truth |
| `sample/books.db` | The sample books, only while sample data is loaded. Clearing deletes this folder only |
| `books-before-restore.db` | The books replaced by the last restore, kept until the next restore |
| `logs/app.log` (and `app.1.log` to `app.3.log`) | JSON lines, mode 600, rotated at 5 MB. No amounts, names or descriptions |
| `google-sign-in.bin` | The Google refresh token and email, encrypted with the Mac Keychain (`safeStorage`) |
| `fake-google.json` | The in-memory Google's "Drive", only in `GOOGLE_FAKE=1` runs |
| Window size, appearance, Help stars and tags | Small checked files, per Mac |
| Pre-migration copies | Made before any migration runs on existing books |

The backup encryption key is in the **Mac Keychain**, not in the folder. The recovery key is shown once
when backups are turned on.

Open the folder from the app: Settings, **About**, **Show in Finder**.

## 4. Starting fresh

The first launch with no books shows a choice: **Start with sample data** or **Start my own books**.
The choice is remembered inside `books.db`. To see the choice again you need a data folder with no
books in it.

Safest ways, none of which deletes anything:

- **For a clean test:** use the built app with a new empty folder: `--data-dir=$HOME/AB-test-1` (file 15).
- **To reset the development app:** quit it, then in Finder **rename**
  `~/Library/Application Support/Accounting Books Dev` to something like `Accounting Books Dev old`.
  The next `npm run dev` starts fresh. Delete the old one yourself later if you want.
- **To refresh only the sample books:** Settings, **Developer** card, **Clear sample data**, then
  **Load sample data**. This never touches `books.db`.

Do not rename or delete the packaged app's folder (`Accounting Books`, no ` Dev`) without checking
what is in it first. Once you test with your own data, that folder holds it.

## 5. Every check, and what "pass" looks like

Run these from the project folder. Read the output, not only the exit code.

| Command | Takes | Pass looks like | Fail looks like |
|---|---|---|---|
| `npm run typecheck` | ~10 s | No output after the two `tsc` lines | `error TS...` with file and line |
| `npm run lint` | ~20 s | No output after `eslint . --max-warnings 0` | A list of files with rule names. Boundary breaks show as `boundaries/...` |
| `npm test` | ~15 s | `Tests 1367 passed (1367)` | `FAIL` lines with the test name |
| `npm run check` | ~45 s | All three above | First failure stops it |
| `npm run format:check` | ~5 s | `All matched files use Prettier code style!` | Files listed |
| `npm run build` | ~20 s | Writes `out/main`, `out/preload`, `out/renderer` | A Vite error |
| `npm run package` | 1 to 3 min | `release/mac-arm64/Accounting Books.app`, then `Package check passed: N files` | The package check names a file that must not ship (source maps, tests, `.env`, fixtures) |
| `npm run test:e2e` | 3 to 5 min | Packages, then Playwright: all passed. The packaged app loads and clears sample data, imports files, posts a line, reconciles, saves a report, locks a quarter | A Playwright failure with a trace |
| `npm run test:layout` | 3 to 6 min | Every page, sheet and panel at 1100, 1280, 1440 and 1700 wide, no problems. Also Help's stars, tags and Keep on screen, and the CSV import screen | A list of what broke: a column cut off, a heading misaligned, a sideways scroll. Screenshots in `test-results/layout/` |
| `npm run ledger -- check --file <path>` | ~5 s | `Books check: ok (N entries, M lines).` | Names what is wrong |
| `npm run ledger -- trial-balance --file <path>` | ~5 s | The trial balance, `Balanced: yes` | `Balanced: no` (must never happen) |
| `npm run google:check` | 1 min, needs you | `Drive answered 200. Files the app can see: {"files":[]}` then `Disconnect: disconnected.` | Without `.env`: "Put MAIN_VITE_GOOGLE_CLIENT_ID in .env first" |

Look at the layout screenshots in `test-results/layout/` after `npm run test:layout`. It is the
quickest way to see every screen at every size without clicking.

## 6. Tools inside Claude Code for checking

Type these to Claude in this project:

- **"check invariants"**: the `check-invariants` skill audits the ten invariants and the boundaries.
- **"run the done check"**: the `done-check` skill runs the done checklist and reports honestly.
- **`/impeccable critique`** or **`/impeccable audit`** on a screen, for a design review.
- **`/code-review`** for a bug review of a diff.

## 7. Things that will look odd and are fine

- The packaged app is **not signed**, so macOS warns on first open. Right-click, **Open**. Signing is
  spec 143 and 144 (folder 12, needs a paid Apple Developer account, your decision).
- About shows version `0.0.0`.
- macOS may ask to let the app use the Keychain the first time backups or Google are used. Click
  **Always Allow**. An unsigned build may ask again after each rebuild; a signed build will not.
- Google shows "not set up in this copy of the app" until `.env` has the client id (file 14).
- "Sample data" beside every page title means the sample books are open, not his own.
