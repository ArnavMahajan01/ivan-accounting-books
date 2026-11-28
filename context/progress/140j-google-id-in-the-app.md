# 140j: The Google Client Id Is Entered In The App, Encrypted And Never Shown

Spec: [140j](../feature-specs/11-demo-9-settings-help-backup/140j-google-id-in-the-app.md)
Status: Done (the screen that uses it is 140k)
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- `src/google/client-store.ts`: `checkClient` (trims what was pasted, names the wrong field), `projectFingerprint` (12 hex of SHA-256), and `fileClientStore`: `google-client.bin` in the data folder, encrypted through the same `TokenCipher` as the sign-in, mode 0600. The id and secret rules are now shared from `src/shared/env.ts`.
- `src/google/client-choice.ts`: his saved id first, then a built-in one, then not set up. Saving or clearing switches the connection at once; changing project disconnects (revokes) the old sign-in first; saving the same id again keeps it.
- `src/google/connection.ts` and `token-store.ts`: each sign-in records its project; one from another project is forgotten on load. A sign-in saved before 140j has `project: null` and is kept.
- `src/main/google-setup.ts`: builds the choice for real Google and for the in-memory Google (which counts as built in, so `GOOGLE_FAKE=1` works as before).
- Bridge: `google.getClient` (only `saved`, `built-in` or `none`), `google.saveClient` (input up to 300 and 200 characters, strict), `google.clearClient` (also clears the in-app sheet panel's session).
- Where the spec named `src/main/google-client.ts`, the store went into `src/google/` beside `token-store.ts`, since it needs no Electron import; the spec says so.

## Verified

- `npm run check`: typecheck, lint, 1410 tests in 144 files pass.
- New tests: `client-store.test.ts` (trim, wrong id or secret named, fingerprint, file holds no plain id or secret, no Keychain writes nothing, a broken file reads as none), `client-choice.test.ts` (none, built-in, saved first, save switches and disconnects once, same id keeps the sign-in, a wrong paste changes nothing, clear goes back), `connection.test.ts` (another project's sign-in forgotten, a pre-140j sign-in kept), `bridge.test.ts` (save, get says only the source, clear; extra or oversized input refused; the log holds neither value).

**Not checked yet:** the real `safeStorage` file on disk (`strings google-client.bin`) and the app's log after a real save. Both need the screen from 140k, and are checked there.

## Notes

- Backups (spec 136) copy only the books file, and the full export only the books, so `google-client.bin` is in neither, as the spec asks.
