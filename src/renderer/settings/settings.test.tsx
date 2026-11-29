import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, onTestFinished, vi } from 'vitest';
import { ok } from '@shared/result';
import { BooksStateProvider } from '../books-state';
import { SettingsPage } from '../pages/SettingsPage';
import {
  BACKUP_STATUS,
  BANK_SETTINGS,
  installBridge,
  RECOVERY_KEY,
  SAMPLE_STATE,
  settle,
} from '../test-bridge';
import { attentionSentence } from '../pages/SettingsPage';

afterEach(cleanup);

async function show() {
  render(
    <BooksStateProvider>
      <SettingsPage />
    </BooksStateProvider>,
  );
  await settle();
}

describe('Settings, Business: new books (spec 140b)', () => {
  it('offers to set the business up, and saves it through business.setUp', async () => {
    const api = installBridge({ 'business.get': vi.fn(() => Promise.resolve(ok(null))) });
    await show();
    const card = screen.getByRole('region', { name: 'Business' });
    expect(card.textContent).toContain('Not set up yet.');
    await userEvent.click(within(card).getByRole('button', { name: 'Set up your business…' }));
    const sheet = screen.getByRole('dialog', { name: 'Set up your business' });
    await userEvent.type(within(sheet).getByRole('textbox', { name: 'Business name' }), 'Test Co');
    await userEvent.type(within(sheet).getByRole('textbox', { name: 'ABN' }), '51 824 753 556');
    await userEvent.click(within(sheet).getByRole('button', { name: 'Save' }));
    await settle();
    expect(api['business.setUp']).toHaveBeenCalledWith({
      name: 'Test Co',
      abn: '51 824 753 556',
      gstBasis: 'cash',
      basFrequency: 'quarterly',
    });
    expect(api['business.change']).not.toHaveBeenCalled();
  });
});

describe('Settings, Business (spec 132)', () => {
  it('shows the business in two lines', async () => {
    installBridge();
    await show();
    const card = screen.getByRole('region', { name: 'Business' });
    expect(card.textContent).toContain('Harbour Lane Joinery Pty Ltd · ABN 51 824 753 556');
    expect(card.textContent).toContain('GST on a cash basis · BAS quarterly · Year from 1 July');
  });

  it('warns before the basis or frequency changes, then saves', async () => {
    const api = installBridge();
    await show();
    await userEvent.click(screen.getByRole('button', { name: 'Change…' }));
    const sheet = screen.getByRole('dialog', { name: 'Business' });
    expect(within(sheet).queryByText(/worked out the new way/)).toBeNull();
    await userEvent.click(within(sheet).getByRole('radio', { name: 'Monthly' }));
    expect(within(sheet).getByText(/worked out the new way/)).toBeTruthy();
    await userEvent.click(within(sheet).getByRole('button', { name: 'Save' }));
    await settle();
    expect(api['business.change']).toHaveBeenCalledWith(
      expect.objectContaining({ basFrequency: 'monthly', abn: '51 824 753 556' }),
    );
    expect(screen.getByText('Saved.')).toBeTruthy();
    // The sidebar's business name is asked for again.
    expect(api['app.getBooksState']).toHaveBeenCalledTimes(2);
  });

  it('says why it was not saved', async () => {
    installBridge({
      'business.change': vi.fn(() =>
        Promise.resolve(ok({ kind: 'refused' as const, reason: 'bad-abn' as const })),
      ),
    });
    await show();
    await userEvent.click(screen.getByRole('button', { name: 'Change…' }));
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    await settle();
    expect(screen.getByRole('alert').textContent).toBe(
      'That ABN is not a real one. Check its 11 digits.',
    );
  });
});

describe('Settings, status cards (spec 133)', () => {
  it('says what needs attention, and puts those cards first', async () => {
    // The sample backup is from 21/11/2026. Pin today to two days later, so the backup is not
    // yet overdue whatever the real date is (it was, from 29/11/2026).
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-11-23T00:00:00.000Z'));
    onTestFinished(() => {
      vi.useRealTimers();
    });
    installBridge({
      'bankAccounts.settings': vi.fn(() => Promise.resolve(ok({ ...BANK_SETTINGS, accounts: [] }))),
    });
    await show();
    expect(screen.getByRole('status').textContent).toContain('No bank accounts are set up.');
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(headings[0]).toBe('Bank accounts');
  });

  it('joins several problems in a sentence', () => {
    expect(attentionSentence(['google is not connected', 'no bank accounts are set up'])).toBe(
      'Google is not connected and no bank accounts are set up.',
    );
  });

  it('adds a bank account with its bank and last four digits', async () => {
    const api = installBridge();
    await show();
    const card = screen.getByRole('region', { name: 'Bank accounts' });
    expect(card.textContent).toContain('Business One ··4821 · Westpac');
    await userEvent.click(within(card).getByRole('button', { name: 'Add bank account…' }));
    const sheet = screen.getByRole('dialog', { name: 'Add a bank account' });
    await userEvent.type(within(sheet).getByRole('textbox', { name: 'Name' }), 'Card');
    await userEvent.type(within(sheet).getByRole('combobox', { name: 'Bank' }), 'CommBank');
    await userEvent.type(
      within(sheet).getByRole('textbox', { name: 'Last four digits of the account number' }),
      '1234',
    );
    // Spec 140g: a new ledger account is offered first; an existing one can still be chosen.
    const keptIn = within(sheet).getByRole('combobox', { name: 'Its balance is kept in' });
    expect((keptIn as HTMLSelectElement).value).toBe('new-bank');
    expect(within(keptIn).queryByRole('option', { name: '2000 Business credit card' })).toBeNull();
    await userEvent.selectOptions(keptIn, 'acc_savings');
    await userEvent.click(within(sheet).getByRole('button', { name: 'Add' }));
    await settle();
    expect(api['bankAccounts.add']).toHaveBeenCalledWith({
      name: 'Card',
      bank: 'CommBank',
      lastFour: '1234',
      ledgerAccountId: 'acc_savings',
    });
    expect(api['bankAccounts.settings']).toHaveBeenCalledTimes(2);
  });

  it('adds a credit card, its balance in a liability or a new account (spec 140g)', async () => {
    const api = installBridge();
    await show();
    const card = screen.getByRole('region', { name: 'Bank accounts' });
    await userEvent.click(within(card).getByRole('button', { name: 'Add bank account…' }));
    await userEvent.click(screen.getByRole('radio', { name: 'A credit card' }));
    const sheet = screen.getByRole('dialog', { name: 'Add a credit card' });
    await userEvent.type(within(sheet).getByRole('textbox', { name: 'Name' }), 'Visa');
    await userEvent.type(within(sheet).getByRole('combobox', { name: 'Bank' }), 'NAB');
    await userEvent.type(
      within(sheet).getByRole('textbox', { name: 'Last four digits of the card number' }),
      '9012',
    );
    const keptIn = within(sheet).getByRole('combobox', { name: 'Its balance is kept in' });
    expect(within(keptIn).getByRole('option', { name: '2000 Business credit card' })).toBeTruthy();
    expect(
      within(keptIn).queryByRole('option', { name: '1010 Business savings account' }),
    ).toBeNull();
    await userEvent.click(within(sheet).getByRole('button', { name: 'Add' }));
    await settle();
    expect(api['bankAccounts.add']).toHaveBeenCalledWith({
      name: 'Visa',
      bank: 'NAB',
      lastFour: '9012',
      ledgerAccountId: 'new-card',
    });
  });

  it('asks before it stops using a bank account', async () => {
    const api = installBridge();
    await show();
    await userEvent.click(screen.getByRole('button', { name: 'Stop using Business One' }));
    expect(api['bankAccounts.stop']).not.toHaveBeenCalled();
    await userEvent.click(
      within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Stop using' }),
    );
    await settle();
    expect(api['bankAccounts.stop']).toHaveBeenCalledWith({ id: 'bnk_one' });
  });

  it('changes the appearance at once', async () => {
    const api = installBridge();
    await show();
    await userEvent.click(screen.getByRole('radio', { name: 'Dark' }));
    await settle();
    expect(api['appearance.set']).toHaveBeenCalledWith({ appearance: 'dark' });
    expect(screen.getByRole<HTMLInputElement>('radio', { name: 'Dark' }).checked).toBe(true);
    expect(document.documentElement.dataset.theme).toBe('dark');
    await userEvent.click(screen.getByRole('radio', { name: 'Same as Mac' }));
    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it('shows the books folder in Finder', async () => {
    const api = installBridge();
    await show();
    await userEvent.click(screen.getByRole('button', { name: 'Show in Finder' }));
    expect(api['app.showBooksFolder']).toHaveBeenCalled();
  });
});

describe('Settings, Backups (specs 136 to 138)', () => {
  it('says backups are off, and turning on shows the recovery key to write down', async () => {
    const api = installBridge({
      'backup.status': vi.fn(() =>
        Promise.resolve(
          ok({ folderName: 'Backup', daily: false, lastBackupAt: null, keyReady: false }),
        ),
      ),
    });
    await show();
    expect(screen.getAllByRole('status')[0]?.textContent).toContain('Backups are off');
    const card = screen.getByRole('region', { name: 'Backups' });
    expect(card.textContent).toContain('There is no backup yet.');
    await userEvent.click(within(card).getByRole('button', { name: 'Turn on backups' }));
    await settle();
    expect(api['backup.turnOn']).toHaveBeenCalled();
    const sheet = screen.getByRole('alertdialog', { name: 'Write down your recovery key' });
    expect(within(sheet).getByLabelText('Recovery key').textContent).toBe(RECOVERY_KEY);
    const done = within(sheet).getByRole('button', { name: 'Done' });
    expect((done as HTMLButtonElement).disabled).toBe(true);
    await userEvent.click(
      within(sheet).getByRole('checkbox', { name: 'I have written down the recovery key' }),
    );
    expect((done as HTMLButtonElement).disabled).toBe(false);
  });

  it('backs up now, and shows when the last backup was', async () => {
    const api = installBridge();
    await show();
    const card = screen.getByRole('region', { name: 'Backups' });
    expect(card.textContent).toContain('On · To: Backup · Encrypted');
    expect(card.textContent).toContain('Last backup:');
    await userEvent.click(within(card).getByRole('button', { name: 'Back up now' }));
    await settle();
    expect(api['backup.now']).toHaveBeenCalled();
    expect(within(card).getByText('Backed up.')).toBeTruthy();
  });

  it('restores only after the warning, then says what it did', async () => {
    const api = installBridge();
    await show();
    await userEvent.click(screen.getByRole('button', { name: 'Restore from a backup…' }));
    await settle();
    const sheet = screen.getByRole('alertdialog', { name: 'Restore from a backup?' });
    expect(sheet.textContent).toContain(
      'Anything entered after that backup was made will be gone.',
    );
    expect(api['backup.restore']).not.toHaveBeenCalled();
    await userEvent.click(within(sheet).getByRole('button', { name: 'Restore and replace' }));
    await settle();
    expect(api['backup.restore']).toHaveBeenCalledWith({
      name: 'Plumb 2026-11-21 0914.abbackup',
      recoveryKey: null,
    });
    expect(screen.getByText(/Restored\. Your books are as they were at that backup/)).toBeTruthy();
  });

  it('asks for the recovery key when this Mac cannot open the backup', async () => {
    const api = installBridge({
      'backup.restore': vi.fn(() =>
        Promise.resolve(
          ok({
            outcome: { kind: 'refused' as const, reason: 'needs-recovery-key' as const },
            state: SAMPLE_STATE,
          }),
        ),
      ),
    });
    await show();
    await userEvent.click(screen.getByRole('button', { name: 'Restore from a backup…' }));
    await settle();
    await userEvent.click(screen.getByRole('button', { name: 'Restore and replace' }));
    await settle();
    expect(screen.getByRole('alert').textContent).toContain('Type your recovery key');
    await userEvent.type(screen.getByRole('textbox', { name: 'Recovery key' }), RECOVERY_KEY);
    await userEvent.click(screen.getByRole('button', { name: 'Restore and replace' }));
    expect(api['backup.restore']).toHaveBeenLastCalledWith(
      expect.objectContaining({ recoveryKey: RECOVERY_KEY }),
    );
  });

  it('needs attention when the last backup is more than a week old', async () => {
    installBridge({
      'backup.status': vi.fn(() =>
        Promise.resolve(ok({ ...BACKUP_STATUS, lastBackupAt: '2020-01-01T00:00:00.000Z' })),
      ),
    });
    await show();
    expect(screen.getAllByRole('status')[0]?.textContent).toMatch(
      /The last backup was \d+ days ago/,
    );
  });
});

describe('Export all data (spec 139)', () => {
  it('writes the files and says where', async () => {
    const api = installBridge();
    await show();
    await userEvent.click(screen.getByRole('button', { name: 'Export all data…' }));
    await settle();
    expect(api['export.all']).toHaveBeenCalled();
    expect(
      screen.getByText('Exported 7 files to the folder "Plumb export 2026-11-28 1530".'),
    ).toBeTruthy();
  });
});

describe('Settings, Privacy and terms (specs 140h, 140i)', () => {
  afterEach(() => {
    window.location.hash = '';
  });

  it('opens the privacy policy and the terms from their card', async () => {
    installBridge();
    await show();
    const card = screen.getByRole('region', { name: 'Privacy and terms' });
    expect(card.textContent).toContain('a draft for review');
    await userEvent.click(within(card).getByRole('button', { name: 'Terms and conditions' }));
    expect(window.location.hash).toBe('#/settings/terms');
    await settle();
    expect(screen.getByRole('heading', { level: 1, name: 'Terms and conditions' })).toBeTruthy();
    cleanup();
    window.location.hash = '';
    await show();
    await userEvent.click(screen.getByRole('button', { name: 'Privacy policy' }));
    expect(window.location.hash).toBe('#/settings/privacy');
  });

  it('shows a document, its draft label, its sections, and goes back', async () => {
    const api = installBridge();
    window.location.hash = '#/settings/privacy';
    await show();
    expect(screen.getByRole('heading', { level: 1, name: 'Privacy policy' })).toBeTruthy();
    expect(screen.getByRole('note').textContent).toContain('Draft for review');
    const contents = screen.getByRole('navigation', { name: 'On this page' });
    await userEvent.click(within(contents).getByRole('button', { name: /^13\. Google/ }));
    expect(document.activeElement?.id).toBe('legal-google-connect');
    const [copyLink] = screen.getAllByRole('button', {
      name: 'Copy link: Google API Services User Data Policy',
    });
    if (copyLink === undefined) throw new Error('No Copy link button');
    await userEvent.click(copyLink);
    expect(api['app.copyText']).toHaveBeenCalledWith({
      text: 'https://developers.google.com/terms/api-services-user-data-policy',
    });
    await userEvent.click(screen.getByRole('button', { name: 'Terms and conditions' }));
    await settle();
    expect(screen.getByRole('heading', { level: 1, name: 'Terms and conditions' })).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'Back to Settings' }));
    await settle();
    expect(screen.getByRole('region', { name: 'Privacy and terms' })).toBeTruthy();
  });
});
