# 140l: The App Remembers Whether The Walkthrough Was Seen

The walkthrough (specs 140m to 140o) shows once, on the first launch, and can be played again from Settings. Whether it has been seen is a choice about this Mac, so it is kept in a small checked file, like the appearance.

**Client sees:** nothing. Internal.

## Depends On

- 135 (the appearance file pattern, `src/main/appearance.ts`)

## Implementation

1. `src/main/walkthrough.ts`: `loadWalkthrough(dataDir)` and `saveWalkthrough(dataDir, state)`. File `walkthrough.json`, checked with Zod: `{ "state": "not-seen" | "finished" | "skipped", "googleStepsSkipped": boolean }`. A missing or broken file reads as `not-seen`.
2. Bridge functions `walkthrough.get` and `walkthrough.set` in `src/shared/bridge-contract.ts`, handled in `src/main/handlers.ts`, exposed by the preload.
3. Tests next to the file: missing file, broken file, each state saved and read back.

## Rules And Edge Cases

- Loading or clearing sample data does not reset it: it is about the person on this Mac, not the books.
- Restoring a backup (spec 138) does not touch it.

## Scope Limits

- No screen. Specs 140m and 140n.

## Check When Done

- Unit tests pass. With the file deleted, `walkthrough.get` says `not-seen`.
- The checks in `README.md` ("Every Spec") pass.
