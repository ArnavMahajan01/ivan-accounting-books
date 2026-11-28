# 139f: guide-import-from-any-bank

The import guide covers any bank, OFX and CSV.

**Client sees:** "Bring in a statement from your bank" in Help.

## Depends On

- 139e

## Implementation

1. Update `guides/import-a-westpac-file.json` into "Bring in a statement from your bank" ("Ways to do this": an OFX file, or a CSV file with its columns matched once), keeping its id or adding a redirect so links still open it.
2. Update every guide that says "Westpac" (`guide-writing-rules.md`, "Keeping Guides Current").
3. New images from the built app with invented files.

## Check When Done

- The guides validate, and every step works as written with an invented OFX and CSV file.
- The checks in `README.md` ("Every Spec") pass.
