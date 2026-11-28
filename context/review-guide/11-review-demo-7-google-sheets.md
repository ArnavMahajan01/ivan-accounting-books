# 11: Folder 09, Demo 7: Google Sheets and the Accountant (specs 105 to 121)

## What was built

| Spec | What | Checked against real Google? |
|---|---|---|
| 105 | Skill: Google Sheets and Drive (plain `fetch`, no Google library) | n/a |
| 106 | Setup: `.env`, build-time client id, `npm run google:check`, **console steps written for you** | **Waiting for you** |
| 107 | Connect: system browser, PKCE, loopback on 127.0.0.1, refresh token in the Keychain | No |
| 108 | Disconnect (revoke and forget) and the "sign in again" banner | No |
| 109 | Workbook layout (pure): the app's tabs found by a hidden marker, his tabs, columns and rows kept | n/a (pure) |
| 110 | Publish to a new workbook: a folder, RAW values, protected app columns (migration 0013) | No |
| 111 | Publish again: same workbook in place, his tabs and columns kept, changes counted; Publish as new | No |
| 112 | Sheet-style preview of exactly what Google will get; works offline | No |
| 113 | Ready formulas: six formulas as data, a tab in every workbook, Copy in the app | No |
| 114 | Share a workbook: one named email, a role, Check before sharing | No |
| 115 | Shared sheets by person: who sees what, change role, stop sharing | No |
| 116 | Read back: every two minutes, the accountant's edits become proposals (migration 0014) | No |
| 117 | Accountant changes screen: was and now, Accept (through the posting service) or Reject | n/a (local) |
| 118 | The Google sheet inside the app: off by default, Google pages only, falls back to the browser | No |
| 119 | Open side by side: opens the browser and says how to tile | No |
| 120 | Five guides: Connect Google, Publish a report, Share a sheet, Use ready formulas, Accept or reject your accountant's changes | n/a |
| 121 | The demo: prepared, **not held** | No |

**Everything above was built and tested against an in-memory Google** (`src/google/fake-google.ts`)
and a fake `fetch`. It has never talked to Google. File 14 is how you test it for real.

## Two ways to test

### A. Without a Google account: the in-memory Google (today)

```sh
GOOGLE_FAKE=1 npm run dev
```

- Settings, the **Google** card, **Connect Google**: no browser opens; it says **Connected as
  owner@example.com**.
- Its "Drive" is a JSON file, `fake-google.json`, in the ` Dev` data folder, so links survive a
  restart.
- **What you can test this way:** connect and disconnect, the preview, publish, publish again
  (counts, "Kept as they are"), Publish as new, the Ready formulas list and Copy, Share with an
  email and role, Check before sharing, the Shared sheets page, change role, stop sharing, the
  Accountant changes page when empty, the side-by-side message.
- **What you cannot test this way:** opening a real sheet, typing in it as the accountant, Google's
  protections, Google's sharing email, the sheet inside the app. **The in-memory Google has no
  screen for playing the accountant.** Its `pretendEdit` is used only by the automated tests. So
  Accept and Reject can only be seen by hand against real Google.

### B. With real Google (after file 14)

Follow file 14 first. Then the walk below exactly as the demo script has it.

## The walk (about 20 minutes, real Google, two test accounts)

1. **Connect.** Settings, Google card, **Connect Google**. Your browser opens Google's page. Sign in
   as the test **owner**. Google lists what the app asks for: **only the files it makes** (scope
   `drive.file`). Allow. The browser says "You can close this tab". Back in the app: **Connected as
   <owner email>**, and a sentence about the folder.
2. **Publish a report.** Reports, **Profit and loss**, **Publish to Google Sheets**. The preview:
   "Goes to: a new workbook in the Accounting Books folder", the tabs, every cell, "Nothing is sent
   until you click Publish". Click **Publish**, then **Open in Google Sheets**. In Sheets: the
   figures, heading rows saying it is a copy. Click a description cell: plain text, never a formula.
3. **His work is kept.** In the sheet add a tab `My workings`, and type in column D of the report tab.
   In the app, **Publish to Google Sheets** again: "the workbook you published …, updated in place",
   "Kept as they are: My workings". **Publish again**. In Sheets: the tab and column are still there.
4. **Ready formulas.** The **Ready formulas** tab in Sheets: each formula with a working example.
   In the app, Shared sheets, **Ready formulas**, **Copy** "GST in an amount", paste into a cell in
   his tab. Check the result is right (one eleventh).
5. **Publish the transactions.** Transactions, **Publish to Google Sheets**, **This quarter**,
   **Publish**. (This is the only workbook that sends changes back. It has a Ref column with each
   entry's id.)
6. **Share.** Shared sheets, **Share…**: the Transactions sheet, the test **accountant's** email,
   **Editor** ("can change the Account, GST and Note columns. Changes come back to you to
   accept"). **Continue**, **Check before sharing** shows the full email and role. **Share**. The
   page: the accountant "can see 1 sheet". Change the role, and back.
7. **The accountant edits.** In a separate Chrome profile signed in as the test accountant, open the
   sheet from Google's email. Try to change an **amount**: Google refuses (protected). Change the
   **Account** of one line to `Tools and small equipment`, and a **Note**.
8. **Accept.** Back in the app, within two minutes (or **Check now** on Accountant changes) the
   sidebar count shows the changes. Each: the line, the old value crossed out, the new one, **What
   accepting does**. **Accept** the account change, **Reject** the note. Transactions: the line has
   the new account; its history says it changed.
9. **Publish again.** Publish the transactions again: "updated in place", with the rows that changed.
   The rejected note goes back to what the books hold.
10. **Inside the app, or side by side.** Settings, tick **Open sheets inside the app**. Shared sheets,
    **Open here**. Either Google lets you sign in and it works, or it says it could not open there,
    with **Open in Chrome** (which opens your default browser). **Write down which, in
    `context/progress/118-in-app-sheet.md`.** **Open side by side** opens the browser and says how to
    tile.
11. **Stop sharing.** Shared sheets, **Stop sharing everything** beside the accountant, confirm. The
    sheet stays in Drive; the accountant loses access (check in the accountant profile).
12. **Disconnect.** Settings, Google, **Disconnect**. Then in the owner's Google Account,
    Security, Third-party access: the app is gone.
13. **Help:** the five Google Sheets guides.

## What to check (security and correctness)

- [ ] Nothing is sent to Google before **Publish** or **Share** is clicked (hard rule 2).
- [ ] The app asks only for `drive.file`. In Drive, the app can see only its own files.
- [ ] Bank descriptions are written as RAW: put a description starting with `=` in a test (e.g. via a
      CSV with `=1+1` as a description) and check the sheet shows the text, not 2.
- [ ] The app's columns are protected; the accountant can change only Account, GST and Note.
- [ ] An accountant's edit changes nothing in the books until **Accept** (invariant 5).
- [ ] Accept goes through the posting service: the entry balances, and history shows the change.
- [ ] Accepting an account change keeps the line's GST code (a choice made without you; check it is
      what you want).
- [ ] A change to a line in a locked quarter cannot be accepted.
- [ ] Sharing is to one named email only. No "anyone with the link".
- [ ] After a restart you are still connected (the token was kept).
- [ ] Search the data folder and `logs/app.log` for the token and the email in plain text: neither
      must appear. (`grep -r "ya29\." ~/Library/Application\ Support/Accounting\ Books*` finds an
      access token if one leaked; expect nothing.)
- [ ] Offline (Wi-Fi off): the preview still works; Publish says it is offline, in plain words.
- [ ] Test project only: after 7 days the "Google needs you to sign in again" banner appears.
      Expected for a project in Testing.

## Open items and decisions for you (folder 09's choices)

1. Plain `fetch`, no Google library.
2. The gate "107 waits for 106" was passed over, at your request, building against the in-memory
   Google.
3. A workbook per report and period, pinned to the whole quarter or year, named like
   "Profit and loss · Oct–Dec 2026".
4. Only the Transactions workbook brings changes back, with a Ref column holding the entry id.
5. His tabs are found by a hidden marker.
6. "Connected as" comes from Drive's `about`.
7. The sheet inside the app is off until ticked, kept in `app_meta`.
8. Accepting an account change keeps the line's GST code.
9. A whole quarter or year typed as custom days is labelled as the quarter or year.

Also open: "Open in Chrome" opens the default browser; the Transactions history does not say an
accepted change came from the accountant (the audit row has it); Disconnect does not mark the sheet
links as disconnected (for the security review, 142).

Ask the client: questions 6, 7, 8, 21, 22, 23.
