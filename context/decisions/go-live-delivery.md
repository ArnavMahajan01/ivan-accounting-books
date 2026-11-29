# How The App Reaches The Client, And What Comes Across From QuickBooks

**Status:** Decided: a DMG handed over in person, ad-hoc signed; fresh books, entered by the client.

This affects folder 12 (specs 143 to 149): signing, notarizing, automatic updates, and moving data from QuickBooks. It does not affect the app's features, its data, or the Google approach (`google-project-owner.md`).

## The Options

- **A. Apple Developer account:** Developer ID signing and notarizing (143, 144), then signed automatic updates (145). Paid, every year.
- **B. Hand delivery:** a DMG of the ad-hoc signed app, copied to his Mac from a drive in person. Updates the same way.
- For his data: **C.** import his QuickBooks accounts, contacts, opening balances, this year's transactions and rules (146 to 149), or **D.** start fresh books and let him enter what he needs himself.

## Comparison

| Topic | A. Developer account | B. Hand delivery |
|---|---|---|
| Cost | Yearly fee (hard rule 5: the author's decision) | None |
| Opening the app | Opens with no warning | Usually no warning when copied from a drive. If macOS does warn: System Settings, Privacy & Security, Open Anyway, once |
| Keychain (Google sign-in, his Google project, backup key) | Kept across updates | After each new copy of the app, macOS may ask once to let Plumb use "Plumb Safe Storage". He chooses Always Allow (risk B3) |
| Updates | Automatic | The author brings the new DMG |

| Topic | C. Import from QuickBooks | D. Fresh books |
|---|---|---|
| Effort | Four specs, reading his real exports | None |
| Real data handled by the developer | Yes, on his Mac | No |
| Fit with the client's wish | He said he will do it himself | Yes |

## Why The Choice Matters

B can become A later: the app id (`app.plumb.desktop`) and data folder stay the same, so a signed build would open the same books. The one lasting cost of B is the Keychain question after each new copy. D can become C later too, as new specs.

## Recommendation

- **B** while there is one client the author can visit, and **D**, as the client asked.

## Check Before Deciding

1. The ad-hoc signed DMG builds and opens new books (`npm run package:client`, spec 144a, 2026-11-29).
2. Gatekeeper on a copy from a drive, and the Keychain question after replacing the app: to be seen on his Mac at handover (spec 151).

## Decision

- **Chosen:** B (a DMG handed over in person, ad-hoc signed) and D (fresh books; he enters his own data, nothing is imported from QuickBooks).
- **Date:** 2026-11-29
- **Decided by:** the author, with the client's wish for D
- **Reason:** no paid account for one client the author knows and visits; the client said he will set up his books himself, as a new application unrelated to QuickBooks.
- **Files updated:** `context/feature-specs/README.md` (143 to 149 not scheduled), spec 144a (the client's DMG), `security-risks.md` (B3), `progress-tracker.md`.
