import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ok } from '@shared/result';
import { installBridge, settle } from '../test-bridge';
import { GoogleCard } from './GoogleCard';
import { GoogleSetupSheet, forgetSetupStep } from './GoogleSetupSheet';
import { GOOGLE_SETUP_STEPS } from './google-setup-steps';
import { GoogleStateProvider } from './google-state';

afterEach(() => {
  cleanup();
  forgetSetupStep();
});

// Invented values in Google's shape. Not a real project.
const ID = 'invented-1234.apps.googleusercontent.com';
const SECRET = 'GOCSPX-InventedForScreenTest';

const notSetUp = () =>
  installBridge({
    'google.getStatus': vi.fn(() => Promise.resolve(ok({ kind: 'not-set-up' as const }))),
    'google.getClient': vi.fn(() => Promise.resolve(ok({ source: 'none' as const }))),
  });

async function show(node: React.ReactNode) {
  render(<GoogleStateProvider>{node}</GoogleStateProvider>);
  await settle();
}

const dialog = () => screen.getByRole('dialog');
const next = () => userEvent.click(within(dialog()).getByRole('button', { name: 'Next' }));

describe('Set up Google, step by step (spec 140k)', () => {
  it('Settings offers Set up Google when there is no project yet', async () => {
    notSetUp();
    await show(<GoogleCard />);
    expect(screen.getByText('Not set up')).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'Set up Google…' }));
    expect(
      within(dialog()).getByText(`Step 1 of ${String(GOOGLE_SETUP_STEPS.length)}`),
    ).toBeTruthy();
  });

  it('goes through every step with Next, and back with Back', async () => {
    notSetUp();
    await show(<GoogleSetupSheet onClose={vi.fn()} onConnect={vi.fn()} />);
    expect(within(dialog()).queryByRole('button', { name: 'Back' })).toBeNull();
    for (let i = 1; i <= 6; i += 1) {
      await next();
      expect(within(dialog()).getByText(`Step ${String(i + 1)} of 8`)).toBeTruthy();
    }
    expect(within(dialog()).getByRole('button', { name: 'Save' })).toBeTruthy();
    for (let i = 6; i >= 1; i -= 1) {
      await userEvent.click(within(dialog()).getByRole('button', { name: 'Back' }));
      expect(within(dialog()).getByText(`Step ${String(i)} of 8`)).toBeTruthy();
    }
  });

  it('says what not to do, and opens only the named console page', async () => {
    const api = notSetUp();
    await show(<GoogleSetupSheet onClose={vi.fn()} onConnect={vi.fn()} />);
    await next();
    expect(dialog().textContent).toContain('Do not add billing or a payment card');
    await userEvent.click(within(dialog()).getByRole('button', { name: 'Open in browser' }));
    expect(api['google.openSetupPage']).toHaveBeenCalledWith({ page: 'new-project' });
    await next();
    await userEvent.click(within(dialog()).getByRole('button', { name: 'Open Sheets API' }));
    expect(api['google.openSetupPage']).toHaveBeenLastCalledWith({ page: 'sheets-api' });
  });

  it('copies the one permission to add', async () => {
    const api = notSetUp();
    await show(<GoogleSetupSheet onClose={vi.fn()} onConnect={vi.fn()} startAt={4} />);
    await userEvent.click(within(dialog()).getByRole('button', { name: 'Copy' }));
    await settle();
    expect(api['app.copyText']).toHaveBeenCalledWith({
      text: 'https://www.googleapis.com/auth/drive.file',
    });
    expect(screen.getByRole('status').textContent).toContain('Copied');
  });

  it('takes the key into masked fields, saves it once, and empties them', async () => {
    const api = notSetUp();
    await show(<GoogleSetupSheet onClose={vi.fn()} onConnect={vi.fn()} startAt={6} />);
    const id = within(dialog()).getByLabelText('Client ID');
    const secret = within(dialog()).getByLabelText('Client secret');
    expect(id.getAttribute('type')).toBe('password');
    expect(secret.getAttribute('type')).toBe('password');
    expect(within(dialog()).queryByRole('button', { name: /show/i })).toBeNull();
    const save = within(dialog()).getByRole('button', { name: 'Save' });
    expect(save.hasAttribute('disabled')).toBe(true);
    await userEvent.type(id, ID);
    await userEvent.type(secret, SECRET);
    await userEvent.click(save);
    await settle();
    expect(api['google.saveClient']).toHaveBeenCalledWith({ clientId: ID, clientSecret: SECRET });
    expect(within(dialog()).getByText('Step 8 of 8')).toBeTruthy();
    expect(dialog().textContent).not.toContain(ID);
    expect(dialog().textContent).not.toContain(SECRET);
    expect(within(dialog()).getByRole('button', { name: 'Connect Google' })).toBeTruthy();
  });

  it('names the field when the paste is wrong, and stays on the step', async () => {
    notSetUp();
    installBridge({
      'google.saveClient': vi.fn(() =>
        Promise.resolve(ok({ kind: 'refused' as const, reason: 'bad-id' as const })),
      ),
    });
    await show(<GoogleSetupSheet onClose={vi.fn()} onConnect={vi.fn()} startAt={6} />);
    await userEvent.type(within(dialog()).getByLabelText('Client ID'), 'wrong');
    await userEvent.type(within(dialog()).getByLabelText('Client secret'), SECRET);
    await userEvent.click(within(dialog()).getByRole('button', { name: 'Save' }));
    await settle();
    expect(screen.getByRole('alert').textContent).toContain('That Client ID does not look right');
    expect(within(dialog()).getByText('Step 7 of 8')).toBeTruthy();
  });

  it('comes back to the step he reached after closing', async () => {
    notSetUp();
    const onClose = vi.fn();
    await show(<GoogleSetupSheet onClose={onClose} onConnect={vi.fn()} />);
    await next();
    await next();
    await userEvent.click(within(dialog()).getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    cleanup();
    await show(<GoogleSetupSheet onClose={vi.fn()} onConnect={vi.fn()} />);
    expect(within(dialog()).getByText('Step 3 of 8')).toBeTruthy();
  });

  it('with his own project saved, offers Change and asks before Remove', async () => {
    const api = installBridge({
      'google.getClient': vi.fn(() => Promise.resolve(ok({ source: 'saved' as const }))),
    });
    await show(<GoogleCard />);
    expect(screen.getByText(/Uses your own Google project/)).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'Change…' }));
    expect(within(dialog()).getByText('Step 7 of 8')).toBeTruthy();
    await userEvent.click(within(dialog()).getByRole('button', { name: 'Close' }));
    await userEvent.click(screen.getByRole('button', { name: 'Remove…' }));
    const confirm = screen.getByRole('alertdialog');
    expect(confirm.textContent).toContain('Your published sheets stay in your Google Drive');
    await userEvent.click(within(confirm).getByRole('button', { name: 'Remove' }));
    await settle();
    expect(api['google.clearClient']).toHaveBeenCalledTimes(1);
  });
});
