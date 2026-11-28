# 140h: Privacy Policy in Settings

Spec: [140h](../feature-specs/11-demo-9-settings-help-backup/140h-privacy-policy.md)
Status: Built, wording is a draft for the author's approval
Date: 2026-11-29
Branch: feature/11-demo-9-settings-help-backup

## What was done

- `src/renderer/legal/legal-documents.ts`: the publisher profile (draft, version 2026-11-29.1, no effective date) and the policy in 25 sections. Part A is the developer's own handling. Part B is the data notice for this app, checked against the code: the books file and what it holds, no encryption of the books file in this version, the Keychain-encrypted Google sign-in, the ids-only log (5 MB, 3 older files, not clearable yet), bank files read once, Google `drive.file`, publishing, sharing (Google's notification email), the two-minute read-back with the editor's email, the sheet panel's separate session, Disconnect, the Google User Data Policy statement, Admin Dashboard invoices, exports and AES-256-GCM backups with their retention, every network connection, other people's information, removing data, lost Macs and breaches, support access.
- `LegalReader.tsx` and `legal.css`: the page at `#/settings/privacy`, "On this page" buttons, Copy link for outside pages (nothing opens from the page), draft label. `LegalCard.tsx` in Settings.
- Review copies `context/legal/privacy-policy.md` and `terms-and-conditions.md`, kept in step by file snapshots.
- The Settings guide has a short "Privacy and terms" section.

## Verified

- `npm run check`: 1,393 tests in 142 files pass. `npm run format:check` clean. `npm run test:layout` passes with the two new pages at 1100 to 1700 wide (screenshots looked at).

**Not checked:** dark mode screenshots; a lawyer's review; the guide's Settings screenshot now lacks the new card.

## Notes

- Before publishing: the author approves the wording, sets `status: 'published'`, `wordingApproved: true` and `effectiveOn`, then runs `npx vitest run -u src/renderer/legal`.
- Google's consent screen needs a public privacy policy URL before the Google project goes to production (spec 106 or 143).
