// The first-launch walkthrough's stops (spec 140n): where everything is, what to do and what not
// to do. Each opens its page first. Eleven stops, which is more than the "3 to 5" a sales product
// tour aims for (product-tour-onboarding-ui skill, guide 05); the author asked for the whole app,
// and each stop is one short box with Skip on every one.

import type { PageId } from '@shared/pages';
import type { WalkthroughStop } from './WalkthroughBox';

export interface PageStop extends WalkthroughStop {
  readonly page: PageId;
}

export const WALKTHROUGH_STOPS: readonly PageStop[] = [
  {
    page: 'home',
    title: 'Welcome',
    text: [
      'This app keeps your books on this Mac: your bank lines, GST, BAS and reports.',
      'Everything stays here unless you publish a report, share it, or back it up.',
      'This short tour shows where things are. Use Next, or the arrow keys.',
    ],
  },
  {
    page: 'home',
    anchor: 'sidebar',
    title: 'Every page is here',
    text: ['Click a page to open it. Command-1 to 9 open the first nine pages from the keyboard.'],
  },
  {
    page: 'home',
    anchor: 'home-numbers',
    title: 'Home',
    text: [
      'Your bank balance, the bank lines waiting for you, the GST for this BAS period and your profit for the year.',
      'Under To do, Home lists what needs doing today.',
    ],
  },
  {
    page: 'bank',
    anchor: 'bank-import',
    title: 'Bring in your bank statement',
    text: [
      'Download a statement file from your bank’s website (OFX or CSV), then click Import file, or drag the file onto the window.',
      'Importing the same file twice adds nothing twice.',
    ],
    dontLine: 'Do not open and change the file before importing it.',
  },
  {
    page: 'to-review',
    anchor: 'to-review-page',
    title: 'To review',
    text: [
      'Every new bank line waits here. Give each one an account, then post it.',
      'A wrong click is easy to fix: Undo is there for the last line you posted.',
    ],
    doLine: 'Check the GST code on each line before you post it.',
  },
  {
    page: 'transactions',
    anchor: 'transactions-page',
    title: 'Transactions',
    text: [
      'Everything in your books, with its history. Click a line to see it, or change its account.',
      'Nothing is lost: every change is kept in the line’s history.',
    ],
  },
  {
    page: 'rules',
    anchor: 'rules-page',
    title: 'Rules',
    text: [
      'For the lines you get every month, a rule picks the account for you, so they need no work.',
    ],
  },
  {
    page: 'reports',
    anchor: 'reports-page',
    title: 'Reports and the BAS',
    text: ['Profit and loss, balance sheet, trial balance and the BAS worksheet.'],
    doLine: 'Close and lock a quarter once its BAS is lodged.',
    dontLine: 'Do not lock a quarter before the BAS is lodged: a locked quarter cannot change.',
  },
  {
    page: 'shared-sheets',
    anchor: 'shared-sheets-page',
    title: 'Your accountant',
    text: [
      'Shared sheets shows what your accountant can see in Google Sheets.',
      'Their edits wait in Accountant changes. Nothing they type changes your books until you accept it.',
    ],
  },
  {
    page: 'settings',
    anchor: 'settings-backups',
    title: 'Back up your books',
    text: ['Your books are one file on this Mac. Back them up to a drive or your Google Drive.'],
    doLine:
      'Turn on backups, and keep the recovery key somewhere safe. Without it, a backup cannot be opened.',
  },
  {
    page: 'help',
    anchor: 'help-nav',
    title: 'Help is always here',
    text: [
      'Every guide is in Help, and the Help button on each page opens the guide for that page.',
      'You can play this tour again from Settings or Help.',
    ],
  },
];

/** Said once, on the welcome, while the books are the invented sample ones. */
export const SAMPLE_NOTE = 'The numbers you see now are made up: they are the sample books.';
