# 140h: Privacy Policy in Settings

The author asked on 2026-11-29 for a detailed privacy policy, written fresh for this app from the pattern of his Admin Dashboard drafts (that project's spec 154d) and the reference policies he supplied. The client must be able to read, in the app and offline, what the app holds, where, what leaves the Mac and when, and how to ask a question or complain.

**Client sees:** a **Privacy and terms** card in Settings. **Privacy policy** opens the policy on its own page: who it comes from, version and dates, a draft label until the author approves it, "On this page" links, and Back to Settings.

## Depends On

- 133 (Settings as cards), 027 (the Help reader's reading surface)

## Implementation

1. `src/renderer/legal/legal-documents.ts`: the publisher profile (developer, contact, country, product, version, dates, draft or published) and the policy as plain structured text (numbered sections of paragraphs, bullets and links). Part A covers what the developer handles himself. Part B is the factual data notice for this app: what the books hold, where they are stored and how they are protected, bank files, Google (`drive.file`, sharing, the two-minute read-back, the sheet inside the app, disconnect, the Google API Services User Data Policy), Admin Dashboard invoices, exports and backups, every network connection the app makes, suggestions and rules, retention and deletion, other people's information, lost Macs and breaches.
2. `legalIdFromHash` and `legalHref`: `#/settings/privacy` and `#/settings/terms`, the same pattern as a contact's page.
3. `src/renderer/legal/LegalReader.tsx`: the reading page on a solid surface. "On this page" buttons scroll to a section (not `#` anchors, which would change the route). A link to an outside page is shown as its address with **Copy link** (`app.copyText`). The app opens no outside page from here.
4. `src/renderer/settings/LegalCard.tsx`, and `SettingsPage` shows the reader when the address names a document.
5. Review copies `context/legal/privacy-policy.md` and `context/legal/terms-and-conditions.md`, kept in step by file snapshots in `legal-documents.test.ts`. After changing the text, run `npx vitest run -u src/renderer/legal` and read the diff.

## Rules And Edge Cases

- The text says only what the app really does today (`context/rules/client-project.md`, "Legal text"). It says the books file is not encrypted by the app in this version (decision `local-data-storage.md` is still open), and that the log cannot yet be cleared from Settings.
- No client name, business, bank or accountant appears in it. The publisher is the developer, as the author supplied for his earlier drafts.
- It stays **Draft for review** with no effective date until the author approves the wording. A profile marked published without an approval and an effective date fails its test.
- Reading the page never records agreement or consent.

## Scope Limits

- No website, public URL, Google OAuth consent-screen change, acceptance checkbox or stored acceptance. A public privacy URL for Google's consent screen is part of spec 106 or 143 when the app's Google project goes to production.
- Not legal advice. An Australian lawyer's review is recommended before the client relies on it.
- Part B is updated whenever what the app does with data changes (encryption at rest, auto-update in 145, clearing the log).

## Check When Done

- Settings shows the card; Privacy policy opens the page; every "On this page" button reaches its section; Back to Settings returns; Copy link copies the address.
- The page reads well at 1100 and 1700 wide, in light and dark (`npm run test:layout` includes it).
- The review copy matches the app's text.
- The checks in `README.md` ("Every Spec") pass.
