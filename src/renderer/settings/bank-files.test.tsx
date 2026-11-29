import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { parseCalendarDate } from '@shared/dates';
import { BooksStateProvider } from '../books-state';
import { SettingsPage } from '../pages/SettingsPage';
import { installBridge, settle } from '../test-bridge';
import { BANK_FILES, bankFilesHref, isBankFilesHash } from './bank-files';

afterEach(() => {
  cleanup();
  window.location.hash = '';
});

async function show() {
  render(
    <BooksStateProvider>
      <SettingsPage />
    </BooksStateProvider>,
  );
  await settle();
}

describe('the banks (spec 140t)', () => {
  it('each has steps, a format the app reads, Do and Watch out, a source and a checked date', () => {
    expect(BANK_FILES.map((b) => b.name)).toContain('CommBank');
    for (const bank of BANK_FILES) {
      expect(bank.steps.length).toBeGreaterThan(0);
      expect(['OFX', 'CSV']).toContain(bank.best);
      expect(bank.doLines.length + bank.watchLines.length).toBeGreaterThan(0);
      expect(bank.source.url.startsWith('https://')).toBe(true);
      expect(parseCalendarDate(bank.checkedOn, 'YYYY-MM-DD').ok).toBe(true);
    }
    expect(new Set(BANK_FILES.map((b) => b.id)).size).toBe(BANK_FILES.length);
  });

  it('CommBank says CSV, because the new NetBank has no OFX', () => {
    const commbank = BANK_FILES.find((b) => b.id === 'commbank');
    expect(commbank?.best).toBe('CSV');
    expect(commbank?.watchLines.join(' ')).toContain('removed OFX');
  });

  it('is at #/settings/bank-files', () => {
    expect(bankFilesHref()).toBe('#/settings/bank-files');
    expect(isBankFilesHash('#/settings/bank-files')).toBe(true);
    expect(isBankFilesHash('#/settings')).toBe(false);
    expect(isBankFilesHash('#/settings/privacy')).toBe(false);
  });
});

describe('Settings, Bank statement files (spec 140t)', () => {
  it('the card opens the page', async () => {
    installBridge();
    await show();
    const card = screen.getByRole('region', { name: 'Bank statement files' });
    await userEvent.click(within(card).getByRole('button', { name: 'Show how, bank by bank' }));
    expect(window.location.hash).toBe('#/settings/bank-files');
    await settle();
    expect(screen.getByRole('heading', { level: 1, name: 'Bank statement files' })).toBeTruthy();
  });

  it('shows the rules for every bank, one bank at a time, and goes back', async () => {
    const api = installBridge();
    window.location.hash = '#/settings/bank-files';
    await show();
    expect(screen.getByRole('region', { name: 'For every bank' }).textContent).toContain(
      'Do not open the file in Excel or Numbers',
    );
    const banks = screen.getByRole('navigation', { name: 'Banks' });
    expect(
      within(banks).getByRole('button', { name: 'Westpac' }).getAttribute('aria-current'),
    ).toBe('true');
    expect(screen.getByRole('region', { name: 'Westpac' }).textContent).toContain('Choose OFX');

    await userEvent.click(within(banks).getByRole('button', { name: 'CommBank' }));
    const panel = screen.getByRole('region', { name: 'CommBank' });
    expect(panel.textContent).toContain('Choose CSV');
    expect(panel.textContent).toContain('Checked on 29/11/2026');
    expect(screen.queryByRole('region', { name: 'Westpac' })).toBeNull();
    await userEvent.click(within(panel).getByRole('button', { name: /^Copy link: CommBank/ }));
    expect(api['app.copyText']).toHaveBeenCalledWith({
      text: 'https://www.commbank.com.au/digital-banking/new-netbank/feature-changes.html',
    });

    await userEvent.click(within(banks).getByRole('button', { name: 'Another bank' }));
    expect(screen.getByRole('region', { name: 'Another bank' }).textContent).toContain(
      'look for Export or Download',
    );

    await userEvent.click(screen.getByRole('button', { name: 'Back to Settings' }));
    expect(window.location.hash).toBe('#/settings');
  });
});
