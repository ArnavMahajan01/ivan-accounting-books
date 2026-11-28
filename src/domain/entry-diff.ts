// What changed when a posted entry was corrected, in plain words, for the history panel. The audit
// log keeps the whole entry before and after, and this reads the difference between them.

import { formatDateAU } from '@shared/dates';
import { asCents, formatCents, sumCents, ZERO_CENTS, type Cents } from '@shared/money';
import type { JournalEntry } from './journal';

export interface NameLookup {
  account(id: string): string;
  payee(id: string): string;
}

/** What moved: the debits, which equal the credits. */
function total(entry: JournalEntry): Cents {
  return sumCents(entry.lines.filter((l) => l.amount > 0).map((l) => l.amount));
}

/** Each account's total on an entry, in the order the accounts first appear. */
function byAccount(entry: JournalEntry, skip: string | null): Map<string, number> {
  const totals = new Map<string, number>();
  for (const l of entry.lines) {
    if (l.accountId === skip) continue;
    totals.set(l.accountId, (totals.get(l.accountId) ?? 0) + l.amount);
  }
  return totals;
}

/** The GST on an entry, as a positive amount, whichever way it went. */
function gstOn(entry: JournalEntry, gstAccountId: string | null): Cents {
  if (gstAccountId === null) return ZERO_CENTS;
  const lines = entry.lines.filter((l) => l.accountId === gstAccountId).map((l) => l.amount);
  return asCents(Math.abs(sumCents(lines)));
}

const firstPayee = (entry: JournalEntry): string | null =>
  entry.lines.find((l) => l.payeeId !== null)?.payeeId ?? null;

/**
 * One short sentence per thing that changed. An empty list means nothing a person would notice.
 *
 * Lines are compared by account, not by position: a change rebuilds the entry, which can add or drop
 * its GST line and put the lines in another order (spec 140e). The GST account, when given, is
 * described on its own, so "Account changed from X to Y" is said even when the GST changed too.
 */
export function describeEntryChange(
  before: JournalEntry,
  after: JournalEntry,
  names: NameLookup,
  gstAccountId: string | null = null,
): string[] {
  const changes: string[] = [];
  if (before.date !== after.date) {
    changes.push(`Date changed from ${formatDateAU(before.date)} to ${formatDateAU(after.date)}`);
  }
  if (before.memo !== after.memo) {
    changes.push(`Description changed from “${before.memo}” to “${after.memo}”`);
  }

  const was = byAccount(before, gstAccountId);
  const now = byAccount(after, gstAccountId);
  const left = [...was.keys()].filter((id) => !now.has(id));
  const arrived = [...now.keys()].filter((id) => !was.has(id));
  if (
    left.length === 1 &&
    arrived.length === 1 &&
    left[0] !== undefined &&
    arrived[0] !== undefined
  ) {
    changes.push(`Account changed from ${names.account(left[0])} to ${names.account(arrived[0])}`);
  } else {
    for (const id of left) changes.push(`${names.account(id)} removed`);
    for (const id of arrived) changes.push(`${names.account(id)} added`);
  }
  // An account on both, with a different amount (a split changed, say), when the total did not move.
  const totalWas = total(before);
  const totalNow = total(after);
  if (totalWas === totalNow) {
    for (const [id, amount] of was) {
      const next = now.get(id);
      if (next !== undefined && next !== amount) {
        changes.push(
          `${names.account(id)} changed from ${formatCents(asCents(Math.abs(amount)))} to ${formatCents(asCents(Math.abs(next)))}`,
        );
      }
    }
  }

  const gstWas = gstOn(before, gstAccountId);
  const gstNow = gstOn(after, gstAccountId);
  if (gstWas !== gstNow) {
    changes.push(`GST changed from ${formatCents(gstWas)} to ${formatCents(gstNow)}`);
  }

  const payeeWas = firstPayee(before);
  const payeeNow = firstPayee(after);
  if (payeeWas !== payeeNow) {
    const from = payeeWas === null ? 'no one' : names.payee(payeeWas);
    const to = payeeNow === null ? 'no one' : names.payee(payeeNow);
    changes.push(`Payee changed from ${from} to ${to}`);
  }

  if (totalWas !== totalNow) {
    changes.push(`Total changed from ${formatCents(totalWas)} to ${formatCents(totalNow)}`);
  }
  return changes;
}
