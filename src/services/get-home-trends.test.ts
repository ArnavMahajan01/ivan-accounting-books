import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { parseCalendarDate, type CalendarDate } from '@shared/dates';
import { getHomeSummary } from './get-home-summary';
import { getHomeTrends } from './get-home-trends';
import { buildSampleBooks } from './sample/build-sample-books';
import { createTestContext } from './test-context';

const day = (text: string): CalendarDate => {
  const parsed = parseCalendarDate(text, 'YYYY-MM-DD');
  if (!parsed.ok) throw new Error(`bad date ${text}`);
  return parsed.value;
};

let ctx: ReturnType<typeof createTestContext>;
afterEach(() => {
  ctx.close();
});

describe('getHomeTrends (spec 140v)', () => {
  beforeEach(() => {
    ctx = createTestContext();
    buildSampleBooks(ctx, day('2026-11-23'));
  });

  it('has each month of the year so far, the last one ending today', () => {
    const trends = getHomeTrends(ctx);
    expect(trends.yearLabel).toBe('FY 2026–27');
    expect(trends.months.map((m) => m.label)).toEqual([
      'Jul 2026',
      'Aug 2026',
      'Sep 2026',
      'Oct 2026',
      'Nov 2026',
    ]);
    expect(trends.months.at(-1)?.to).toBe(ctx.clock.today());
  });

  it('agrees with Home: the last bank balance, and the months adding up to the year’s profit', () => {
    const trends = getHomeTrends(ctx);
    const home = getHomeSummary(ctx);
    expect(trends.months.at(-1)?.bankBalance).toBe(home.bank.balance);
    expect(trends.months.reduce((sum, m) => sum + m.profit, 0)).toBe(home.profit.amount);
  });
});

describe('getHomeTrends on new books', () => {
  it('has no months to draw', () => {
    ctx = createTestContext();
    expect(getHomeTrends(ctx).months).toEqual([]);
  });
});
