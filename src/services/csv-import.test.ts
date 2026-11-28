import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { bankFixture } from '../../tests/fixtures/banks/fixtures';
import { listAudit } from '@data/audit-repository';
import { listBankAccounts } from '@data/bank-account-repository';
import { splitCsv, type ColumnMap } from '@import/index';
import { parseCalendarDate } from '@shared/dates';
import { rememberColumnMap, savedMapFor } from './column-maps';
import { getTrialBalance } from './get-trial-balance';
import { commitImport, previewCsvImport } from './import-file';
import { buildSampleBooks } from './sample/build-sample-books';
import { createTestContext } from './test-context';

let ctx: ReturnType<typeof createTestContext>;
let accountId: string;
beforeEach(() => {
  ctx = createTestContext();
  const today = parseCalendarDate('2026-11-23', 'YYYY-MM-DD');
  if (!today.ok) throw new Error('date');
  buildSampleBooks({ db: ctx.db }, today.value);
  const account = listBankAccounts(ctx.db)[0];
  if (account === undefined) throw new Error('no bank account');
  accountId = account.id;
});
afterEach(() => {
  ctx.close();
});

const split: ColumnMap = {
  skipRows: 1,
  dateColumn: 0,
  dateOrder: 'day-first',
  amount: { kind: 'split', outColumn: 2, inColumn: 3 },
  descriptionColumns: [1],
  balanceColumn: 4,
  bankIdColumn: 5,
};
const text = bankFixture('split-debit-credit.csv');

describe('importing a CSV into the account he chose (spec 139d)', () => {
  it('previews and imports like any statement file, and the same file twice adds nothing', () => {
    const preview = previewCsvImport(ctx, {
      fileName: 'export.csv',
      text,
      bankAccountId: accountId,
      map: split,
    });
    if (!preview.ok) throw new Error(preview.error.reason);
    expect(preview.value.statement.format).toBe('csv');
    const saved = commitImport(ctx, preview.value);
    expect(saved.ok && saved.value.added).toBe(3);
    const again = previewCsvImport(ctx, {
      fileName: 'export.csv',
      text,
      bankAccountId: accountId,
      map: split,
    });
    if (!again.ok) throw new Error('refused');
    expect(commitImport(ctx, again.value)).toEqual({ ok: false, error: 'nothing-new' });
    const tb = getTrialBalance(ctx, { from: null, to: null });
    expect(tb.ok && tb.value.balanced).toBe(true);
  });

  it('refuses an account that is not there, or is not in use', () => {
    expect(
      previewCsvImport(ctx, { fileName: 'x.csv', text, bankAccountId: 'bnk_none', map: split }),
    ).toEqual({ ok: false, error: { reason: 'unknown-account', lastFour: null } });
  });
});

describe('saved column maps (spec 139d)', () => {
  it('uses the map again for a file with the same header, with an audit row', () => {
    const rows = splitCsv(text);
    expect(savedMapFor(ctx, accountId, rows)).toBeNull();
    rememberColumnMap(ctx, accountId, split, rows);
    expect(savedMapFor(ctx, accountId, rows)).toEqual(split);
    expect(listAudit(ctx.db).filter((a) => a.kind === 'column-map.save')).toHaveLength(1);
    // Saving the same map again writes nothing new.
    rememberColumnMap(ctx, accountId, split, rows);
    expect(listAudit(ctx.db).filter((a) => a.kind === 'column-map.save')).toHaveLength(1);
  });

  it('asks again when the columns changed', () => {
    rememberColumnMap(ctx, accountId, split, splitCsv(text));
    const changed = splitCsv(text.replace('Debit Amount,Credit Amount', 'Money Out,Money In'));
    expect(savedMapFor(ctx, accountId, changed)).toBeNull();
  });
});
