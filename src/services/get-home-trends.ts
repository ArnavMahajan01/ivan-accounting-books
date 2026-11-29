// Home's charts (spec 140v): money in the bank at the end of each month of the financial year so
// far, and each month's profit. Worked out from the journal lines each time, as Home's numbers are,
// so the last month ends today and matches Home's bank balance.

import { listAccounts } from '@data/account-repository';
import { sumLinesByAccount } from '@data/balance-queries';
import { countJournalEntries } from '@data/journal-queries';
import { financialYearOf } from '@domain/periods';
import { monthsOf } from '@domain/report-periods';
import { addCents, negateCents, ZERO_CENTS, type Cents } from '@shared/money';
import type { HomeTrends } from '@shared/views';
import type { TodayContext } from './context';
import { moneyInBankAccountIds } from './get-home-summary';

export function getHomeTrends(ctx: TodayContext): HomeTrends {
  const today = ctx.clock.today();
  const year = financialYearOf(today);
  if (countJournalEntries(ctx.db) === 0) return { yearLabel: year.label, months: [] };

  const bankIds = new Set(moneyInBankAccountIds(ctx));
  const profitIds = new Set(
    listAccounts(ctx.db)
      .filter((a) => a.type === 'income' || a.type === 'expense')
      .map((a) => a.id as string),
  );
  const total = (rows: ReturnType<typeof sumLinesByAccount>, ids: ReadonlySet<string>): Cents =>
    rows.reduce((sum, r) => (ids.has(r.accountId) ? addCents(sum, r.total) : sum), ZERO_CENTS);

  const months = monthsOf({ from: year.start, to: today, label: year.label }).map((month) => ({
    label: month.label,
    from: month.from,
    to: month.to,
    bankBalance: total(sumLinesByAccount(ctx.db, { from: null, to: month.to }), bankIds),
    // Income is a credit (negative) and expenses a debit, so their sum negated is the profit.
    profit: negateCents(
      total(sumLinesByAccount(ctx.db, { from: month.from, to: month.to }), profitIds),
    ),
  }));
  return { yearLabel: year.label, months };
}
