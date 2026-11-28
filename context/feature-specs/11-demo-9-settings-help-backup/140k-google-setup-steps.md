# 140k: Set Up Your Google Project, Step By Step

The client makes his own Google Cloud project (`decisions/google-project-owner.md`). He is not technical, so the app walks him through it one step at a time, with what to click, what not to do, and Back and Next, and ends by saving the client id (spec 140j).

**Client sees:** in Settings, Google card: **Set up Google…** when no project is set up. It opens a step-by-step sheet. The walkthrough's last stop (spec 140n) opens the same sheet.

## Depends On

- 140j, 107 (Connect Google), 027 (the guide format)

## Implementation

1. `src/renderer/sheets/google-setup-steps.ts`: the steps as data (title, what to do, a "Do not" line where there is one, an optional image, an optional address to copy). The steps, in this order:
   1. What this is and why: "Your own Google project lets this app put your reports in your Google Drive. You make it once. It is free. About 30 minutes." Which Google account to use: his business Google account (Workspace if he has one).
   2. Open the Google Cloud console (address with **Copy link** and **Open in browser**). Create a project named `Accounting Books`. **Do not** add billing or a payment card: none is needed. If Google asks, stop.
   3. Turn on the Google Drive API and the Google Sheets API (APIs and Services, Library). **Do not** turn on anything else.
   4. The consent screen (Google Auth Platform): app name, his email. Audience **Internal** if he has Workspace, otherwise **External** and add his own email under Test users (client question 33).
   5. Data access: add only the scope `…/auth/drive.file` (Copy). **Do not** add `drive` or `spreadsheets`: they would let the app see all his files.
   6. Clients, Create client, type **Desktop app**. Copy the Client ID and Client secret. **Do not** email them or put them in a shared document.
   7. Paste the Client ID and Client secret here, into masked fields with no Show button. **Save** checks them (spec 140j) and says what is wrong in plain words. After Save the fields are emptied, and the app never shows the values again.
   8. Done: **Connect Google** (spec 107).
2. `src/renderer/sheets/GoogleSetupSheet.tsx`: one step at a time on the existing `Sheet`, "Step 3 of 8", **Back**, **Next**, **Close**. Back is there from step 2. Closing keeps the step reached for this session, and reopening starts there. Every screen state: saving, a refused id, no Keychain.
3. `src/renderer/sheets/GoogleCard.tsx`: **Set up Google…** when `google.client.get` says `none`. When `saved`: "Your own Google project" and **Change…** and **Remove**. Remove asks first.
4. Opening the console uses the existing https-only `openInBrowser` (`src/main/google-setup.ts`). The app opens nothing by itself.
5. Guide `guides/connect-google.json` gains a section "Make your Google project" with the same steps, so it is also in Help.

## Rules And Edge Cases

- Google renames its console often. Each step says what to look for in words and suggests searching the console for them. The steps are checked against the real console when the author does them, and the date is written in the progress file.
- No screenshot of a real console holding a real id.

## Scope Limits

- Does not make the project for him through any Google API. Needs a developer account (hard rule 5).
- No video.

## Check When Done

- With no id: Settings, Google card, Set up Google… opens step 1. Next goes through all 8; Back goes back from every step. Closing and reopening returns to the same step.
- An invented wrong id is refused at step 7 with a sentence naming the field. A valid invented id is saved and step 8 offers Connect Google.
- The author follows the steps against the real console once and writes down the date and any step whose words had changed.
- Keyboard only: Back, Next, Close, Copy and Save all reachable with Tab, with a visible focus ring. Reads well at 1100 and 1700 wide, light and dark.
- The checks in `README.md` ("Every Spec") pass.
