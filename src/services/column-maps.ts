// Saved column maps (spec 139d): which map to start a CSV with for a bank account, and saving the
// one he confirmed, with an audit row. A map is used again only for a file with the same header
// row; a changed header asks again.

import { listBankAccounts } from '@data/bank-account-repository';
import { getColumnMap, saveColumnMap } from '@data/column-map-repository';
import { guessColumnMap, splitCsv } from '@import/index';
import type { CsvStart } from '@shared/column-map';
import type { ColumnMap, CsvRow } from '@import/index';
import { recordAudit } from './audit';
import type { ReadContext, ServiceContext } from './context';

/** The header row of a file as one line, for comparing with a saved map's. */
export function headerLine(rows: readonly CsvRow[], map: ColumnMap): string {
  if (map.skipRows === 0) return '';
  const header = rows[map.skipRows - 1];
  return header === undefined ? '' : header.cells.map((c) => c.trim().toLowerCase()).join(',');
}

/** The saved map, when it was made for a file laid out like this one. */
export function savedMapFor(
  ctx: ReadContext,
  bankAccountId: string,
  rows: readonly CsvRow[],
): ColumnMap | null {
  const saved = getColumnMap(ctx.db, bankAccountId);
  if (saved === null) return null;
  return headerLine(rows, saved.map) === saved.header ? saved.map : null;
}

/** Whether the account has a saved map, even one for another layout. */
export function hasSavedMap(ctx: ReadContext, bankAccountId: string): boolean {
  return getColumnMap(ctx.db, bankAccountId) !== null;
}

export function rememberColumnMap(
  ctx: ServiceContext,
  bankAccountId: string,
  map: ColumnMap,
  rows: readonly CsvRow[],
): void {
  const before = getColumnMap(ctx.db, bankAccountId);
  const header = headerLine(rows, map);
  if (
    before !== null &&
    JSON.stringify(before.map) === JSON.stringify(map) &&
    before.header === header
  ) {
    return;
  }
  ctx.db.transaction(() => {
    saveColumnMap(ctx.db, bankAccountId, { map, header }, ctx.clock.now());
    recordAudit(ctx, {
      kind: 'column-map.save',
      table: 'column_map',
      rowId: bankAccountId,
      before: before?.map ?? null,
      after: map,
    });
  })();
}

/** How many of the file's rows the screen shows above the column choices. */
export const CSV_ROWS_SHOWN = 12;

/** What the screen needs to ask which account a CSV is for, and which column is which. */
export function csvStart(
  ctx: ReadContext,
  input: { readonly csvId: string; readonly fileName: string; readonly text: string },
): CsvStart {
  const rows = splitCsv(input.text);
  const guess = guessColumnMap(rows);
  return {
    csvId: input.csvId,
    fileName: input.fileName,
    rows: rows.slice(0, CSV_ROWS_SHOWN).map((r) => r.cells.map((c) => c.slice(0, 200))),
    guess:
      guess === null
        ? null
        : { map: guess.map, headers: guess.headers, dateOrderSure: guess.dateOrderSure },
    accounts: listBankAccounts(ctx.db)
      .filter((b) => b.active)
      .map((b) => ({
        id: b.id,
        name: b.name,
        bank: b.bank,
        lastFour: b.lastFour,
        hasMap: hasSavedMap(ctx, b.id),
      })),
  };
}
