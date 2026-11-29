// The Google Cloud console pages the setup steps open for him (spec 140k). A fixed list: the
// screens ask for a page by name, and only the main process turns a name into an address, so no
// screen can make the app open anything else. Addresses read on 2026-11-29; Google moves its
// console pages often, and each one still lands in the console if a path changes.

export const GOOGLE_SETUP_PAGES = {
  'new-project': 'https://console.cloud.google.com/projectcreate',
  'drive-api': 'https://console.cloud.google.com/apis/library/drive.googleapis.com',
  'sheets-api': 'https://console.cloud.google.com/apis/library/sheets.googleapis.com',
  'consent-screen': 'https://console.cloud.google.com/auth/overview',
  'data-access': 'https://console.cloud.google.com/auth/scopes',
  clients: 'https://console.cloud.google.com/auth/clients',
} as const;

export type GoogleSetupPage = keyof typeof GOOGLE_SETUP_PAGES;

export const GOOGLE_SETUP_PAGE_NAMES = Object.keys(GOOGLE_SETUP_PAGES) as [
  GoogleSetupPage,
  ...GoogleSetupPage[],
];

/** The one permission the app asks for, which he adds on the Data access page. */
export const DRIVE_FILE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
