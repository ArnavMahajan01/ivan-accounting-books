import { describe, expect, it } from 'vitest';
import { bankFixture } from '../../tests/fixtures/banks/fixtures';
import { guessColumnMap } from './column-guess';
import type { ColumnMap } from './column-map';
import { splitCsv } from './csv';
import { csvAmount, csvDate, readCsvWithMap } from './csv-reader';

const read = (name: string, map: ColumnMap) => {
  const result = readCsvWithMap(bankFixture(name), map);
  if (!result.ok) throw new Error(result.error.code);
  return result.value;
};
const guess = (name: string) => {
  const g = guessColumnMap(splitCsv(bankFixture(name)));
  if (g === null) throw new Error(`no guess for ${name}`);
  return g;
};

describe('splitting CSV (spec 139c)', () => {
  it('keeps commas, quotes and line breaks inside quotes, and drops a byte order mark', () => {
    expect(splitCsv('﻿a,"b, c","say ""hi""","two\nlines"\r\n\r\nx,y\n')).toEqual([
      { line: 1, cells: ['a', 'b, c', 'say "hi"', 'two\nlines'] },
      { line: 4, cells: ['x', 'y'] },
    ]);
  });
});

describe('dates and amounts as banks write them', () => {
  it('reads day-first dates in several forms, and year-first ones, never guessing', () => {
    for (const text of [
      '3/11/2026',
      '03-11-2026',
      '03.11.26',
      '03 Nov 2026',
      '3-Nov-26',
      '03/11/2026 09:30',
    ]) {
      expect(csvDate(text, 'day-first')).toEqual({ ok: true, value: '2026-11-03' });
    }
    expect(csvDate('2026-11-03', 'year-first')).toEqual({ ok: true, value: '2026-11-03' });
    expect(csvDate('03/04/2026', 'day-first')).toEqual({ ok: true, value: '2026-04-03' });
    expect(csvDate('31/02/2026', 'day-first')).toEqual({ ok: false, error: 'impossible-date' });
    expect(csvDate('soon', 'day-first')).toEqual({ ok: false, error: 'not-a-date' });
  });

  it('reads signs, brackets, dollars, commas and CR/DR to cents', () => {
    const cents = (t: string) => {
      const r = csvAmount(t);
      return r.ok ? r.value : r.error;
    };
    expect(cents('-45.20')).toBe(-4520);
    expect(cents('+1250.00')).toBe(125000);
    expect(cents('$1,234.56')).toBe(123456);
    expect(cents('(12.30)')).toBe(-1230);
    expect(cents('$-12.30')).toBe(-1230);
    expect(cents('59.00 DR')).toBe(-5900);
    expect(cents('12.40 CR')).toBe(1240);
    expect(cents('1.234')).toBe('too-many-decimals');
    expect(cents('ten')).toBe('not-an-amount');
  });
});

describe('reading CSV with a column map (spec 139c)', () => {
  it('no header, a signed amount and a balance', () => {
    const s = read('no-header-signed.csv', {
      skipRows: 0,
      dateColumn: 0,
      dateOrder: 'day-first',
      amount: { kind: 'signed', column: 1 },
      descriptionColumns: [2],
      balanceColumn: 3,
      bankIdColumn: null,
    });
    expect(s).toMatchObject({
      format: 'csv',
      accountLastFour: null,
      periodFrom: '2026-11-03',
      periodTo: '2026-11-10',
    });
    expect(s.lines.map((l) => [l.date, l.amount, l.description, l.balance])).toEqual([
      ['2026-11-03', -4520, 'EFTPOS PURCHASE TIMBER YARD', 419530],
      ['2026-11-05', 125000, 'TRANSFER FROM SMITH RENOV', 544530],
      ['2026-11-10', -950, 'ACCOUNT FEE', 543580],
    ]);
  });

  it('separate debit and credit columns, with a transaction id', () => {
    const s = read('split-debit-credit.csv', {
      skipRows: 1,
      dateColumn: 0,
      dateOrder: 'day-first',
      amount: { kind: 'split', outColumn: 2, inColumn: 3 },
      descriptionColumns: [1],
      balanceColumn: 4,
      bankIdColumn: 5,
    });
    expect(s.lines.map((l) => [l.amount, l.description, l.bankId])).toEqual([
      [418000, 'INVOICE 1061 "HARBOURVIEW"', 'T100'],
      [-330000, 'RENT MARSH PROPERTY GROUP', 'T101'],
      [-250, 'BANK FEE', 'T102'],
    ]);
  });

  it('names every row it cannot read, by its line, and still reads the rest', () => {
    const s = read('bad-rows.csv', {
      skipRows: 1,
      dateColumn: 0,
      dateOrder: 'day-first',
      amount: { kind: 'split', outColumn: 2, inColumn: 3 },
      descriptionColumns: [1],
      balanceColumn: null,
      bankIdColumn: null,
    });
    expect(s.rejected.map((r) => [r.line, r.reason])).toEqual([
      [2, 'impossible-date'],
      [3, 'not-a-date'],
      [4, 'two-amounts'],
      [5, 'zero-amount'],
    ]);
    expect(s.lines.map((l) => [l.line, l.amount])).toEqual([[6, -1000]]);
  });

  it('never throws, whatever the text', () => {
    const map: ColumnMap = {
      skipRows: 0,
      dateColumn: 3,
      dateOrder: 'day-first',
      amount: { kind: 'signed', column: 7 },
      descriptionColumns: [0, 9],
      balanceColumn: 2,
      bankIdColumn: 1,
    };
    for (const text of ['"', '"""', ',,,\n,,', '\r\r\n\n', 'a,"b\n', '﻿', 'x'.repeat(1000)]) {
      expect(() => readCsvWithMap(text, map)).not.toThrow();
    }
  });
});

describe('guessing the columns (spec 139c)', () => {
  it('finds the columns of each layout', () => {
    expect(guess('no-header-signed.csv')).toMatchObject({
      headers: null,
      map: {
        skipRows: 0,
        dateColumn: 0,
        amount: { kind: 'signed', column: 1 },
        descriptionColumns: [2],
      },
      dateOrderSure: false,
    });
    expect(guess('headers-day-month-name.csv')).toMatchObject({
      map: { skipRows: 1, dateColumn: 0, amount: { kind: 'signed', column: 1 }, balanceColumn: 6 },
      dateOrderSure: true,
    });
    expect(guess('split-debit-credit.csv')).toMatchObject({
      map: {
        skipRows: 1,
        amount: { kind: 'split', outColumn: 2, inColumn: 3 },
        descriptionColumns: [1],
        balanceColumn: 4,
        bankIdColumn: 5,
      },
      dateOrderSure: true,
    });
    expect(guess('year-first-cr-dr.csv')).toMatchObject({
      map: { dateOrder: 'year-first', amount: { kind: 'signed', column: 2 } },
      dateOrderSure: true,
    });
  });

  it('says when it cannot be sure of the date order', () => {
    expect(guess('ambiguous-dates.csv').dateOrderSure).toBe(false);
  });

  it('a guess reads the file it came from', () => {
    const g = guess('headers-day-month-name.csv');
    const s = readCsvWithMap(bankFixture('headers-day-month-name.csv'), g.map);
    expect(s.ok && s.value.lines.map((l) => l.amount)).toEqual([-12000, 88000]);
  });
});
