# 139d: Saved Column Maps and CSV Import

Keeps each bank account's column map, so a CSV from the same account imports with no questions the next time.

**Client sees:** nothing new yet (the screen is 139e).

## Depends On

- 139c

## Implementation

1. A new migration: `column_map` (bank account id, the map as checked JSON, the header row it was made for, created and updated), one per bank account.
2. `src/data/column-map-repository.ts`, validating rows with the 139c schema.
3. `src/services/import-file.ts`: a CSV preview takes the chosen bank account and its map, and goes through the same preview, duplicate check and commit as OFX. A file whose header row differs from the saved one asks again rather than guessing.
4. Bridge functions for previewing a CSV with an account and a map, and saving the map, with Zod input.

## Scope Limits

- Presets for named banks are data added when a layout is confirmed (Westpac at spec 059). No screen here.

## Check When Done

- Tests: the same CSV imported twice adds nothing; a changed header asks again; the map is saved with an audit row.
- The checks in `README.md` ("Every Spec") pass.
