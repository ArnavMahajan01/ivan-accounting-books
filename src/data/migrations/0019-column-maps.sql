-- 0019: each bank account's CSV column map (spec 139d; decisions/any-bank.md). A bank's CSV has no
-- standard layout, so the client confirms which column is which once, and the map is used again
-- for that account's next files. The header row it was made for is kept, so a file whose columns
-- changed asks again rather than being read with the wrong map.

CREATE TABLE column_map (
  bank_account_id TEXT PRIMARY KEY REFERENCES bank_account (id),
  map TEXT NOT NULL CHECK (json_valid(map)),
  -- The file's header row as one line of text, or '' for a file without one.
  header TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
) STRICT;
