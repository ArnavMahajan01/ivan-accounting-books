# 14: Connecting Real Google, With Your Own Test Accounts

This is spec 106's console steps, written out in full, then the first real test. Until it is done,
**nothing in folder 09 has been checked against real Google.** Allow about 30 to 45 minutes.

Google renames its console menus often. The names below were read on 2026-11-27. If a menu is not
where it says, search the console for the words in bold.

## Decide first: which Google accounts

You need **two** Google accounts, both invented for testing:

| Role | What it is for | Suggestion |
|---|---|---|
| Test **owner** | Plays the client. Connects the app, owns the workbooks | A new Gmail you make for this, e.g. "ab-test-owner" |
| Test **accountant** | Plays the accountant. Receives the share, edits the sheet | A second new Gmail, e.g. "ab-test-accountant" |

You can use your own everyday Google account as the owner if you prefer. The app only ever sees files
it made itself (scope `drive.file`), so it cannot read the rest of your Drive. But a separate test
account is cleaner: nothing to tidy up afterwards, and you will not mix test sheets with your own.

**Never use the client's or his accountant's real Google accounts for testing.** At go-live the
client's own project lives in his Workspace (client question 14).

The project itself is created with **your** Google account (it is the developer's console). That can
be the same as the test owner or not.

## Part 1: The Google Cloud project (once)

1. Go to https://console.cloud.google.com and sign in with your own Google account.
2. Top bar, the project picker, **New project**. Name: `Accounting Books Test`. No organisation is
   fine. **Create**. Make sure it is the selected project afterwards.
   - Cost: Google Cloud may ask for billing details for some things. **This project needs no billing
     and no paid service.** The Drive and Sheets APIs are free at this use. If it ever asks you to
     add billing for these steps, stop: hard rule 5 (no paid service without your decision).
3. **APIs & Services → Library.** Search **Google Drive API**, open it, **Enable**. Back to the
   library, search **Google Sheets API**, **Enable**.
4. **Google Auth Platform** (older name: "OAuth consent screen"). If it asks to get started:
   - **Branding:** app name `Accounting Books (test)`, user support email: your email. Developer
     contact: your email. Save.
   - **Audience:** user type **External**. Publishing status **Testing** (leave it in Testing).
   - **Test users → Add users:** add both test accounts' emails (owner and accountant). Save. Only
     these accounts can sign in while the project is in Testing.
5. **Data Access → Add or remove scopes.** Find and tick only:
   `https://www.googleapis.com/auth/drive.file`
   ("See, edit, create and delete only the specific Google Drive files you use with this app").
   **Nothing else.** Not `drive`, not `spreadsheets`. Update, Save.
6. **Clients → Create client.** Application type **Desktop app**. Name `Accounting Books desktop`.
   **Create**. Copy the **Client ID** (ends with `.apps.googleusercontent.com`) and the **Client
   secret**. You can download the JSON too, but keep it **outside** the project folder.

A desktop app's client id and secret are not truly secret (Google treats a desktop app as a public
client and protects sign-in with PKCE). Still, keep them out of git: `.env` is ignored.

## Part 2: Put the client id into the project

1. In the project folder:
   ```sh
   cp .env.example .env
   ```
2. Open `.env` and fill in:
   ```
   MAIN_VITE_GOOGLE_CLIENT_ID=<the client id>
   MAIN_VITE_GOOGLE_CLIENT_SECRET=<the client secret>
   GOOGLE_FAKE=
   ```
   Leave `GOOGLE_FAKE` empty (real Google).
3. Check `.env` is ignored: `git status` must **not** list `.env`. If it does, stop and tell Claude.
4. Never paste these values into a chat, a spec, a progress file or a commit.

## Part 3: The first check (spec 106's "Check When Done")

```sh
npm run google:check
```

1. Your browser opens Google's sign-in. Sign in as the **test owner**.
2. Google warns "Google hasn't verified this app". Expected for a Testing project: **Continue**.
3. It asks for access to "only the specific Google Drive files you use with this app". **Continue**.
4. The browser says you can close the tab.
5. The terminal prints:
   ```
   Drive answered 200. Files the app can see: {"files":[]}
   Disconnect: disconnected.
   ```
   Empty files list = correct: the app can see none of your Drive.

If it fails:

| You see | Likely cause |
|---|---|
| "Put MAIN_VITE_GOOGLE_CLIENT_ID in .env first" | `.env` missing or the name misspelt |
| A Zod error naming `MAIN_VITE_GOOGLE_CLIENT_ID` | The value does not end `.apps.googleusercontent.com` |
| Google: "Access blocked: ... has not completed the Google verification process" / "access_denied" | The account is not in **Test users** |
| Google: "redirect_uri_mismatch" | The client is not a **Desktop app** type. Make a new Desktop client |
| Google: "invalid_client" | Wrong id or secret, or a space copied with it |
| "This app is blocked" on a Workspace account | The Workspace admin blocks unverified apps. Use a plain Gmail test account |

6. When it passes, write in `context/progress/106-setup-google.md`, in its table: the date, "console steps done",
   "google:check passed". **No ids or secrets.**

## Part 4: Run the app against real Google

The client id is read **at build time**, so rebuild after changing `.env`.

- Development: `npm run dev` (with `GOOGLE_FAKE` empty in `.env`, and not set in your shell).
- Packaged: `npm run package`, then open `release/mac-arm64/Accounting Books.app`. Check
  `npm run package`'s contents check still passes: it must not ship `.env` itself, only the id
  compiled into the main process.

Then:

1. Fresh sample books (Settings, Developer, Clear, Load).
2. Settings, **Google** card: it now says **Not connected** with **Connect Google** (instead of "not
   set up in this copy of the app").
3. **Connect Google**. Browser, sign in as test owner, allow. App: **Connected as <owner email>**.
   (If it says only "Connected" with no email, Google refused `about.get`; note it in
   `context/progress/107-connect-google.md`.)
4. **Quit the app and open it again.** Still connected (the refresh token was kept in the Keychain).
5. Search for leaks:
   ```sh
   grep -r "ya29\." "$HOME/Library/Application Support/Accounting Books Dev" "$HOME/Library/Application Support/Accounting Books" 2>/dev/null
   grep -r "<owner email>" "$HOME/Library/Application Support/Accounting Books Dev/logs" 2>/dev/null
   ```
   Expect nothing. (`ya29.` starts a Google access token.)
6. Now walk file 11's walk, steps 2 to 13, exactly.
7. For the accountant's side: open Chrome, make a **new Chrome profile** (top right, the profile
   icon, **Add**), sign in there as the test accountant. That keeps the two accounts apart. Google's
   share email goes to the accountant's Gmail; open the link in that profile.

## Part 5: Record what you saw

For each of specs 107 to 121, the progress file has a **"Not checked"** line about real Google. As you
check each, add a line under "Verified" with the date and what happened, or write the problem in file
20 if it failed. The specs and what to look for:

| Spec | Look for |
|---|---|
| 107 | Connect, Connected as, still connected after restart, no token in files or logs |
| 108 | Disconnect revokes (the app disappears from the owner's Google Account, Security, Third-party access); the "sign in again" banner after a revoke from Google's side |
| 110 | A folder "Accounting Books" in the owner's Drive with the workbook; values RAW; app columns protected |
| 111 | Publish again in place; his tab and column kept; "Publish as new" makes a second workbook |
| 112 | The preview matches the sheet cell for cell |
| 113 | Each ready formula gives the right result in real Sheets |
| 114 | The accountant gets Google's email; role is exactly what was chosen; no link sharing |
| 115 | Changing role and stopping sharing take effect in Google |
| 116 | The accountant's edit appears within two minutes, or on **Check now** |
| 118 | Whether Google allows sign-in inside the app's view, or it falls back to the browser. **Write which** |
| 119 | Side by side opens the browser |

## Tidy up after testing

- In the owner's Drive, delete the "Accounting Books" folder before a demo rehearsal.
- In the app, Disconnect.
- Leave the Google Cloud project in place; you will use it for every demo until go-live.
- A Testing project's sign-ins expire after **7 days**. Expected; the banner "Google needs you to
  sign in again" appears. The client's own project (Internal, in his Workspace) will not have this.

## At go-live (not now)

Folder 12 / client question 14: a project in the **client's** Workspace, Audience **Internal**, no
7-day limit, no Google review needed for `drive.file`. His Workspace admin may need to allow sharing
with outside accounts (client question 8). The client id goes into the release build the same way.
