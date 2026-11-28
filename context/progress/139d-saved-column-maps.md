# 139d: Saved Column Maps and CSV Import

Spec: [139d](../feature-specs/11-demo-9-settings-help-backup/139d-saved-column-maps.md)
Status: Done (committed with 139e)
Date: 2026-11-28
Branch: feature/11-demo-9-settings-help-backup

## What was done

- **Saved maps:**
  - Migration `0019-column-maps.sql` adds `column_map`: one per bank account, the map as checked JSON, and the header row it was made for.
  - `data/column-map-repository.ts` reads a map back through the reader's own schema.
  - `services/column-maps.ts`:
    - `savedMapFor` uses a saved map only when the file's header row is the same;
    - `rememberColumnMap` saves with a `column-map.save` audit row, and writes nothing when nothing changed;
    - `csvStart` gives the screen the first 12 rows, the guess, and his bank accounts with whether each has a map.
- **The import path:**
  - `services/import-file.ts`: `previewCsvImport` reads a CSV for the chosen account with the map, then shares every other step with OFX (`prepare`): the duplicate check, the balance check, and the same commit.
  - A file the OFX reader does not know that looks like a table (`looksLikeCsv`) comes back from Import file or a drop as `csv`, with its text held in main.
- **Bridge:** `bank.csvPreview` (the CSV's id, the account, and a map or none). With none, it uses the saved map if it fits, or answers `needs-map` with the guess and whether the account's columns changed. Import of a CSV preview saves its map for that account.
- The column map type moved to `src/shared/column-map.ts`, because the screens show it and send it. `src/import` re-exports it.

## Verified

- `csv-import.test.ts` (4): a CSV imports into the chosen account like any file; the same file twice adds nothing; the books balance; an unknown account is refused; a saved map is used again for the same header, with one audit row; a changed header asks again.
- The built-app test in 139e.
