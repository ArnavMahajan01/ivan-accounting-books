# 142: Security Review of the Whole App

Spec: [142](../feature-specs/12-go-live/142-security-review.md)
Status: Done, with one High risk for the author (D1)
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- Ran the checklist in `security-context.md` against the code, the dependency audit, and a secret and real-data search of every tracked file and the whole git history. Details and each risk's status: `security-risks.md`, "Review 2026-11-29".
- Fixed S1: the data folder is made private to the Mac user (0700) on every launch (`src/main/private-folder.ts`, called in `index.ts` before anything is written). Before, a new folder was readable by every account on the Mac.
- Found S2 (the author's test client id would be built into the client's app) and fixed it in spec 144a.
- S3 (sheet links not marked on disconnect) and S4 (six moderate build-time `npm audit` findings) recommended for acceptance.

## Verified

- `private-folder.test.ts` (3 tests): a new folder and an open one both end 0700; a failure is reported, not thrown.
- `npm audit --omit=dev`: 0. `npm audit`: 6 moderate, all `minimatch` inside electron-builder.
- History search: only invented test values (`GOCSPX-Invented…`), no real id, token or key.

**Not checked:** the logs after a full run with real data (no real data yet; the code's log calls were read instead); FileVault on his Mac (client question 12).

## Open

- **D1 (High), for the author:** accept FileVault plus the private folder as the protection at rest, or schedule encryption of the books file. The spec's check ("no open High risk without an accepted reason") waits for this.
