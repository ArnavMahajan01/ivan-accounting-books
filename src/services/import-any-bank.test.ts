import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { bankFixture } from '../../tests/fixtures/banks/fixtures';
import { parseCalendarDate } from '@shared/dates';
import { addBankAccount } from './add-bank-account';
import { bankAccountsSettings } from './bank-accounts-settings';
import { getTrialBalance } from './get-trial-balance';
import { commitImport, previewImport } from './import-file';
import { buildSampleBooks } from './sample/build-sample-books';
import { createTestContext } from './test-context';

let ctx: ReturnType<typeof createTestContext>;
beforeEach(() => {
  ctx = createTestContext();
  const today = parseCalendarDate('2026-11-23', 'YYYY-MM-DD');
  if (!today.ok) throw new Error('date');
  buildSampleBooks({ db: ctx.db }, today.value);
});
afterEach(() => {
  ctx.close();
});

describe('a statement file from another bank (spec 139b)', () => {
  it('imports into a bank account at that bank, like a Westpac file, and twice adds nothing', () => {
    const free = bankAccountsSettings(ctx).freeLedgers[0];
    if (free === undefined) throw new Error('no free asset account in the sample chart');
    expect(
      addBankAccount(ctx, {
        name: 'Everyday',
        bank: 'CommBank',
        lastFour: '5678',
        ledgerAccountId: free.id,
      }).ok,
    ).toBe(true);
    const text = bankFixture('sgml-crlf.ofx');
    const preview = previewImport(ctx, { fileName: 'statement.ofx', text });
    if (!preview.ok) throw new Error(JSON.stringify(preview.error));
    const saved = commitImport(ctx, preview.value);
    expect(saved.ok && saved.value.added).toBe(3);
    const again = previewImport(ctx, { fileName: 'statement.ofx', text });
    if (!again.ok) throw new Error('refused');
    expect(commitImport(ctx, again.value)).toEqual({ ok: false, error: 'nothing-new' });
    const tb = getTrialBalance(ctx, { from: null, to: null });
    expect(tb.ok && tb.value.balanced).toBe(true);
  });
});
