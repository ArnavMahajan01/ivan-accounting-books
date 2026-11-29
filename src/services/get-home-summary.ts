// Home's four numbers and its to-do list (specs 048 and 049): bank balance, lines to review, GST
// owing for the BAS period in progress, and profit for the financial year so far. All are worked
// out from the journal lines each time, as at today, and never stored.

import { sumGstInRange, sumLinesByAccount } from '@data/balance-queries';
import { listAccounts } from '@data/account-repository';
import { countWaiting } from '@data/accountant-change-repository';
import { listBankAccounts } from '@data/bank-account-repository';
import { lastReconciledDate } from '@data/reconcile-repository';
import { latestBatchForAccount } from '@data/statement-repository';
import { getBusiness } from '@data/business-repository';
import { countEntriesOnOrBefore, countJournalEntries } from '@data/journal-queries';
import { summariseLinesToReview } from '@data/statement-repository';
import { isUpToDate, nextSteps, type NextStepId } from '@domain/next-steps';
import { invoicesView } from './invoices-view';
import { basDueDate, basPeriodOf, financialYearOf } from '@domain/periods';
import { addDays, compareDates } from '@shared/dates';
import { addCents, asCents, negateCents, ZERO_CENTS } from '@shared/money';
import type { HomeSummary } from '@shared/views';
import { checkBooks } from './check-books';
import { lastBackupAt } from './backup-record';
import type { TodayContext } from './context';

/**
 * The jobs the app can do today. Home shows only these. Each folder that builds a feature adds its
 * job here: review (folder 06), reconcile (07), BAS (08), accountant changes (09), back up (11).
 */
const DAY_MS = 24 * 60 * 60 * 1000;

export const AVAILABLE_NEXT_STEPS: ReadonlySet<NextStepId> = new Set<NextStepId>([
  'review-lines',
  'reconcile',
  'accountant-changes',
  'back-up',
  'bas-due',
  'invoices-overdue',
]);

/**
 * The ledger accounts of his active bank accounts that hold money (an asset), not a credit card's,
 * whose balance is what he owes (spec 140g). Home's bank balance and its chart use these.
 */
export function moneyInBankAccountIds(ctx: TodayContext): readonly string[] {
  const assetIds = new Set(
    listAccounts(ctx.db)
      .filter((a) => a.type === 'asset')
      .map((a) => a.id as string),
  );
  return listBankAccounts(ctx.db)
    .filter((b) => b.active && assetIds.has(b.ledgerAccountId))
    .map((b) => b.ledgerAccountId);
}

export function getHomeSummary(ctx: TodayContext): HomeSummary {
  const today = ctx.clock.today();
  const business = getBusiness(ctx.db);
  const year = financialYearOf(today);
  const period = basPeriodOf(today, business?.basFrequency ?? 'quarterly');

  const totals = new Map(
    sumLinesByAccount(ctx.db, { from: null, to: today }).map((t) => [
      t.accountId as string,
      t.total,
    ]),
  );
  const banks = listBankAccounts(ctx.db).filter((b) => b.active);
  // Money in the bank only: a credit card's balance is what he owes, not money he has (spec 140g).
  const bankOnly = moneyInBankAccountIds(ctx);
  const bankBalance = bankOnly.reduce(
    (sum, id) => addCents(sum, totals.get(id) ?? ZERO_CENTS),
    ZERO_CENTS,
  );

  // Profit for the year so far: income less expenses, from the first of July to today.
  const inYear = new Map(
    sumLinesByAccount(ctx.db, { from: year.start, to: today }).map((t) => [
      t.accountId as string,
      t.total,
    ]),
  );
  let incomeAndExpenses = ZERO_CENTS;
  for (const account of listAccounts(ctx.db)) {
    if (account.type === 'income' || account.type === 'expense') {
      incomeAndExpenses = addCents(incomeAndExpenses, inYear.get(account.id) ?? ZERO_CENTS);
    }
  }

  // GST owing for the period in progress: the GST on its entries, collected less paid. The GST on
  // a line has the sign of its amount, so a sale's is negative and the total is negated.
  const periodEnd = compareDates(period.end, today) < 0 ? period.end : today;
  const gstTotal = sumGstInRange(ctx.db, period.start, periodEnd);

  const toReview = summariseLinesToReview(ctx.db);

  // A bank account whose last statement is newer than its last reconciliation (spec 140a).
  const unreconciled = banks.flatMap((b) => {
    const closing = latestBatchForAccount(ctx.db, b.id)?.closingBalance ?? null;
    if (closing === null) return [];
    const reconciled = lastReconciledDate(ctx.db, b.id);
    if (reconciled !== null && compareDates(reconciled, closing.date) >= 0) return [];
    return [{ accountName: b.name, statementDate: closing.date, statementBalance: closing.amount }];
  });

  // The last BAS period that has ended and is not locked yet: its BAS is the job (spec 140a).
  const frequency = business?.basFrequency ?? 'quarterly';
  const ended = basPeriodOf(addDays(period.start, -1), frequency);
  const lockDate = business?.lockDate ?? null;
  const basOpen =
    business !== null &&
    (lockDate === null || compareDates(lockDate, ended.end) < 0) &&
    countEntriesOnOrBefore(ctx.db, ended.end) > 0;

  const waiting = countWaiting(ctx.db);
  const steps = nextSteps({
    today,
    // Accountant changes is a job only while some wait, so books that never share see no extra row.
    available: new Set(
      [...AVAILABLE_NEXT_STEPS].filter((id) => id !== 'accountant-changes' || waiting > 0),
    ),
    linesToReview: toReview.count,
    oldestLineToReview: toReview.oldest,
    unreconciled,
    daysSinceBackup: (() => {
      const last = lastBackupAt(ctx);
      return last === null
        ? null
        : Math.max(0, Math.floor((Date.parse(ctx.clock.now()) - Date.parse(last)) / DAY_MS));
    })(),
    basPeriod: basOpen ? { label: ended.label, dueDate: basDueDate(ended), ended: true } : null,
    accountantChangesWaiting: waiting,
    overdueInvoices: invoicesView(ctx).overdue,
  });

  return {
    brandNew: countJournalEntries(ctx.db) === 0,
    bank: { balance: bankBalance, accountCount: bankOnly.length },
    linesToReview: toReview,
    gst: {
      owing: negateCents(asCents(gstTotal)),
      periodLabel: period.label,
      periodEnd: period.end,
    },
    profit: { amount: negateCents(incomeAndExpenses), yearLabel: year.label, from: year.start },
    nextSteps: steps,
    upToDate: isUpToDate(steps),
    warnings: checkBooks({ db: ctx.db }).problems,
  };
}
