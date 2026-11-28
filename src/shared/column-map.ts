// A column map (spec 139c; decisions/any-bank.md): which column of a bank's CSV holds what. The
// client confirms it once per bank account on his own file (spec 139e), so any bank's layout can
// be read without a reader for each bank. Checked with Zod wherever it comes from. Shared, because
// the screens show it and send it back (spec 139e); the reader is in `src/import/csv-reader.ts`.

import { z } from 'zod';

const column = z.number().int().min(0).max(99);

export const columnMapSchema = z
  .object({
    /** Rows before the first transaction: the header row, and anything above it. */
    skipRows: z.number().int().min(0).max(50),
    dateColumn: column,
    /** 03/04/2026 is 3 April when day first (the Australian way), unless the bank writes 2026-04-03. */
    dateOrder: z.enum(['day-first', 'year-first']),
    amount: z.discriminatedUnion('kind', [
      /** One column: money in positive, money out negative. */
      z.object({ kind: z.literal('signed'), column }).strict(),
      /** Two columns, as many banks write them: what went out, and what came in. */
      z.object({ kind: z.literal('split'), outColumn: column, inColumn: column }).strict(),
    ]),
    /** Joined with a space, in this order. */
    descriptionColumns: z.array(column).min(1).max(5),
    balanceColumn: column.nullable(),
    /** The bank's own id for a transaction, when the file has one. */
    bankIdColumn: column.nullable(),
  })
  .strict();

export type ColumnMap = z.infer<typeof columnMapSchema>;

/** A CSV file waiting for its account and columns (spec 139d): what the screen needs to ask. */
export interface CsvStart {
  readonly csvId: string;
  readonly fileName: string;
  /** The file's first rows, as cells, to show above the column choices. */
  readonly rows: readonly (readonly string[])[];
  /** The app's first guess, or null when it could not make one. */
  readonly guess: {
    readonly map: ColumnMap;
    readonly headers: readonly string[] | null;
    readonly dateOrderSure: boolean;
  } | null;
  /** His bank accounts in use, and which already have a saved map. */
  readonly accounts: readonly {
    readonly id: string;
    readonly name: string;
    readonly bank: string;
    readonly lastFour: string;
    readonly hasMap: boolean;
  }[];
}
