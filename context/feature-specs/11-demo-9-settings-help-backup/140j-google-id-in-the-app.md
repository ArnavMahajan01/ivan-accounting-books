# 140j: The Google Client Id Is Entered In The App, Encrypted And Never Shown

The client now owns the Google Cloud project (`decisions/google-project-owner.md`, 2026-11-29). The app takes his client id and secret once, keeps them encrypted on his Mac, and never shows them again, not even to him. A client id built into the app stays possible, so the author can later ship his own (2026-11-29).

**Client sees:** nothing new on its own. Spec 140k adds the screen that uses it.

## Depends On

- 106, 107, 108 (the connection), 135 (choices about this Mac kept in small files in the data folder)

## Implementation

1. `src/google/client-store.ts` (built there, beside `token-store.ts`, 2026-11-29): `fileClientStore` with `load`, `save` and `clear`, through the same `TokenCipher` (`safeStorage`, the Mac's Keychain) as `src/google/token-store.ts`. One file, `google-client.bin`, mode 0600, never plain text. Its contents are checked with the rules in `src/shared/env.ts` (`googleClientIdSchema`, `googleClientSecretSchema`): an id ending `.apps.googleusercontent.com`, and the secret's pattern.
2. Which id is used, in this order (`createClientChoice` in `src/google/client-choice.ts`, wired in `src/main/google-setup.ts`): **his saved id**, then **an id built into the app** (`.env` at build time: the author's, for development now, or for everyone in a later release), then none ("not set up"). The connection is rebuilt when the saved id changes, without restarting the app.
3. Each saved Google sign-in records a **project fingerprint**: the first 12 hex characters of the SHA-256 of the client id (`projectFingerprint` in `src/google/client-store.ts`). A sign-in whose fingerprint differs from the id now in use is forgotten, and he is asked to connect again. The fingerprint is not secret, and is never the id itself.
4. Bridge functions in `src/shared/bridge-contract.ts`, handled in `src/main/handlers.ts`: `google.getClient` returns only `{ source: 'saved' | 'built-in' | 'none' }`, never the id, the secret or the fingerprint; `google.saveClient` (validated input, write only); `google.clearClient` (disconnects first, spec 108). Named `area.verbNoun` like the rest of the bridge.
5. Tests next to each file: a wrong id or secret is refused naming the field; the saved id wins over a built-in one; a saved id survives a restart; changing or clearing it forgets the old sign-in; no id or secret is in `logs/app.log`.

## Rules And Edge Cases

- The id and secret travel one way only: from the screen to the main process. No bridge function returns them, and no screen shows them, even shortened. The fields where he pastes them are masked, with no Show button, and are cleared as soon as Save succeeds or the sheet closes.
- No Keychain (`safeStorage` unavailable): Save is refused in plain words. Nothing is written in plain text.
- The log records nothing of the values: the bridge logs only a refused or failed call's name and code.
- Restoring a backup (spec 138) and full export (spec 139) do not include `google-client.bin`: it is a setting about this Mac.
- Honest limit, said in the guide: the id is sent to Google, in the browser's address bar, every time he connects. That is how Google sign-in works, and it is not secret in Google's model. Keeping it out of sight in the app stops it being copied by accident, not by someone determined.

## Scope Limits

- No screen. Spec 140k.
- Which project each workbook was published through is spec 140q.
- No change to publishing, sharing, read-back or the scope.

## Check When Done

- With `.env` empty: Settings' Google card says "not set up". After `google.client.save` with an invented id from a test, it says "Not connected" with Connect Google. After a restart, the same.
- `strings "$HOME/Library/Application Support/Accounting Books Dev/google-client.bin" | grep googleusercontent` finds nothing (it is encrypted).
- `grep -r "googleusercontent" "$HOME/Library/Application Support/Accounting Books Dev/logs"` finds nothing.
- The checks in `README.md` ("Every Spec") pass.
