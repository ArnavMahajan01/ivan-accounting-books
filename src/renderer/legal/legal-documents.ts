// The privacy policy and the terms and conditions (specs 140h, 140i), shown in Settings and copied
// to context/legal/ for review. Plain structured text, never HTML. Part B of the policy must say
// only what the app really does: change it in the same change as the behaviour
// (context/rules/client-project.md, "Legal text").

import { routeHref } from '../routes';

export const LEGAL_IDS = ['privacy', 'terms'] as const;
export type LegalId = (typeof LEGAL_IDS)[number];

export interface LegalProfile {
  readonly developerName: string;
  readonly contactEmail: string;
  readonly country: string;
  readonly productName: string;
  readonly version: string;
  /** `YYYY-MM-DD`. */
  readonly updatedOn: string;
  /** `YYYY-MM-DD`, or null while the wording is a draft. */
  readonly effectiveOn: string | null;
  readonly status: 'draft' | 'published';
  /** Set by the author only, once he has approved the wording. */
  readonly wordingApproved: boolean;
}

export interface LegalLink {
  readonly label: string;
  readonly url: `https://${string}`;
}

export interface LegalSection {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bullets?: readonly string[];
  /** Paragraphs after the bullets. */
  readonly after?: readonly string[];
  readonly links?: readonly LegalLink[];
}

export interface LegalPart {
  /** Null for a document in one part. */
  readonly title: string | null;
  readonly sections: readonly LegalSection[];
}

export interface LegalDocument {
  readonly id: LegalId;
  readonly title: string;
  readonly summary: string;
  readonly parts: readonly LegalPart[];
}

/** The publisher, as the author supplied for his earlier drafts. No client business is named. */
export const LEGAL_PROFILE: LegalProfile = {
  developerName: 'Arnav Mahajan',
  contactEmail: 'arnav.01m@gmail.com',
  country: 'Australia',
  productName: 'Accounting Books',
  version: '2026-11-29.1',
  updatedOn: '2026-11-29',
  effectiveOn: null,
  status: 'draft',
  wordingApproved: false,
};

/** Why a profile cannot be shown as it is, or null when it can. */
export function profileProblem(profile: LegalProfile): string | null {
  if (profile.status === 'published' && (!profile.wordingApproved || profile.effectiveOn === null))
    return 'Publishing needs approved wording and an effective date.';
  if (profile.status === 'draft' && profile.effectiveOn !== null)
    return 'A draft has no effective date.';
  return null;
}

const OAIC_COMPLAINTS: LegalLink = {
  label: 'OAIC, privacy complaints',
  url: 'https://www.oaic.gov.au/privacy/privacy-complaints',
};
const OAIC_APPS: LegalLink = {
  label: 'OAIC, Australian Privacy Principles',
  url: 'https://www.oaic.gov.au/privacy/australian-privacy-principles',
};
const OAIC_BREACHES: LegalLink = {
  label: 'OAIC, notifiable data breaches',
  url: 'https://www.oaic.gov.au/privacy/notifiable-data-breaches',
};
const GOOGLE_PRIVACY: LegalLink = {
  label: 'Google Privacy Policy',
  url: 'https://policies.google.com/privacy',
};
const GOOGLE_TERMS: LegalLink = {
  label: 'Google Terms of Service',
  url: 'https://policies.google.com/terms',
};
const GOOGLE_USER_DATA: LegalLink = {
  label: 'Google API Services User Data Policy',
  url: 'https://developers.google.com/terms/api-services-user-data-policy',
};
const GOOGLE_PERMISSIONS: LegalLink = {
  label: 'Google Account, third-party connections',
  url: 'https://myaccount.google.com/connections',
};
const ACCC_GUARANTEES: LegalLink = {
  label: 'ACCC, consumer rights and guarantees',
  url: 'https://www.accc.gov.au/consumers/buying-products-and-services/consumer-rights-and-guarantees',
};
const ATO_RECORDS: LegalLink = {
  label: 'ATO, record keeping for business',
  url: 'https://www.ato.gov.au/businesses-and-organisations/preparing-lodging-and-paying/record-keeping-for-business',
};

function privacyPolicy(p: LegalProfile): LegalDocument {
  const me = p.developerName;
  const email = p.contactEmail;
  const app = p.productName;
  return {
    id: 'privacy',
    title: 'Privacy policy',
    summary: `How ${me}, the developer of ${app}, handles personal information, and exactly what the app does with the information in your books: what it keeps, where, what leaves your Mac and when.`,
    parts: [
      {
        title: 'Part A: The developer',
        sections: [
          {
            id: 'who',
            heading: '1. Who this policy comes from',
            paragraphs: [
              `${app} is made by ${me}, an independent software developer based in ${p.country}. In this policy, “I”, “me” and “the developer” mean ${me}. “You” means the business that uses the app, and anyone it lets use the app for the business. Contact: ${email}.`,
              `This policy has two parts. Part A covers personal information I handle myself: when we talk about the work, when you ask for support, and when I keep business records. Part B is the data notice for ${app}: what the app keeps, where it is kept, and what leaves your Mac and when. Together they are the privacy policy for this app.`,
              'Your business decides what goes into its books. When your books hold information about your customers, suppliers, staff or accountant, your business is responsible for handling it lawfully. Section 21 explains this.',
              'This policy aims to be open about how information is handled, in the way the Australian Privacy Principles in the Privacy Act 1988 (Cth) describe. Whether that Act applies to a particular business depends on its circumstances, and this policy does not claim that it does or that it does not. Where it applies, its rights and duties are kept in full.',
            ],
            links: [OAIC_APPS],
          },
          {
            id: 'short-version',
            heading: '2. The short version',
            paragraphs: ['The rest of this policy gives the detail. In short:'],
            bullets: [
              'Your books stay on your Mac. I run no server, user account or cloud copy of them.',
              'I do not receive your books, bank files, contacts or invoices because you use the app.',
              'The app has no advertising, analytics, telemetry, tracking or automatic crash reports, and no AI feature that sends your information anywhere.',
              'Information leaves your Mac only when you do something that sends it: connecting Google, publishing a report to Google Sheets, sharing a sheet, saving a backup or export to a folder you chose, or sending me a message.',
              'Google access is limited to the files the app itself creates or that you open with it. The app cannot see the rest of your Google Drive, your Gmail, your calendar or your contacts.',
              'Backups are encrypted before they are written. The books file itself is not encrypted by the app in this version, so keep FileVault on.',
              'I do not sell personal information, or share it with advertisers or data brokers.',
              `You can ask me what I hold about you, ask me to correct it, or complain, at ${email}.`,
            ],
          },
          {
            id: 'collect',
            heading: '3. Information I collect myself',
            paragraphs: [
              'I collect personal information about you only when it is reasonably needed to supply the app and related services, and usually directly from you. It can include:',
            ],
            bullets: [
              'your name, business name, email address and phone number, when we arrange or discuss the work;',
              'what you tell me: requirements, feedback, questions and support messages, and anything you choose to attach to them;',
              'records of an agreed service, such as quotes, invoices, payments, and the version of these documents we agreed;',
              'notes I make while helping you, such as which version of the app you use and what went wrong.',
            ],
            after: [
              'I do not collect your bank sign-in details, Google password, tax file number or the contents of your books, and you should not send them to me. If you send me something I did not ask for and do not need, I will delete it, or ask you how you want it handled, where the law allows.',
              'You can deal with me without giving your name where that is practical, such as for a general question about the app. For an agreed service I need to know who I am dealing with.',
            ],
          },
          {
            id: 'use',
            heading: '4. How I use it',
            paragraphs: ['I use the information in section 3 to:'],
            bullets: [
              'talk with you about the app and the agreed work;',
              'supply, install, fix and improve the app you were given;',
              'answer support requests and look into faults;',
              'keep the records the law requires, such as business and tax records;',
              'protect the security of the app and of the information I hold;',
              'deal with a complaint, a dispute or a legal claim.',
            ],
            after: [
              'I do not use it to market to you without your agreement, and I do not use it for an unrelated purpose unless you agree or the law requires or permits it.',
              'I do not use your information, or anything from your books, to train artificial intelligence models.',
            ],
          },
          {
            id: 'disclose',
            heading: '5. Who I share it with, and overseas',
            paragraphs: [
              'I do not sell personal information. I do not share it with advertisers, data brokers, or anyone for their own marketing.',
              'I share it only: with a service provider I need for an agreed service, such as my email provider; with a professional adviser who must keep it confidential, such as an accountant or lawyer; with someone you ask me to share it with; or where the law requires or permits it, such as a court order.',
              'My email address uses Gmail, a Google service. A message you send me is handled by Google and may be stored outside Australia, including in the United States. Google’s privacy policy explains how it handles that information. If you would rather not send something by email, tell me and we can agree another way.',
              'Before I start using a new service provider that would receive your personal information, or use your information in a new way, I will update this policy, and ask for your consent where the law needs it.',
            ],
            links: [GOOGLE_PRIVACY],
          },
          {
            id: 'security-and-keeping',
            heading: '6. Security, and how long I keep it',
            paragraphs: [
              'I take reasonable steps to protect the personal information I hold from misuse, interference and loss, and from unauthorised access, change or disclosure. These include keeping it on devices protected by passwords and disk encryption, using accounts with two-step sign-in, and keeping only what I need. No device or service is completely secure.',
              'I keep information only as long as it is needed for the reason I collected it, for an agreed service, for a legal record-keeping duty (business and tax records are usually kept for five years), or to deal with a dispute. After that I delete it or remove what identifies you, where the law allows and it is practical. Copies in backups and email can take longer to disappear.',
            ],
          },
          {
            id: 'access-and-complaints',
            heading: '7. Seeing and correcting it, and complaints',
            paragraphs: [
              `You can ask me for the personal information I hold about you, and ask me to correct it if it is wrong, out of date, incomplete or misleading. Email ${email}. There is no charge for asking. I may need to confirm who you are first, so that I do not give someone’s information to the wrong person.`,
              'I aim to reply within 30 days. If I cannot give you access or make a correction, I will tell you why, where it is lawful to do so, and how to complain. If I do not make a correction you asked for, you can ask me to keep a note with the information saying that you believe it is wrong.',
              'The information in your books is on your Mac, not with me. You can see, change, export and remove it yourself in the app (sections 19 and 23). I cannot reach into your Mac to do it for you.',
              'To complain about how I have handled personal information, email me the details. I will acknowledge it, look into it, and reply in writing. If you are not satisfied with my reply, you can complain to the Office of the Australian Information Commissioner (OAIC), where the matter is one it deals with.',
            ],
            links: [OAIC_COMPLAINTS],
          },
          {
            id: 'changes',
            heading: '8. Changes to this policy',
            paragraphs: [
              'A changed policy has a new version number and date, and comes with the app or is sent to you. Before a change in how information is handled takes effect, I will explain it, and ask for your consent where the law needs it. A new use that needs your consent never relies only on you opening Settings or carrying on using the app.',
              'The version and dates of this policy are at the top of this page. Keep a copy of the version you agreed.',
            ],
          },
        ],
      },
      {
        title: `Part B: The data notice for ${app}`,
        sections: [
          {
            id: 'notice',
            heading: '9. What this notice covers',
            paragraphs: [
              `This notice describes ${app} as supplied in this version: a private Mac app that keeps one business’s books. It is not a web service. There is no server run by me, no user account, no sign-in to the app itself, no advertising, analytics, telemetry or automatic crash reporting, and no AI feature.`,
              'The app does not send me your books, your bank files, your contacts, your invoices or anything else from the app. I see something from your books only if you choose to show it or send it to me, and Part A covers that.',
              'Features this version does not have, such as live bank feeds, lodging with the ATO, payroll or taking payments, are not described here. If a later version adds a feature that changes what happens to your information, this notice changes first (section 8).',
            ],
          },
          {
            id: 'books',
            heading: '10. What the app keeps in your books',
            paragraphs: [
              'Everything you enter or import is kept in one books file on your Mac. Depending on what you use, it holds:',
            ],
            bullets: [
              'your business: its name, ABN, GST registration, GST basis (cash or accrual), BAS frequency, and the date your books are locked to;',
              'your chart of accounts, and your bank and credit card accounts: their names, the bank, and only the last four digits of each account number;',
              'statement lines from the files you import: dates, descriptions, amounts and references, as your bank wrote them;',
              'journal entries, and a history of every change to them: what changed, from what to what, and when;',
              'bank rules, saved From and To names, suggestions learned from your past lines, reconciliations, and closed or locked periods;',
              'customers and suppliers: their names, and any email address, phone number, ABN and notes you add;',
              'invoices and credit notes read from the Admin Dashboard, and the payments matched to them;',
              'the report layouts you save, the column choices for each account’s CSV files (with the file’s heading row), and the Google Sheets you published: their titles, periods, the values last published and the link to each file;',
              'changes your accountant made in a shared sheet, waiting for you to accept or reject, with the email address of the Google account that made them;',
              'the email address of the Google account you connected.',
            ],
            after: [
              'Beside the books the app keeps small settings files: appearance, window size, Help stars and tags, the backup folder and schedule, the linked invoice folder, and whether the sheet shows inside the app. If you load the sample data, it is a separate sample books file.',
            ],
          },
          {
            id: 'storage',
            heading: '11. Where it is kept, and how it is protected',
            paragraphs: [
              `The books are kept in the app’s data folder on your Mac: Library, Application Support, ${app}, in your home folder. Settings, About, Show in Finder opens it. Nothing is kept on a server.`,
              'In this version the books file is not encrypted by the app itself. It is protected by your Mac: your login password, your Mac’s file permissions, and FileVault, which encrypts the whole disk when it is on. Keep FileVault on and use a strong Mac password. Anyone who can sign in to your Mac as you can open the app and read your books.',
              'Your Google sign-in is kept encrypted with your Mac’s Keychain. Only the part of the app that talks to Google uses it, and the app’s screens never see it.',
              'The app writes a log so that faults can be found. It holds only event types, counts, ids and error codes, never descriptions, amounts, names, account numbers, email addresses, file names or sign-ins. It stays in the data folder, only your Mac user can read it, and it is kept to about 20 MB in four files, the oldest removed first. It cannot yet be cleared from Settings. Nothing from it is sent anywhere.',
              'The app’s window is locked down. It shows only the app’s own pages, it asks for no camera, microphone, location or other Mac permission, and Google’s sign-in page and your published sheets open in your web browser.',
            ],
          },
          {
            id: 'bank-files',
            heading: '12. Bank statement files',
            paragraphs: [
              'You download statement files (OFX or CSV) from your bank’s website yourself, and give them to the app. The app reads a file once, checks it, and keeps its statement lines in your books. It does not keep a copy of the file, and it never changes or deletes the file you chose.',
              'The app never connects to your bank, never asks for your bank sign-in, and uses no bank feed or screen scraping. It keeps only the last four digits of an account number, to match a file to the right account.',
              'For a CSV file, the app remembers which column holds what for that account, so you match the columns only once.',
            ],
          },
          {
            id: 'google-connect',
            heading: '13. Google: connecting your account',
            paragraphs: [
              'Google is optional, and the rest of the app works without it. When you click Connect, Google’s own sign-in page opens in your web browser. You sign in there, not in the app, and the app never sees your Google password. Google sends its permission back to this Mac only (to 127.0.0.1), with a one-time check (PKCE) so that no other app can take it.',
              'The app asks for one Google permission: to see, create and change only the Google Drive files that the app itself creates or that you open with it (called drive.file). It cannot see, change or delete your other Drive files, and it has no access to Gmail, Calendar or your Google contacts. It asks Google for the connected account’s email address, to show which account is connected.',
              'While you stay connected, the app keeps Google’s sign-in encrypted on your Mac (section 11), so you do not need to sign in each time.',
            ],
            links: [GOOGLE_USER_DATA, GOOGLE_PRIVACY],
          },
          {
            id: 'google-publish',
            heading: '14. Google: publishing and sharing',
            paragraphs: [
              `Nothing is published or shared by itself. When you click Publish, after a preview of exactly what will be sent, the app sends that report or list of transactions to a spreadsheet in an “${app}” folder in your Google Drive. A report holds account names and totals. A list of transactions holds dates, descriptions, amounts, accounts, GST codes and notes. Text from your bank is written as plain text, never as a formula.`,
              'When you share a sheet, the app shows the full email address and the access you chose (viewer, commenter or editor), and asks you to confirm. It then asks Google to share that one file with that one person. Google emails that person to tell them, and the email shows your Google account’s name and email address. The app never makes a link that anyone can open, and it never deletes a file in your Drive.',
              'To show who has access, the app asks Google for each sheet’s sharing list: each person’s email address and access.',
            ],
          },
          {
            id: 'google-read-back',
            heading: '15. Google: your accountant’s changes',
            paragraphs: [
              'While the app is open and connected, it checks your published sheets about every two minutes to see whether they have changed. This only reads from Google. If your accountant changed an account, a GST code or a note, the app lists each change, with the email address of the Google account that made it, for you to accept or reject.',
              'Nothing in your books changes until you accept it. An accepted change goes through the same checks and the same history as a change you make yourself.',
              'Your accountant sees only the sheets you share, in Google Sheets. They never see the app or the rest of your books.',
            ],
          },
          {
            id: 'google-panel',
            heading: '16. Google: the sheet inside the app, and disconnecting',
            paragraphs: [
              'If you switch on showing the sheet inside the app, Google’s own page is shown in a separate, locked-down part of the window, with its own Google sign-in and cookies, kept apart from the rest of the app. Google handles what happens on that page under its own policies, as it would in your browser.',
              'Disconnect, in Settings, asks Google to withdraw the app’s permission, deletes the saved sign-in from your Mac, forgets the sign-in and cookies of the sheet inside the app, and marks your published sheets as disconnected. The sheets stay in your Drive, shared as they were, until you stop sharing them or delete them in Google Drive. You can also remove the app’s access in your Google Account at any time.',
              'Google handles the information it receives under its own privacy policy, and may store it outside Australia, including in the United States.',
            ],
            links: [GOOGLE_PERMISSIONS, GOOGLE_PRIVACY],
          },
          {
            id: 'google-limited-use',
            heading: '17. Google API Services User Data Policy',
            paragraphs: [
              `${app}’s use and transfer of information received from Google APIs to any other app will adhere to the Google API Services User Data Policy, including the Limited Use requirements.`,
              'Information from Google is used only for the features you use: publishing, sharing, showing who has access, and reading back your accountant’s changes. It is not transferred to anyone else, not sold, not used for advertising, credit checks or lending, and not used to train AI models. No person reads it, me included, unless you agree for a specific support request, it is needed for security, or the law requires it.',
              'This describes how the app is built. It is not a claim that Google has reviewed or approved the app.',
            ],
            links: [GOOGLE_USER_DATA],
          },
          {
            id: 'invoices',
            heading: '18. Invoices from the Admin Dashboard',
            paragraphs: [
              'If you use the Admin Dashboard for invoices, the app reads the invoice files it writes: a file you choose, or a folder you link in Settings, which the app checks for new files while the Invoices page is open. It keeps each invoice’s number, dates, customer, lines, GST and totals in your books, with the name of its PDF. It never changes or deletes those files. Opening an invoice’s PDF opens it from that folder in your Mac’s PDF viewer.',
            ],
          },
          {
            id: 'exports-and-backups',
            heading: '19. Exports and backups you save',
            paragraphs: [
              'Report exports (CSV and PDF) and Export all data (spreadsheet files of everything) are saved where you choose, as ordinary files. They are not encrypted, and anyone who can open them can read them. A cell that starts with =, +, - or @ is saved so that a spreadsheet does not treat it as a formula.',
              'Backups are encrypted with AES-256-GCM before they are written, with a key kept in your Mac’s Keychain. The recovery key, shown when you turn backups on, opens them on another Mac. Keep it safe and away from the backups: without it, a backup cannot be opened on another Mac, and I cannot recover it for you.',
              'The app keeps the newest backup of each day for a week, then the newest of each week for about a month, and removes older backups it made. It never reads or removes other files in that folder. While a backup is made, a plain copy of the books exists for a moment in the app’s data folder, and is then removed.',
              'If the folder you choose is synced by iCloud Drive, Google Drive or another service, that service copies the files under its own terms. Backups stay encrypted when synced. Exports do not.',
            ],
          },
          {
            id: 'connections',
            heading: '20. Every connection the app makes',
            paragraphs: [
              'The app connects to the internet only for Google, and only after you connect it:',
            ],
            bullets: [
              'Google’s sign-in page, in your web browser, when you click Connect;',
              'Google’s sign-in service (oauth2.googleapis.com), to get, renew and withdraw the app’s permission;',
              'Google Drive and Google Sheets (www.googleapis.com and sheets.googleapis.com), when you publish, share, change access or check a sheet, and for the two-minute check while the app is open;',
              'Google’s own pages, in the sheet inside the app, only if you switch it on.',
            ],
            after: [
              'During sign-in the app also listens once on your own Mac (127.0.0.1) for Google’s reply. It makes no other connection: no update checks, no usage reports, and no fonts or pictures from the internet. Help, its pictures and these documents are inside the app and work offline.',
              'If a later version checks for updates by itself, this notice will say so first.',
            ],
          },
          {
            id: 'other-people',
            heading: '21. Information about other people',
            paragraphs: [
              'Your books will hold information about other people: customers and suppliers, people named in bank descriptions, and your accountant’s email address. You decide what goes in and who sees it. Your business is responsible for handling that information lawfully, which can include telling people how you handle it, and keeping it accurate and secure. Ask your adviser whether the Privacy Act 1988 applies to your business.',
              'Share a sheet only with people who need it, and check the email address before you confirm. Once shared, they can copy or download what they can see.',
            ],
          },
          {
            id: 'automation',
            heading: '22. Suggestions and automatic steps',
            paragraphs: [
              'The app suggests an account and GST code for a bank line from your earlier lines and from rules you make, and can match a payment to an invoice. A rule you set to post by itself does so only within the limits you set, and you can see what it posted and change it. These are bookkeeping helpers. The app makes no decision about any person, and nothing is sent anywhere to make a suggestion.',
            ],
          },
          {
            id: 'keeping-and-removing',
            heading: '23. Keeping and removing information',
            paragraphs: [
              'Your books keep everything until you change or remove it. A posted entry is changed through the app, which keeps the history of what it was. It is never silently erased. The ATO generally expects business records to be kept for five years, so think before you remove anything, and keep backups.',
              `Removing the app from Applications does not remove your books. To remove everything: export or back up what you need; disconnect Google, and delete published sheets in Google Drive if you no longer want them; quit the app; then delete the “${app}” folder in Library, Application Support, and any backups and exports you saved.`,
              'Sample data is a separate file. Clear sample data removes it without touching your own books.',
            ],
            links: [ATO_RECORDS],
          },
          {
            id: 'lost-mac-and-breaches',
            heading: '24. A lost Mac, a breach, or a problem',
            paragraphs: [
              'If your Mac is lost or stolen, or you think someone else has used it: change your Mac and Google passwords, remove the app’s access in your Google Account, stop sharing sheets you no longer want shared, and restore your books from a backup onto another Mac with your recovery key. Tell your accountant if their access may be affected. Ask me if you need help.',
              'If I become aware of a data breach involving personal information I hold, I will contain it, assess it, and tell the people affected and the OAIC where the Notifiable Data Breaches scheme requires it. Information kept only on your Mac or in your Google account is in your control, and your business may have its own duties to report a breach of it.',
            ],
            links: [OAIC_BREACHES],
          },
          {
            id: 'support',
            heading: '25. Support, my access, and children',
            paragraphs: [
              'The app gives me no remote access to your Mac, your books or your Google account. For support, describe the problem, or show me with the sample data. Do not send me your books file, bank files, backups, recovery key or passwords.',
              'If seeing your real books is truly needed to fix a problem, we will first agree in writing what I will see, how, and for how long. I will keep what I see confidential, use it only for that problem, and keep no copy.',
              `${app} is a business tool. It is not meant for children, and I do not knowingly collect information about children.`,
            ],
          },
        ],
      },
    ],
  };
}

function termsAndConditions(p: LegalProfile): LegalDocument {
  const me = p.developerName;
  const email = p.contactEmail;
  const app = p.productName;
  return {
    id: 'terms',
    title: 'Terms and conditions',
    summary: `The terms for using ${app}, the Mac bookkeeping app made by ${me}. A written agreement for your project comes before these general terms, and the law comes before both.`,
    parts: [
      {
        title: null,
        sections: [
          {
            id: 'about',
            heading: '1. About these terms',
            paragraphs: [
              `These terms are between ${me}, an independent software developer based in ${p.country} (“I”, “me”, “the developer”), and the business that uses ${app}, with the people it lets use the app for the business (“you”). Contact: ${email}.`,
              `They cover the ${app} app for the Mac, its Help and guides, these documents, and any updates I supply (together, “the app”). The Privacy policy, in the same place in Settings, explains what happens to information, and forms part of these terms.`,
              'A written agreement between us, such as a quote you accepted, a statement of work or a licence, can set the price, what is delivered, support, ownership and other details. Where it conflicts with these general terms, the written agreement wins, unless the law says otherwise. Rights the law gives you always apply.',
              'We record agreement to a version of these terms through the written process we agree, such as signing it or replying by email. Opening this page, using Settings or connecting Google does not by itself mean you have agreed. If you act for a business, you confirm you are allowed to.',
            ],
          },
          {
            id: 'words',
            heading: '2. Words used in these terms',
            paragraphs: ['In these terms:'],
            bullets: [
              '“Books” means everything the app keeps for your business: accounts, entries, statement lines, contacts, invoices, reports and settings.',
              '“Your content” means your books, and any file, text or information you put into the app or produce with it.',
              '“Written agreement” means an agreement about the app made in writing between us, including by email.',
              '“The consumer law” means the Australian Consumer Law, and any other law that gives rights that cannot be excluded.',
            ],
          },
          {
            id: 'licence',
            heading: '3. Your licence to use the app',
            paragraphs: [
              'Subject to these terms and the written agreement, I give you a non-exclusive, non-transferable licence to install and use the app on Macs you control, for your own business’s bookkeeping. You may make as many copies of your books, backups and exports as you need.',
              'Unless the written agreement allows it, you may not sell, rent, sublicense or give the app to another business, run it as a service for others, or remove ownership notices from it. These limits do not stop you doing anything the law allows, such as making a copy needed to use the app.',
            ],
          },
          {
            id: 'ownership',
            heading: '4. Who owns what',
            paragraphs: [
              'Your books and your content are yours. Using the app gives me no right to them, and I will not publish, sell, use for advertising, or use to train AI models anything from your books.',
              'The app, its design, code, text and pictures belong to me or to those who license them to me, except where the written agreement says otherwise. If the written agreement gives you ownership of, or rights in, the code or designs, it wins over this section.',
              'The app includes open-source software, each part under its own licence. Nothing in these terms limits the rights those licences give you.',
              'If you send me ideas or feedback, I may use them to improve the app without paying for them. This gives me no right to your books or your private information.',
            ],
          },
          {
            id: 'what-it-is',
            heading: '5. What the app is, and what it is not',
            paragraphs: [
              `${app} is a tool to help you keep your own books: import bank statement files, sort lines into accounts with GST codes, reconcile, see reports and a BAS worksheet, and share reports with your accountant through Google Sheets. It is not:`,
            ],
            bullets: [
              'accounting, tax, legal or financial advice, and I am not your accountant, registered tax agent or BAS agent;',
              'a way to lodge anything with the Australian Taxation Office: the BAS worksheet shows figures for you or your registered agent to check and lodge;',
              'a connection to your bank: it does not move money, take payments or run payroll.',
            ],
            after: [
              'GST, BAS and report figures are worked out from what is in your books, under the settings you chose, such as cash or accrual. They are right only if your books and settings are right. Ask your accountant or registered tax agent before you rely on a figure for a tax decision or a lodgement, and whenever you are unsure how to record something.',
            ],
          },
          {
            id: 'your-records',
            heading: '6. Your books are your responsibility',
            paragraphs: [
              'You decide what to record, and you are responsible for your business’s records and tax duties, including keeping records for as long as the law requires (usually five years for tax records). In particular:',
            ],
            bullets: [
              'check imported lines, suggestions and rules before you post them, and check what a rule posted by itself;',
              'reconcile your bank accounts against your bank statements regularly;',
              'check reports and the BAS worksheet before you use them, and lock a period only when it is final;',
              'keep your business settings, such as your ABN, GST registration and GST basis, up to date;',
              'keep your backups working and your recovery key safe (section 10).',
            ],
            after: [
              'The app has checks that help, such as keeping debits equal to credits, refusing the same statement line twice, and protecting locked periods. They do not replace your own review.',
            ],
            links: [ATO_RECORDS],
          },
          {
            id: 'bank-files',
            heading: '7. Bank statement files',
            paragraphs: [
              'You get statement files from your bank yourself, under your bank’s own terms. Check that a file is for the right account and period before you import it. Banks can change their file formats without notice. The app names any line it could not read, but always compare what was imported with your statement.',
            ],
          },
          {
            id: 'google',
            heading: '8. Google, and sharing with your accountant',
            paragraphs: [
              'Publishing and sharing use your own Google account, under Google’s terms and policies, which are between you and Google. Google can change, limit or stop its services, or ask you to sign in again. When that happens the app tells you, but I do not control Google and cannot promise it will always work.',
              'You choose who to share a sheet with and what they may do. Check each email address before you confirm. Someone you share with can copy, download or forward what they can see, and stopping sharing does not take back copies already made.',
              'A change your accountant makes in a sheet is only a suggestion until you accept it in the app. A sheet is a copy of your books as they were when you published it. Your books in the app are the record.',
            ],
            links: [GOOGLE_TERMS],
          },
          {
            id: 'invoices',
            heading: '9. Invoices from the Admin Dashboard',
            paragraphs: [
              'The app can read invoice files written by the Admin Dashboard. Those files are your content. Check that the invoices, customers and GST shown are right. The app keeps the GST worked out in the Admin Dashboard and does not change the files.',
            ],
          },
          {
            id: 'backups',
            heading: '10. Backups, the recovery key and your data',
            paragraphs: [
              'Your books are kept only on your Mac. If your Mac fails or is lost and you have no working backup, your books can be lost, and I cannot recover them. So:',
            ],
            bullets: [
              'turn on backups in Settings, to a folder that is not only on the same Mac, such as an external drive or a synced cloud folder;',
              'write down the recovery key, and keep it safe and apart from the backups. Without it, a backup cannot be opened on another Mac. I do not have a copy and cannot reset it;',
              'try a restore from time to time, and keep an export of your data with your records.',
            ],
            after: [
              'Nothing in this section removes a duty I have under the consumer law or the written agreement.',
            ],
          },
          {
            id: 'security',
            heading: '11. Keeping your Mac secure',
            paragraphs: [
              'Use a strong Mac login password, keep FileVault on, keep macOS up to date, lock your Mac when you leave it, and do not let others use your Mac account. The app is only as protected as your Mac. Tell me promptly if you think the app has a security problem, without putting private information in the report.',
            ],
          },
          {
            id: 'acceptable-use',
            heading: '12. Using the app properly',
            paragraphs: [
              'Use the app only for lawful bookkeeping for your business. You must not:',
            ],
            bullets: [
              'use it to keep false records, hide income, evade tax, launder money or commit any other fraud;',
              'import or share information you have no right to use, or share someone’s information in a way the law does not allow;',
              'try to get around its security, the checks on your books, or the limits Google sets;',
              'change the app, or combine it with other software, in a way that harms its security or the accuracy of your books, except as the law allows;',
              'use someone else’s Google account, or let someone use the app to see books they are not allowed to see.',
            ],
          },
          {
            id: 'fees-support-updates',
            heading: '13. Fees, support and updates',
            paragraphs: [
              'Any price, payment terms, support period and maintenance are set in the written agreement or in a quote you accepted. These terms create no subscription, automatic renewal, recurring charge or non-refundable fee.',
              'The app includes the features in the version I supplied. Features in plans, demos or ideas are not promised until they are supplied or agreed in writing.',
              'In this version, updates are supplied by me and you install them; the app does not update itself. Before an update that changes what the app does with your information, or needs a new permission, I will explain what changes. Make a backup before you install an update.',
            ],
          },
          {
            id: 'changes',
            heading: '14. Changes to the app and to these terms',
            paragraphs: [
              'I may improve or change the app in an update. I will not use an update to take away a feature you paid for without your agreement or a lawful reason, and an update never removes your books.',
              'If I change these terms, the new version has a new version number and date, and is supplied with the app or sent to you. A change that materially affects you applies only once you agree to it, or as the written agreement or the law allows. It does not change work already done or rights already gained. Reading a new version is not the same as agreeing to it.',
            ],
          },
          {
            id: 'consumer-law',
            heading: '15. Your rights under the Australian Consumer Law',
            paragraphs: [
              'Nothing in these terms excludes, restricts or changes any guarantee, right or remedy that the law says cannot be excluded, including under the Australian Consumer Law. Where those guarantees apply, the app and any services must meet them. For example, services must be supplied with due care and skill and be fit for the purpose you made known, and you are entitled to the remedies the law gives if they are not.',
              'There is no blanket no-refunds rule. If something is wrong with the app or a service, contact me so that we can work out the right remedy.',
            ],
            links: [ACCC_GUARANTEES],
          },
          {
            id: 'responsibility',
            heading: '16. Faults and responsibility',
            paragraphs: [
              'Software can have faults, and can be affected by your Mac, its settings, other software, your network or Google. Report a fault with enough detail to show it again, using the sample data where you can, and I will look into it as the written agreement and the law require.',
              'Each of us is responsible, as the law provides, for loss caused by our own breach of these terms, negligence or other wrongdoing. Neither of us is responsible for the part of a loss that the other caused, or that something outside our reasonable control caused, such as a Google outage, a bank changing its file format, a power failure, or a lost Mac with no backup.',
              'These terms set no fixed dollar cap, broad indemnity or waiver of claims for lost data. Any other sharing of risk must be agreed in the written agreement, and be fair and lawful. Nothing limits liability for fraud, wilful misconduct, or anything else the law does not allow to be limited.',
            ],
          },
          {
            id: 'confidentiality',
            heading: '17. Confidentiality and support access',
            paragraphs: [
              'I treat anything I learn about your business while helping you as confidential. I use it only to help you, and do not disclose it unless you agree or the law requires it. This continues after these terms end.',
              'The app gives me no access to your Mac, your books or your Google account. Any access for support is agreed with you first, as section 25 of the Privacy policy explains.',
            ],
          },
          {
            id: 'ending',
            heading: '18. Ending use',
            paragraphs: [
              'You can stop using the app at any time. Your books stay yours: export them (Settings, Export all data), keep your backups and recovery key, and keep your records for as long as the law requires. Removing the app does not delete your books. Section 23 of the Privacy policy explains how to remove everything.',
              'Ending a paid arrangement or support follows the written agreement and the law. If you seriously breach these terms, for example by using the app for fraud, I may end your licence by written notice, by lawful means only. The app has no remote switch: I will never disable it remotely or delete your books.',
              'Terms that are meant to last, such as ownership, confidentiality, responsibility and amounts already owed, continue after use ends.',
            ],
          },
          {
            id: 'disputes',
            heading: '19. Questions, complaints and disputes',
            paragraphs: [
              `If you have a question, a complaint or a dispute, email me at ${email} first, with the details. We will both try in good faith to settle it directly and promptly. This does not stop either of us seeking urgent relief from a court, or you going to a regulator, tribunal or ombudsman.`,
              'These terms are governed by the law in force in Australia, unless the written agreement lawfully chooses the law of a particular state or territory. These terms choose no exclusive court, and have no compulsory arbitration and no class-action waiver. Your right to use an appropriate court, tribunal or regulator is kept.',
            ],
          },
          {
            id: 'general',
            heading: '20. General',
            paragraphs: ['Also:'],
            bullets: [
              'these terms, the Privacy policy and the written agreement are the whole agreement about the app, and replace earlier discussions about the same things;',
              'where they differ, the law comes first, then the written agreement, then these terms, and the Privacy policy for anything about information;',
              'if part of these terms cannot be enforced, it is read down or left out, and the rest still applies;',
              'not enforcing a right straight away does not give it up;',
              'neither of us may transfer these terms to someone else without the other’s written agreement, which will not be unreasonably refused;',
              'notices may be sent by email, to the address each of us last gave the other;',
              'nothing in these terms makes us partners, employees or agents of each other.',
            ],
          },
          {
            id: 'contact',
            heading: '21. Contact',
            paragraphs: [
              `${me}, independent software developer, ${p.country}. Email: ${email}. Please include the app’s version, shown in Settings, About.`,
            ],
          },
        ],
      },
    ],
  };
}

export const LEGAL_DOCUMENTS: Record<LegalId, LegalDocument> = {
  privacy: privacyPolicy(LEGAL_PROFILE),
  terms: termsAndConditions(LEGAL_PROFILE),
};

export function isLegalId(text: string): text is LegalId {
  return (LEGAL_IDS as readonly string[]).includes(text);
}

/** `#/settings/privacy` or `#/settings/terms`. */
export function legalHref(id: LegalId): string {
  return `${routeHref('settings')}/${id}`;
}

/** The document an address such as `#/settings/privacy` names, or null for Settings itself. */
export function legalIdFromHash(hash: string): LegalId | null {
  const [route, id] = hash.replace(/^#\/?/, '').split('?')[0]?.split('/') ?? [];
  return route === 'settings' && id !== undefined && isLegalId(id) ? id : null;
}

function sectionMarkdown(section: LegalSection): string {
  const blocks = [`### ${section.heading}`, ...section.paragraphs];
  if (section.bullets) blocks.push(section.bullets.map((b) => `- ${b}`).join('\n'));
  if (section.after) blocks.push(...section.after);
  if (section.links) blocks.push(section.links.map((l) => `[${l.label}](${l.url})`).join(', '));
  return blocks.join('\n\n');
}

/** The review copy in context/legal/, the same words as the app shows. */
export function legalMarkdown(document: LegalDocument, profile: LegalProfile): string {
  const head = [
    `# ${document.title}`,
    `<!-- Made from src/renderer/legal/legal-documents.ts. Change the text there, then run: npx vitest run -u src/renderer/legal -->`,
    `${profile.productName}, ${profile.developerName}, independent developer, ${profile.country}`,
    [
      `Status: ${profile.status === 'draft' ? 'Draft for review' : 'Published'}`,
      `Version: ${profile.version}`,
      `Last updated: ${profile.updatedOn}`,
      `Effective: ${profile.effectiveOn ?? 'not yet, draft for review'}`,
      `Contact: ${profile.contactEmail}`,
    ].join('  \n'),
    document.summary,
  ];
  const parts = document.parts.map((part) =>
    [
      ...(part.title === null ? [] : [`## ${part.title}`]),
      ...part.sections.map(sectionMarkdown),
    ].join('\n\n'),
  );
  return `${[...head, ...parts].join('\n\n')}\n`;
}
