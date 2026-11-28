import { describe, expect, it } from 'vitest';
import type { ColumnMap } from '@shared/column-map';
import { mapOf, rolesOf } from './column-roles';

const map: ColumnMap = {
  skipRows: 1,
  dateColumn: 0,
  dateOrder: 'day-first',
  amount: { kind: 'split', outColumn: 2, inColumn: 3 },
  descriptionColumns: [1],
  balanceColumn: 4,
  bankIdColumn: null,
};

describe('the column choices (spec 139e)', () => {
  it('turn a map into a choice per column and back', () => {
    const roles = rolesOf(map, 6);
    expect(roles).toEqual(['date', 'description', 'out', 'in', 'balance', 'ignore']);
    expect(mapOf(roles, { skipRows: 1, dateOrder: 'day-first' })).toEqual({ ok: true, map });
  });

  it('say what is missing or mixed', () => {
    const rest = { skipRows: 0, dateOrder: 'day-first' } as const;
    expect(mapOf(['ignore', 'description', 'amount'], rest)).toEqual({
      ok: false,
      problem: 'no-date',
    });
    expect(mapOf(['date', 'date', 'amount', 'description'], rest)).toEqual({
      ok: false,
      problem: 'two-dates',
    });
    expect(mapOf(['date', 'amount'], rest)).toEqual({ ok: false, problem: 'no-description' });
    expect(mapOf(['date', 'description'], rest)).toEqual({ ok: false, problem: 'no-amount' });
    expect(mapOf(['date', 'description', 'amount', 'out'], rest)).toEqual({
      ok: false,
      problem: 'mixed-amounts',
    });
    expect(mapOf(['date', 'description', 'out'], rest)).toEqual({
      ok: false,
      problem: 'mixed-amounts',
    });
  });
});
