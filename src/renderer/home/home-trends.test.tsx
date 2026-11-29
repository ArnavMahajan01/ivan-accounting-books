import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { err, ok } from '@shared/result';
import { installBridge, settle } from '../test-bridge';
import { HomeTrends } from './HomeTrends';

afterEach(cleanup);

describe('Home’s charts (spec 140v)', () => {
  it('draws money in the bank and profit by month, with a table of the same figures', async () => {
    installBridge();
    render(<HomeTrends />);
    await settle();
    expect(screen.getByRole('heading', { name: 'FY 2026–27, month by month' })).toBeTruthy();
    const bank = screen.getByRole('figure', { name: 'Money in the bank' });
    const rows = within(bank).getAllByRole('row');
    expect(rows).toHaveLength(6);
    expect(rows.at(-1)?.textContent).toBe('Nov 2026$43,642.35');
    const profit = screen.getByRole('figure', { name: 'Profit by month' });
    expect(within(profit).getByRole('row', { name: /Sep 2026/ }).textContent).toContain(
      '-$1,200.00',
    );
    // One column per month, a loss drawn below the baseline.
    expect(profit.querySelectorAll('.trend__bar')).toHaveLength(5);
    expect(profit.querySelectorAll('.trend__bar--down')).toHaveLength(1);
  });

  it('draws nothing for books with no entries', async () => {
    installBridge({
      'home.getTrends': vi.fn(() => Promise.resolve(ok({ yearLabel: 'FY 2026–27', months: [] }))),
    });
    const { container } = render(<HomeTrends />);
    await settle();
    expect(container.textContent).toBe('');
  });

  it('says so if the charts cannot be read, without hiding Home', async () => {
    installBridge({
      'home.getTrends': vi.fn(() => Promise.resolve(err({ code: 'internal' as const }))),
    });
    render(<HomeTrends />);
    await settle();
    expect(screen.getByText(/The charts could not be drawn/)).toBeTruthy();
  });
});
