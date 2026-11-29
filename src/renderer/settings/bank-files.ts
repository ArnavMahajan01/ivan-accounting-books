// Where to get a statement file the app reads, bank by bank (spec 140t). Only what each bank's own
// help pages say, read on the date given; where a bank's page did not say, the step says so.
// The sources are in context/research-notes.md ("Other Banks' Statement Files").

import type { LegalLink } from '../legal/legal-documents';
import { routeHref } from '../routes';

export type FileFormat = 'OFX' | 'CSV';

export interface BankFiles {
  readonly id: string;
  readonly name: string;
  /** The format to choose in this bank's online banking. */
  readonly best: FileFormat;
  /** What the bank offers, as its pages say. */
  readonly offers: string;
  readonly steps: readonly string[];
  readonly doLines: readonly string[];
  readonly watchLines: readonly string[];
  /** The bank's own help page, shown as an address to copy. */
  readonly source: LegalLink;
  /** `YYYY-MM-DD`, the day the source was read. */
  readonly checkedOn: string;
}

/** True for every bank. Shown above the banks. */
export const EVERY_BANK = {
  doLines: [
    'Use your bank’s website on a computer. Most banking apps on a phone cannot export a file.',
    'Export one account at a time.',
    'Choose OFX when your bank offers it. Otherwise choose CSV.',
    'Dates that overlap an earlier file are fine. Nothing comes in twice.',
  ],
  watchLines: [
    'Do not open the file in Excel or Numbers and save it before importing. Saving can change the dates and amounts.',
    'The app does not read PDF, QIF or Excel files. Do not choose them.',
    'The first CSV from an account asks which column is which. The app remembers it for that account.',
  ],
} as const;

export const BANK_FILES: readonly BankFiles[] = [
  {
    id: 'westpac',
    name: 'Westpac',
    best: 'OFX',
    offers: 'CSV, OFX, QBO and QIF',
    steps: [
      'On your computer, sign in to Westpac Online Banking.',
      'Go to Overview, and select Exports and reports.',
      'In the Transactions section, select Export.',
      'Choose the dates, and select one account.',
      'Choose OFX as the file format, then select Export.',
    ],
    doLines: ['Select one account only. Westpac offers OFX only for one account at a time.'],
    watchLines: ['With several accounts selected, only CSV is offered.'],
    source: {
      label: 'Westpac: Export transaction lists, payees and accounts online',
      url: 'https://www.westpac.com.au/business-banking/online-banking/support-faqs/export-files/',
    },
    checkedOn: '2026-11-24',
  },
  {
    id: 'commbank',
    name: 'CommBank',
    best: 'CSV',
    offers: 'CSV only, since the new NetBank',
    steps: [
      'On your computer, sign in to NetBank. The CommBank app cannot export a file.',
      'Open the account, and select Export.',
      'To choose the dates, use Advanced search above the transactions, then select Export again.',
      'Choose CSV, then select Export transactions.',
    ],
    doLines: ['Choose CSV. It is the only file NetBank exports now.'],
    watchLines: [
      'CommBank removed OFX and QIF from the new NetBank in 2026. Guides that say to choose OFX are out of date.',
      'If a long period does not all come through, export it a few months at a time.',
    ],
    source: {
      label: 'CommBank: Features you can access another way',
      url: 'https://www.commbank.com.au/digital-banking/new-netbank/feature-changes.html',
    },
    checkedOn: '2026-11-29',
  },
  {
    id: 'nab',
    name: 'NAB',
    best: 'CSV',
    offers: 'CSV, QIF and PDF. NAB’s pages do not mention OFX',
    steps: [
      'On your computer, sign in to NAB Internet Banking.',
      'Open the account’s transaction history, and choose the dates. It goes back up to two years.',
      'Select Export, and choose CSV.',
      'In NAB Connect, for business: open Account transaction reports, select Export, and choose CSV.',
    ],
    doLines: ['Choose CSV.'],
    watchLines: [
      'Do not choose QIF or PDF.',
      'NAB says a CSV from NAB Connect leaves out some details of fast payments and international transfers. The amounts are still there.',
    ],
    source: {
      label: 'NAB: Access your transaction history',
      url: 'https://nab.com.au/ib-content/help/account-information/transaction-history/export-transaction-history-information',
    },
    checkedOn: '2026-11-29',
  },
  {
    id: 'anz',
    name: 'ANZ',
    best: 'CSV',
    offers: 'CSV and Excel. ANZ Australia’s pages do not list OFX',
    steps: [
      'On your computer, sign in to ANZ Internet Banking.',
      'Open the account’s transactions, and choose the dates. ANZ exports the last two years, for open accounts.',
      'Select Export, and choose CSV.',
    ],
    doLines: ['Choose CSV. If OFX is offered, OFX is better.'],
    watchLines: [
      'Do not choose Excel (.xls). The app does not read it.',
      'A payment the shop has not finished processing may not be in the file yet. Export again a few days later.',
    ],
    source: {
      label: 'ANZ: Order a statement copy, and export transactions',
      url: 'https://www.anz.com.au/support/help/how-to/order-statement-copy',
    },
    checkedOn: '2026-11-29',
  },
  {
    id: 'suncorp',
    name: 'Suncorp',
    best: 'OFX',
    offers: 'CSV, OFX, QIF and ASCII',
    steps: [
      'On your computer, sign in to Internet Banking.',
      'Select Transaction History in the menu on the left, and choose the account.',
      'Enter the period, and select Search.',
      'Select Download Transactions, and choose OFX.',
    ],
    doLines: ['Choose OFX.'],
    watchLines: [
      'Do not choose QIF or ASCII.',
      'Suncorp exports only lines not yet on a printed statement. Older months are in your PDF statements.',
    ],
    source: {
      label: 'Suncorp: Download statement or transaction information for accounting software',
      url: 'https://www.suncorp.com.au/banking/faqs/business-banking/internet-banking/transaction-information-for-accounting-software.html',
    },
    checkedOn: '2026-11-29',
  },
  {
    id: 'macquarie',
    name: 'Macquarie',
    best: 'CSV',
    offers: 'CSV and QIF',
    steps: [
      'On your computer, sign in to Macquarie Business Online.',
      'Search the transactions, choosing the account and the dates.',
      'Export the results as CSV.',
    ],
    doLines: ['Choose CSV, and one account per file.'],
    watchLines: [
      'Do not choose QIF.',
      'A CSV can cover several accounts. Export each account on its own, so each file goes to the right account.',
    ],
    source: {
      label: 'Macquarie: Export transactions as CSV or QIF files',
      url: 'https://macquarie.com.au/help/business/manage-your-accounts/statements-and-transactions/export-transactions-as-csv-or-qif-files.html',
    },
    checkedOn: '2026-11-29',
  },
  {
    id: 'bendigo',
    name: 'Bendigo Bank',
    best: 'CSV',
    offers: 'Extended CSV, Microsoft Money (OFC) and QIF',
    steps: [
      'On your computer, sign in to e-banking.',
      'Open the account, and choose the dates.',
      'Download the transactions, and choose Extended CSV.',
    ],
    doLines: ['Choose Extended CSV.'],
    watchLines: ['Do not choose Microsoft Money (OFC) or either QIF. The app does not read them.'],
    source: {
      label: 'Bendigo Bank: e-banking accounts',
      url: 'https://www.bendigobank.com.au/support/e-banking/accounts/',
    },
    checkedOn: '2026-11-29',
  },
  {
    id: 'boq',
    name: 'BOQ',
    best: 'CSV',
    offers: 'CSV, DAT and QIF',
    steps: [
      'On your computer, sign in to BOQ Internet Banking.',
      'Search the account’s transaction history, choosing the dates.',
      'Show every line on screen: select Next Page until it is greyed out, or make the list longer. Only lines on screen are exported.',
      'Export the transactions, and choose CSV.',
    ],
    doLines: ['Choose CSV.'],
    watchLines: ['Do not choose DAT or QIF.'],
    source: {
      label: 'BOQ: Accounting package integration',
      url: 'https://www.boq.com.au/help-and-support/online-banking/ob-faqs-and-support/faq-accounting-package',
    },
    checkedOn: '2026-11-29',
  },
];

/** For a bank not listed. */
export const OTHER_BANK = {
  name: 'Another bank',
  steps: [
    'On your computer, sign in to your bank’s website.',
    'Open the account’s transactions, and look for Export or Download.',
    'Choose the dates. Choose OFX (or QFX or QBO) if it is offered; otherwise choose CSV.',
    'If neither is offered, ask your bank for a CSV or OFX file of the account’s transactions.',
  ],
} as const;

export const BANK_FILES_ID = 'bank-files';

export function bankFilesHref(): string {
  return `${routeHref('settings')}/${BANK_FILES_ID}`;
}

/** True for `#/settings/bank-files`. */
export function isBankFilesHash(hash: string): boolean {
  const [route, id] = hash.replace(/^#\/?/, '').split('?')[0]?.split('/') ?? [];
  return route === 'settings' && id === BANK_FILES_ID;
}
