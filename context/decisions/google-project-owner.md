# Who Owns The Google Cloud Project, And How The App Gets Its Client Id

**Status:** Decided: the client owns the project, and enters its client id in the app

This decides whose Google Cloud project the app signs in through, and where the app reads its client id from. It does not change how publishing, sharing or the read-back work (`google-sheets-approach.md`), or the `drive.file` scope.

The author asked on 2026-11-29 that the Google side be the client's concern, not the developer's: the client should own the project, and the app should walk him through making it.

## The Options

- **A. The developer owns one project, its id built into the app** (what specs 106 and 107 built). The client only clicks Allow. The developer answers for the project, its limits, its consent screen and Google's checks for as long as the app is used.
- **B. The client owns the project, and enters its id in the app.** The client makes the project once, guided step by step inside the app, and pastes the client id and secret into Settings. The developer owns nothing on Google's side.
- **C. No Google API.** The app writes files into a Google Drive for desktop folder, and the client shares them in Drive himself. No project at all, but no in-app sharing, no protected columns and no read-back.

## Comparison

| Topic | A. Developer's project | B. Client's project | C. No API |
|---|---|---|---|
| Developer's ongoing concern | Yes: project, quota, consent screen, Google's checks | None | None |
| Client's one-off work | Click Allow | About 30 minutes in Google Cloud, guided, then Allow | Install Drive for desktop |
| Features kept | All | All | Publishing only, as files |
| Fit with what is built | As built | Small change: the id comes from a saved file instead of the build | New export path, Sharing and Accountant changes unused |
| Google's review | Needed before real users (External, Production) | None if his Workspace sets the audience to Internal. A plain Gmail project stays in Testing (7-day sign-in, client question 33) | None |
| Fits hard rule 5 (no developer account) | Needs the developer's Google Cloud account | Yes | Yes |

## Why The Choice Matters

It decides who answers for the Google project for years. Every other part of folder 09 is the same under A and B: only where the client id comes from changes, so B can be switched back to A later by building an id in again.

## Recommendation

- **Choose B.** It keeps every feature, and leaves nothing on Google's side with the developer. The in-app steps (spec 140k) make the console work something a non-technical owner can follow.
- A stays available for development: a build with an id in `.env` still uses it, so `npm run google:check` and the author's testing are unchanged.

## Check Before Deciding

1. A Desktop app client id and secret are not secret in Google's model: the sign-in is protected by PKCE and the user's consent (`google-sheets-drive` skill, spec 107). Keeping them in an encrypted file on his Mac is enough. Checked 2026-11-29 against the code in `src/google/oauth.ts`.
2. A Workspace project with audience Internal has no 7-day sign-in limit and needs no Google review for `drive.file` (review guide file 14, read 2026-11-27). Not yet tried in a real Workspace.

## Decision

- **Chosen:** B. The client owns the Google Cloud project and enters its client id and secret in Settings, guided by the app. A build with an id in `.env` still uses that id, for development only.
- **Date:** 2026-11-29
- **Decided by:** the author
- **Reason:** the Google side should be the client's concern, not the developer's, for as long as he uses the app.
- **Files updated:** `client-questions.md` (14 answered for Google, 33 added), specs 140j and 140k (new), one-line pointers in 106 and 107, `feature-specs/README.md`, `progress-tracker.md`
