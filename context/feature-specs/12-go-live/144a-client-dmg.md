# 144a: The Client's Build: a DMG Handed Over in Person

The author decided (2026-11-29, `decisions/go-live-delivery.md`) to give the client a DMG in person instead of a signed, notarized download. The client's build must differ from the demo builds in two ways: no sample data switch, and no Google client id built in, whatever the author's `.env` holds, because the client uses his own Google project (`decisions/google-project-owner.md`).

**Client sees:** `Plumb-<version>-arm64.dmg`. He drags Plumb to Applications. It opens on new, empty books with the walkthrough, no sample data choice, and no Developer card.

## Depends On

- 013 (packaging), 140j (his own Google project), 142 (security review)

## Implementation

1. `electron.vite.config.ts`: `--mode client` defines `MAIN_VITE_CLIENT_BUILD` as `'1'` and the Google client id and secret as `undefined` in the main process, so neither reaches the bundle.
2. `src/main/build-flags.ts`: `CLIENT_BUILD` from that, and `SAMPLE_DATA_SWITCH` off in the client's build (the part of spec 150 that removes the switch).
3. `package.json`: `npm run package:client` builds in client mode, makes the DMG (`electron-builder --mac dmg --arm64`, the same ad-hoc signature), and runs the package check with `--client`.
4. `tools/package-problems.ts`: `findClientIdProblems` fails the client build if any of the app's own files holds a real Google client id (a project number, a dash, a long random part, `.apps.googleusercontent.com`).

## Rules And Edge Cases

- Same `appId` and `productName` as every build: a later signed build would open the same books.
- An ad-hoc signature changes with each build, so macOS may ask once to let Plumb use "Plumb Safe Storage" after he replaces the app. He chooses Always Allow (risk B3, accepted).
- Copied from a drive, the app normally opens without a warning. If macOS warns: System Settings, Privacy & Security, Open Anyway, once.

## Scope Limits

- No signing, notarizing or automatic updates (143 to 145, not scheduled).
- The self-check (`--self-check`) loads sample data, so it is for demo builds only.

## Check When Done

- With an invented client id in `.env`, `npm run package:client` passes and its main bundle holds no id, while a normal build does (so the check would catch it).
- The client's app opens new books with no sample data switch.
- The checks in `README.md` ("Every Spec") pass.
