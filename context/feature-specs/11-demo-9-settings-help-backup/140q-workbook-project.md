# 140q: Each Workbook Remembers Which Google Project Published It

With the `drive.file` scope, Google gives a project access only to the files it made. If the client later changes Google project (spec 140j: his own, then one the author builds in), the workbooks published before cannot be updated through the new one. Recording each workbook's project now makes that case detectable later (future idea F08), instead of a guess.

**Client sees:** nothing. Internal.

## Depends On

- 140j (the project fingerprint), 110 (sheet links)

## Implementation

1. Migration `src/data/migrations/0019-sheet-link-project.sql`: `ALTER TABLE sheet_link ADD COLUMN project TEXT NOT NULL DEFAULT ''`. `''` means "published before this was recorded".
2. `src/data/sheet-link-repository.ts`: reads and writes `project`, checked with Zod (`''` or 12 lowercase hex characters).
3. The publish service (spec 110) writes the fingerprint of the project in use when it makes a link. Publishing again fills it in if it was `''`.
4. Tests: migration on a copy with links (existing rows get `''`); a new link stores the fingerprint; publishing again fills an empty one.

## Scope Limits

- No message and no "publish these again" offer. Future idea F08.

## Check When Done

- `npm run ledger -- check` passes on a books file migrated from schema 18.
- The checks in `README.md` ("Every Spec") pass.
