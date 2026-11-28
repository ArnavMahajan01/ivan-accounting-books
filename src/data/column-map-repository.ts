// Each bank account's CSV column map (spec 139d), checked with the reader's own schema when read
// back, so a map that no longer fits is never used.

import { z } from 'zod';
import { columnMapSchema, type ColumnMap } from '@import/index';
import type { Db } from './database';

export interface SavedColumnMap {
  readonly map: ColumnMap;
  /** The header row it was made for, or '' when the file has none. */
  readonly header: string;
}

export function getColumnMap(db: Db, bankAccountId: string): SavedColumnMap | null {
  const row = db
    .prepare('SELECT map, header FROM column_map WHERE bank_account_id = ?')
    .get(bankAccountId);
  if (row === undefined) return null;
  const r = z.object({ map: z.string(), header: z.string() }).parse(row);
  try {
    const map = columnMapSchema.safeParse(JSON.parse(r.map));
    return map.success ? { map: map.data, header: r.header } : null;
  } catch {
    return null;
  }
}

export function saveColumnMap(
  db: Db,
  bankAccountId: string,
  saved: SavedColumnMap,
  at: string,
): void {
  db.prepare(
    `INSERT INTO column_map (bank_account_id, map, header, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT (bank_account_id) DO UPDATE
       SET map = excluded.map, header = excluded.header, updated_at = excluded.updated_at`,
  ).run(bankAccountId, JSON.stringify(saved.map), saved.header, at, at);
}
