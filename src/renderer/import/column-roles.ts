// The choice above each CSV column (spec 139e), and turning those choices into a column map and
// back. Pure, so the rules are tested apart from the screen.

import type { ColumnMap } from '@shared/column-map';

export const ROLES = [
  'ignore',
  'date',
  'description',
  'amount',
  'out',
  'in',
  'balance',
  'id',
] as const;
export type Role = (typeof ROLES)[number];

export const ROLE_WORDS: Record<Role, string> = {
  ignore: 'Ignore',
  date: 'Date',
  description: 'Description',
  amount: 'Amount (in and out)',
  out: 'Money out',
  in: 'Money in',
  balance: 'Balance',
  id: 'Transaction id',
};

export function rolesOf(map: ColumnMap | null, width: number): Role[] {
  const roles: Role[] = Array.from({ length: width }, () => 'ignore');
  if (map === null) return roles;
  const set = (c: number | null, role: Role) => {
    if (c !== null && c < width) roles[c] = role;
  };
  set(map.dateColumn, 'date');
  for (const c of map.descriptionColumns) set(c, 'description');
  if (map.amount.kind === 'signed') set(map.amount.column, 'amount');
  else {
    set(map.amount.outColumn, 'out');
    set(map.amount.inColumn, 'in');
  }
  set(map.balanceColumn, 'balance');
  set(map.bankIdColumn, 'id');
  return roles;
}

export type RolesProblem =
  'no-date' | 'two-dates' | 'no-description' | 'no-amount' | 'mixed-amounts';

export const PROBLEM_WORDS: Record<RolesProblem, string> = {
  'no-date': 'Choose the column with the date.',
  'two-dates': 'Only one column can be the date.',
  'no-description': 'Choose at least one column for the description.',
  'no-amount': 'Choose the amount column, or both Money out and Money in.',
  'mixed-amounts': 'Choose either one Amount column, or one Money out and one Money in column.',
};

export function mapOf(
  roles: readonly Role[],
  rest: Pick<ColumnMap, 'skipRows' | 'dateOrder'>,
): { ok: true; map: ColumnMap } | { ok: false; problem: RolesProblem } {
  const all = (role: Role) => roles.flatMap((r, c) => (r === role ? [c] : []));
  const dates = all('date');
  if (dates.length === 0) return { ok: false, problem: 'no-date' };
  if (dates.length > 1) return { ok: false, problem: 'two-dates' };
  const descriptions = all('description').slice(0, 5);
  if (descriptions.length === 0) return { ok: false, problem: 'no-description' };
  const [amount, ...moreAmounts] = all('amount');
  const outs = all('out');
  const ins = all('in');
  let amountMap: ColumnMap['amount'];
  if (amount !== undefined && moreAmounts.length === 0 && outs.length === 0 && ins.length === 0) {
    amountMap = { kind: 'signed', column: amount };
  } else if (amount === undefined && outs.length === 1 && ins.length === 1) {
    amountMap = { kind: 'split', outColumn: outs[0] ?? 0, inColumn: ins[0] ?? 0 };
  } else {
    return {
      ok: false,
      problem:
        amount === undefined && outs.length === 0 && ins.length === 0
          ? 'no-amount'
          : 'mixed-amounts',
    };
  }
  return {
    ok: true,
    map: {
      skipRows: rest.skipRows,
      dateColumn: dates[0] ?? 0,
      dateOrder: rest.dateOrder,
      amount: amountMap,
      descriptionColumns: descriptions,
      balanceColumn: all('balance')[0] ?? null,
      bankIdColumn: all('id')[0] ?? null,
    },
  };
}
