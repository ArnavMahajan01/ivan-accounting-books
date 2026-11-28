import { describe, expect, it } from 'vitest';
import { bankFixture } from '../../tests/fixtures/banks/fixtures';
import { readStatement } from './registry';

const read = (name: string) => {
  const result = readStatement(bankFixture(name));
  if (!result.ok) throw new Error(`${name}: ${result.error.code}`);
  return result.value;
};

describe('OFX from any bank (spec 139b)', () => {
  it('the SGML layout with Windows line endings, times and zones, a + amount and one decimal', () => {
    const s = read('sgml-crlf.ofx');
    expect(s).toMatchObject({
      accountLastFour: '5678',
      periodFrom: '2026-11-01',
      periodTo: '2026-11-23',
      closingBalance: { amount: 419530, date: '2026-11-23' },
    });
    expect(s.lines.map((l) => [l.date, l.amount, l.description, l.bankId])).toEqual([
      ['2026-11-03', -4520, 'EFTPOS PURCHASE TIMBER YARD', '2026110300001'],
      ['2026-11-05', 125000, 'TRANSFER FROM SMITH RENOV', '2026110500002'],
      ['2026-11-10', -950, 'ACCOUNT FEE', '2026111000003'],
    ]);
    expect(s.rejected).toEqual([]);
  });

  it('the XML layout with its headers, dashes in the account number, and &amp;', () => {
    const s = read('xml-header.qfx');
    expect(s.accountLastFour).toBe('6789');
    expect(s.lines.map((l) => [l.amount, l.description])).toEqual([
      [-12000, 'HARDWARE & TIMBER CO CARD 1234'],
      [88000, 'DEPOSIT ELLIS BATHROOMS'],
    ]);
  });

  it('a QBO file on one line, with a payee block', () => {
    const s = read('one-line.qbo');
    expect(s.accountLastFour).toBe('4321');
    expect(s.lines.map((l) => [l.date, l.amount, l.description])).toEqual([
      ['2026-11-01', 312, 'INTEREST'],
      ['2026-11-08', -6400, 'COASTAL FUELS'],
    ]);
  });

  it('a credit card in lower-case tags, a masked number, MEMO only, no FITID', () => {
    const s = read('credit-card-lower-case.ofx');
    expect(s.accountLastFour).toBe('4417');
    expect(s.lines.map((l) => [l.amount, l.description, l.bankId])).toEqual([
      [-31040, 'SOFTWARE SUBSCRIPTION', null],
      [50000, 'PAYMENT THANK YOU', null],
      [-1895, 'CAFÉ ON HARBOUR', null],
    ]);
    expect(s.closingBalance).toEqual({ amount: -82935, date: '2026-11-23' });
  });

  it('refuses two accounts in one file, so each is imported on its own', () => {
    expect(readStatement(bankFixture('two-accounts.ofx'))).toEqual({
      ok: false,
      error: { code: 'several-accounts' },
    });
  });
});
