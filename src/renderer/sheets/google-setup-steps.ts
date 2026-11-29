// The steps for making his own Google project (spec 140k, decisions/google-project-owner.md), as
// data, so the sheet and its tests read the same words. Google renames its console often, so each
// step says what to look for in words, and to search the console for them if a menu has moved.
// Checked against the console's names on 2026-11-29 (review guide, file 14), not yet clicked
// through with a real account.

import { DRIVE_FILE_SCOPE, type GoogleSetupPage } from '@shared/google-setup-pages';

export interface GoogleSetupStep {
  readonly title: string;
  /** What to do, in order. */
  readonly todo: readonly string[];
  /** What not to do on this step, when there is something easy to get wrong. */
  readonly dont?: string;
  /** A console page with Open in browser. */
  readonly page?: { readonly name: GoogleSetupPage; readonly label: string };
  /** Text to copy into the console. */
  readonly copy?: { readonly label: string; readonly text: string };
  /** The step where he pastes the id and secret into the app. */
  readonly kind?: 'paste' | 'done';
}

export const GOOGLE_SETUP_STEPS: readonly GoogleSetupStep[] = [
  {
    title: 'Your own Google project',
    todo: [
      'To put reports in your Google Drive, the app needs a Google project of your own. It is like a key that only works for your Google account.',
      'You make it once, on Google’s website. It is free, and takes about 30 minutes.',
      'Use your business Google account: the one whose Drive should hold the sheets. If your business has Google Workspace, use your Workspace account.',
      'Keep this window open beside your browser, and come back to it after each step.',
    ],
    dont: 'Do not use your accountant’s Google account, or anyone else’s.',
  },
  {
    title: 'Make the project',
    todo: [
      'Click Open in browser. Sign in to Google with your business account if it asks.',
      'Project name: type Accounting Books. Leave Location as it is.',
      'Click Create, and wait until Google says the project is ready.',
      'At the top of the page, check that Accounting Books is the project shown.',
    ],
    dont: 'Do not add billing or a payment card. Nothing here costs money. If Google asks for a card, stop and ask for help.',
    page: { name: 'new-project', label: 'New project page' },
  },
  {
    title: 'Turn on Drive and Sheets',
    todo: [
      'Click Open Drive API. On Google’s page, click Enable.',
      'Then click Open Sheets API. Click Enable there too.',
      'If a page says the API is already enabled, that is fine.',
    ],
    dont: 'Do not turn on any other API. The app needs only these two.',
    page: { name: 'drive-api', label: 'Drive API' },
  },
  {
    title: 'Describe the app to Google',
    todo: [
      'Click Open in browser. If Google shows Get started, click it.',
      'App name: Accounting Books. User support email: your email. Click Next.',
      'Audience: choose Internal if you have Google Workspace. Otherwise choose External.',
      'Contact information: your email. Agree to the policy, then click Create.',
      'If you chose External: open Audience, find Test users, click Add users, add your own email, and click Save.',
    ],
    dont: 'Do not click Publish app. It is not needed for your own account.',
    page: { name: 'consent-screen', label: 'Google Auth Platform' },
  },
  {
    title: 'Allow only the app’s own files',
    todo: [
      'Click Open in browser, then Add or remove scopes.',
      'Click Copy below, paste it into the box under Manually add scopes, and click Add to table.',
      'Make sure it is the only one ticked, then click Update, and Save.',
    ],
    dont: 'Do not add “drive” or “spreadsheets” without “.file”. They would let the app see every file in your Drive. The app needs only the files it makes.',
    page: { name: 'data-access', label: 'Data access page' },
    copy: { label: 'The permission', text: DRIVE_FILE_SCOPE },
  },
  {
    title: 'Make the app’s key',
    todo: [
      'Click Open in browser, then Create client.',
      'Application type: Desktop app. Name: Accounting Books. Click Create.',
      'Google shows a Client ID and a Client secret. Leave that window open for the next step.',
    ],
    dont: 'Do not email the Client ID or secret, or put them in a document or a chat. They belong only in this app.',
    page: { name: 'clients', label: 'Clients page' },
  },
  {
    title: 'Paste the key here',
    todo: [
      'Copy the Client ID from Google’s window and paste it below. Then do the same for the Client secret.',
      'Click Save. The app checks them, then keeps them locked in your Mac’s Keychain. It never shows them again, not even to you.',
    ],
    kind: 'paste',
  },
  {
    title: 'Connect Google',
    todo: [
      'Your Google project is set up. Now connect your Google account.',
      'Your browser opens. Choose your business account and click Continue.',
      'If you chose External, Google says it has not verified the app. That is expected, because the app is yours: click Continue.',
      'If you chose External, Google asks you to sign in again every 7 days.',
    ],
    kind: 'done',
  },
];

/** Step 3's second page. */
export const SHEETS_API_PAGE = { name: 'sheets-api', label: 'Sheets API' } as const;
