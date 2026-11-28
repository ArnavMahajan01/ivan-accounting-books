# 140q: Each Workbook Remembers Which Google Project Published It

Spec: [140q](../feature-specs/11-demo-9-settings-help-backup/140q-workbook-project.md)
Status: Done
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- Migration `0020-sheet-link-project.sql`: `sheet_link.project`, `''` or 12 lowercase hex characters (a `CHECK`). The spec said 0019, but 0019 was already taken by the saved column maps (spec 139d); the spec now says 0020.
- `sheet-link-repository.ts` reads (Zod) and writes it. `startLink` stores the project making the file, also when it replaces a missing workbook; `recordPublish` fills an empty one and never changes a known one.
- `publishWorkbook` takes `project` in its deps; the handler passes `google.client.project()`, the fingerprint of the id in use (`''` when none). The screens never see it.

## Verified

- `npm run check`: typecheck, lint and every test pass.
- New tests: a new workbook keeps its project; one with `''` gets it on the next publish; a known one is not changed by a publish through another project; the books refuse a value that is not a fingerprint; books at schema 19 with a link migrate to 20 with `project = ''` and the link kept.
- `npm run ledger -- init` then `check` on a new books file: "Books check: ok (0 entries, 0 lines)".

**Not checked:** opening the development app's existing books (schema 19) with this build. The migration test covers the same step on a copy.
