// A column map (spec 139c; decisions/any-bank.md): which column of a bank's CSV holds what. The
// client confirms it once per bank account on his own file (spec 139e), so any bank's layout can
// be read without a reader for each bank. Checked with Zod wherever it comes from.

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
