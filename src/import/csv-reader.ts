// Reads a bank's CSV with a column map (spec 139c). Pure, and it never throws (risk U1): a row
// that cannot be read is listed with its line and why, and the rest are still read. It returns the
// same statement as the OFX reader, with no account number: the client says which account it is.

import { parseCalendarDate, compareDates, type CalendarDate } from '@shared/dates';
import { asCents, parseCents, type Cents } from '@shared/money';
import { err, ok, type Result } from '@shared/result';
import type { ColumnMap } from './column-map';
import { splitCsv, type CsvRow } from './csv';
import {
  MAX_STATEMENT_CHARS,
  type ParsedLine,
  type ParsedStatement,
  type ReadError,
  type RejectedLine,
  type RejectionReason,
} from './statement';

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

type DateProblem = Extract<RejectionReason, 'missing-date' | 'not-a-date' | 'impossible-date'>;

/**
 * A bank's date: 3/11/2026, 03-11-2026, 03.11.26, 03 Nov 2026 or 3-Nov-26 when day first; or
 * 2026-11-03 and 2026/11/03 when year first. A time after it is ignored. Never guessed: the order
 * comes from the map.
 */
export function csvDate(
  text: string,
  order: ColumnMap['dateOrder'],
): Result<CalendarDate, DateProblem> {
  const value =
    text
      .trim()
      .split(/[ T]\d{1,2}:\d{2}/)[0]
      ?.trim() ?? '';
  if (value === '') return err('missing-date');
  const parts = value.split(/[/\-. ]+/);
  if (parts.length !== 3) return err('not-a-date');
  const [a = '', b = '', c = ''] = parts;
  const [dayText, monthText, yearText] = order === 'year-first' ? [c, b, a] : [a, b, c];
  const monthIndex = MONTHS.indexOf(monthText.slice(0, 3).toUpperCase());
  const month = monthIndex >= 0 ? monthIndex + 1 : Number(monthText);
  const year = yearText.length === 2 ? 2000 + Number(yearText) : Number(yearText);
  const day = Number(dayText);
  if (
    ![day, month, year].every(Number.isInteger) ||
    !/^\d+$/.test(dayText) ||
    yearText.length < 2
  ) {
    return err('not-a-date');
  }
  const iso = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const parsed = parseCalendarDate(iso, 'YYYY-MM-DD');
  if (parsed.ok) return parsed;
  return err(parsed.error.code === 'impossible-date' ? 'impossible-date' : 'not-a-date');
}

type AmountProblem = Extract<
  RejectionReason,
  'missing-amount' | 'not-an-amount' | 'too-many-decimals' | 'amount-too-large'
>;

/** A bank's amount: -12.30, 12.30-, (12.30), $1,234.56, +12.30, or 12.30 CR / 12.30 DR. */
export function csvAmount(text: string): Result<Cents, AmountProblem> {
  let value = text.trim().replace(/\s+/g, ' ');
  if (value === '') return err('missing-amount');
  let sign = 1;
  const suffix = /\s?(CR|DR)$/i.exec(value);
  if (suffix !== null) {
    sign = suffix[1]?.toUpperCase() === 'DR' ? -1 : 1;
    value = value.slice(0, suffix.index).trim();
  }
  value = value.replace(/^\+/, '').replace(/^\$-/, '-$').replace(/\s/g, '');
  const parsed = parseCents(value);
  if (!parsed.ok) {
    const code = parsed.error.code;
    return err(
      code === 'too-many-decimals'
        ? 'too-many-decimals'
        : code === 'too-large'
          ? 'amount-too-large'
          : 'not-an-amount',
    );
  }
  return ok(asCents(parsed.value * sign));
}

const cellOf = (row: CsvRow, column: number | null): string =>
  column === null ? '' : (row.cells[column] ?? '').trim();

type AmountReading = Result<Cents, AmountProblem | 'two-amounts'> & { readonly raw: string };

function amountOf(row: CsvRow, map: ColumnMap): AmountReading {
  if (map.amount.kind === 'signed') {
    const raw = cellOf(row, map.amount.column);
    return { ...csvAmount(raw), raw };
  }
  const out = cellOf(row, map.amount.outColumn);
  const into = cellOf(row, map.amount.inColumn);
  const outAmount = out === '' ? null : csvAmount(out);
  const inAmount = into === '' ? null : csvAmount(into);
  const outCents = outAmount?.ok === true ? Math.abs(outAmount.value) : 0;
  const inCents = inAmount?.ok === true ? Math.abs(inAmount.value) : 0;
  if (outAmount !== null && !outAmount.ok) return { ...outAmount, raw: out };
  if (inAmount !== null && !inAmount.ok) return { ...inAmount, raw: into };
  if (outCents !== 0 && inCents !== 0)
    return { ok: false, error: 'two-amounts', raw: `${out} | ${into}` };
  if (outAmount === null && inAmount === null)
    return { ok: false, error: 'missing-amount', raw: '' };
  // Money out is written either as a positive number in its own column, or already negative.
  return { ...ok(asCents(outCents !== 0 ? -outCents : inCents)), raw: outCents !== 0 ? out : into };
}

/** Reads every row after the skipped ones. */
export function readCsvWithMap(text: string, map: ColumnMap): Result<ParsedStatement, ReadError> {
  if (text.trim() === '') return err({ code: 'empty' });
  if (text.length > MAX_STATEMENT_CHARS) return err({ code: 'too-large' });
  const rows = splitCsv(text).slice(map.skipRows);
  if (rows.length === 0) return err({ code: 'empty' });
  const lines: ParsedLine[] = [];
  const rejected: RejectedLine[] = [];
  rows.forEach((row, index) => {
    const position = index + 1;
    const description = map.descriptionColumns
      .map((c) => cellOf(row, c))
      .filter((t) => t !== '')
      .join(' ')
      .replace(/\s+/g, ' ');
    const rawDate = cellOf(row, map.dateColumn);
    const date = csvDate(rawDate, map.dateOrder);
    const amount = amountOf(row, map);
    const reject = (reason: RejectionReason, value: string) => {
      rejected.push({
        position,
        line: row.line,
        reason,
        value: value === '' ? null : value,
        amount: amount.ok ? amount.value : null,
        description,
      });
    };
    if (!date.ok) reject(date.error, rawDate);
    else if (!amount.ok) reject(amount.error, amount.raw);
    else if (amount.value === 0) reject('zero-amount', amount.raw);
    else {
      const balance = csvAmount(cellOf(row, map.balanceColumn));
      const bankId = cellOf(row, map.bankIdColumn);
      lines.push({
        position,
        line: row.line,
        date: date.value,
        description,
        amount: amount.value,
        bankId: bankId === '' ? null : bankId,
        balance: map.balanceColumn !== null && balance.ok ? balance.value : null,
      });
    }
  });
  const dates = lines.map((l) => l.date).sort(compareDates);
  return ok({
    format: 'csv',
    accountLastFour: null,
    periodFrom: dates[0] ?? null,
    periodTo: dates.at(-1) ?? null,
    lines,
    rejected,
    closingBalance: null,
  });
}
