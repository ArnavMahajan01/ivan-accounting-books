# 144a: The Client's Build: a DMG Handed Over in Person

Spec: [144a](../feature-specs/12-go-live/144a-client-dmg.md)
Status: Done
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- `npm run package:client`: client mode build, DMG, package check with `--client`.
- `electron.vite.config.ts` client mode defines; `build-flags.ts` `CLIENT_BUILD`, sample switch off; `env.d.ts`.
- `findClientIdProblems` in `tools/package-problems.ts`, with a test (an invented real-shaped id is found; the in-memory id and the help text are not).
- `decisions/go-live-delivery.md`: hand delivery (143 to 145 not scheduled) and fresh books (146 to 149 not scheduled).

## Verified

- With an invented id in a temporary `.env` (removed after): `npm run package:client` passed its check (641 files), the client main bundle held 0 copies of the id and `sampleSwitch: false`; a normal build held 1 copy. Made `release/Plumb-0.0.0-arm64.dmg` (124 MB).
- The client app, run on an empty folder: opened new books (schema 20, integrity ok, 0 entries) and skipped the walkthrough; it then stopped at the sample data step, as the self-check expects a demo build.

**Not checked:** installing from the DMG on another Mac; Gatekeeper and the Keychain question on his Mac (at handover, 151).

## Notes

- The version is still 0.0.0 (`package.json`), so the file is `Plumb-0.0.0-arm64.dmg`. Set a version before handover if wanted.
