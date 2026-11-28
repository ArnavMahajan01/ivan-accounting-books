// A first guess at a bank CSV's column map (spec 139c), for the screen to show and the client to
// confirm or correct (spec 139e). Only a suggestion: nothing is imported on a guess. Pure.

import type { ColumnMap } from './column-map';
import { csvAmount, csvDate } from './csv-reader';
import type { CsvRow } from './csv';

export interface ColumnGuess {
  readonly map: ColumnMap;
  /** The header row's names, when the file has one. */
  readonly headers: readonly string[] | null;
  /** False when every date could be read either way round (all day and month parts 12 or less). */
  readonly dateOrderSure: boolean;
}

const OUT = /debit|withdraw|money ?out|paid ?out|\bout\b|spent/i;
const IN = /credit|deposit|money ?in|paid ?in|\bin\b|received/i;
const AMOUNT = /amount|value|\$/i;
const BALANCE = /balance/i;
const DESCRIPTION = /descr|narrat|detail|particular|transaction|payee|memo|reference|merchant/i;
const ID = /\bid\b|transaction (id|no|number)|reference no/i;

const share = (values: readonly string[], test: (v: string) => boolean) =>
  values.length === 0 ? 0 : values.filter(test).length / values.length;

export function guessColumnMap(rows: readonly CsvRow[]): ColumnGuess | null {
  const sample = rows.slice(0, 30);
  const width = Math.max(...sample.map((r) => r.cells.length));
  const isDate = (v: string) => csvDate(v, 'day-first').ok || csvDate(v, 'year-first').ok;
  // A header row is one with no date in it, above rows that have dates.
  const first = sample[0];
  if (first === undefined) return null;
  const hasHeader = !first.cells.some(isDate) && sample.slice(1).some((r) => r.cells.some(isDate));
  const headers = hasHeader ? first.cells.map((c) => c.trim()) : null;
  const data = hasHeader ? sample.slice(1) : sample;
  const columnValues = (c: number) => data.map((r) => (r.cells[c] ?? '').trim());
  const header = (c: number) => headers?.[c] ?? '';
  const columns = Array.from({ length: width }, (_, c) => c);

  const dateColumn = columns.find((c) => share(columnValues(c), isDate) >= 0.8);
  if (dateColumn === undefined) return null;
  const dates = columnValues(dateColumn);
  const yearFirst = dates.every((d) => /^\d{4}[/\-.]/.test(d.trim()));
  const dayFirstSure = dates.some((d) => {
    const [day = '', month = ''] = d.trim().split(/[/\-. ]+/);
    return Number(day) > 12 || Number.isNaN(Number(month));
  });

  const numeric = (c: number) =>
    c !== dateColumn &&
    share(
      columnValues(c).filter((v) => v !== ''),
      (v) => csvAmount(v).ok,
    ) >= 0.9;
  const balanceColumn = columns.find((c) => numeric(c) && BALANCE.test(header(c))) ?? null;
  const outColumn = columns.find((c) => c !== balanceColumn && numeric(c) && OUT.test(header(c)));
  const inColumn = columns.find(
    (c) => c !== balanceColumn && c !== outColumn && numeric(c) && IN.test(header(c)),
  );
  const signedColumn =
    columns.find((c) => c !== balanceColumn && numeric(c) && AMOUNT.test(header(c))) ??
    columns.find(
      (c) => c !== balanceColumn && numeric(c) && columnValues(c).every((v) => v !== ''),
    );
  const amount: ColumnMap['amount'] | null =
    outColumn !== undefined && inColumn !== undefined
      ? { kind: 'split', outColumn, inColumn }
      : signedColumn !== undefined
        ? { kind: 'signed', column: signedColumn }
        : null;
  if (amount === null) return null;
  const used = new Set<number>([
    dateColumn,
    ...(balanceColumn === null ? [] : [balanceColumn]),
    ...(amount.kind === 'split' ? [amount.outColumn, amount.inColumn] : [amount.column]),
  ]);
  const textColumns = columns.filter((c) => !used.has(c) && !numeric(c));
  const named = textColumns.filter((c) => DESCRIPTION.test(header(c)) && !ID.test(header(c)));
  const longest = [...textColumns].sort(
    (a, b) => columnValues(b).join('').length - columnValues(a).join('').length,
  )[0];
  const descriptionColumns =
    named.length > 0 ? named.slice(0, 2) : longest === undefined ? [] : [longest];
  if (descriptionColumns.length === 0) return null;
  const bankIdColumn = textColumns.find((c) => ID.test(header(c))) ?? null;

  return {
    map: {
      skipRows: hasHeader ? 1 : 0,
      dateColumn,
      dateOrder: yearFirst ? 'year-first' : 'day-first',
      amount,
      descriptionColumns,
      balanceColumn,
      bankIdColumn,
    },
    headers,
    dateOrderSure: yearFirst || dayFirstSure,
  };
}
