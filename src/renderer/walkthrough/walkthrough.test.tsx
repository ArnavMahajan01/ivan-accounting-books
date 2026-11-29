import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ok } from '@shared/result';
import type { GoogleStatus } from '@shared/sheets';
import type { Walkthrough } from '@shared/walkthrough';
import { HelpPage } from '../pages/HelpPage';
import { setUpGoogleStep } from '../pages/next-step-text';
import { SettingsPage } from '../pages/SettingsPage';
import { GoogleStateProvider } from '../sheets/google-state';
import { installBridge, settle } from '../test-bridge';
import { WalkthroughProvider, useWalkthrough } from './Walkthrough';
import { WALKTHROUGH_STOPS } from './walkthrough-stops';

afterEach(() => {
  cleanup();
  window.location.hash = '';
});

const NOT_SEEN: Walkthrough = { state: 'not-seen', googleStepsSkipped: false };
const TOTAL = WALKTHROUGH_STOPS.length;

function setup(saved: Walkthrough, google: GoogleStatus = { kind: 'not-set-up' }) {
  return installBridge({
    'walkthrough.get': vi.fn(() => Promise.resolve(ok(saved))),
    'google.getStatus': vi.fn(() => Promise.resolve(ok(google))),
  });
}

function PlayAgain() {
  const { start } = useWalkthrough();
  return (
    <button type="button" onClick={start}>
      Play the walkthrough again
    </button>
  );
}

async function show() {
  render(
    <GoogleStateProvider>
      <WalkthroughProvider>
        <PlayAgain />
      </WalkthroughProvider>
    </GoogleStateProvider>,
  );
  await settle();
}

const box = () => screen.getByRole('dialog');
const click = (name: string) => userEvent.click(screen.getByRole('button', { name }));

describe('the first-launch walkthrough (spec 140n)', () => {
  it('starts by itself when it has not been seen, on Home', async () => {
    setup(NOT_SEEN);
    await show();
    expect(box().textContent).toContain(`1 of ${String(TOTAL)}`);
    expect(screen.getByRole('dialog', { name: 'Welcome' })).toBeTruthy();
    expect(window.location.hash).toBe('#/home');
  });

  it('does not start once finished or skipped', async () => {
    setup({ state: 'finished', googleStepsSkipped: false });
    await show();
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('opens each stop’s page, and Back goes to the page before', async () => {
    setup(NOT_SEEN);
    await show();
    for (let i = 0; i < 3; i += 1) await click('Next');
    expect(box().textContent).toContain(`4 of ${String(TOTAL)}`);
    expect(window.location.hash).toBe('#/bank');
    await click('Back');
    expect(window.location.hash).toBe('#/home');
  });

  it('asks before skipping; Keep going goes back to the same stop', async () => {
    const api = setup(NOT_SEEN);
    await show();
    await click('Next');
    await click('Skip walkthrough');
    const ask = screen.getByRole('alertdialog');
    expect(ask.textContent).toContain('You can play it again any time, from Settings or Help.');
    await userEvent.click(within(ask).getByRole('button', { name: 'Keep going' }));
    expect(box().textContent).toContain(`2 of ${String(TOTAL)}`);
    expect(api['walkthrough.set']).not.toHaveBeenCalled();
  });

  it('Skip saves skipped, then offers Google; Not now warns; Go back returns', async () => {
    const api = setup(NOT_SEEN);
    await show();
    await click('Skip walkthrough');
    await click('Skip');
    await settle();
    expect(api['walkthrough.set']).toHaveBeenCalledWith({
      state: 'skipped',
      googleStepsSkipped: false,
    });
    expect(screen.getByRole('dialog', { name: 'Last step: set up Google' })).toBeTruthy();
    await click('Not now');
    const warning = screen.getByRole('alertdialog');
    expect(warning.textContent).toContain('Without Google, you cannot publish reports');
    await click('Go back');
    expect(screen.getByRole('dialog', { name: 'Last step: set up Google' })).toBeTruthy();
  });

  it('Skip for now remembers it, and Home then lists Set up Google', async () => {
    const api = setup(NOT_SEEN);
    await show();
    await click('Skip walkthrough');
    await click('Skip');
    await settle();
    await click('Not now');
    await click('Skip for now');
    await settle();
    expect(api['walkthrough.set']).toHaveBeenLastCalledWith({
      state: 'skipped',
      googleStepsSkipped: true,
    });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(setUpGoogleStep({ kind: 'not-set-up' }, true)?.title).toBe('Set up Google');
    expect(setUpGoogleStep({ kind: 'not-set-up' }, false)).toBeNull();
    expect(setUpGoogleStep({ kind: 'not-connected' }, true)).toBeNull();
  });

  it('Set up Google now opens the steps', async () => {
    setup(NOT_SEEN);
    await show();
    await click('Skip walkthrough');
    await click('Skip');
    await settle();
    await click('Set up Google now');
    expect(box().textContent).toContain('Step 1 of 8');
  });

  it('Finish on the last stop saves finished, and skips the Google step once set up', async () => {
    const api = setup(NOT_SEEN, { kind: 'connected', email: 'owner@example.com' });
    await show();
    for (let i = 1; i < TOTAL; i += 1) await click('Next');
    await click('Finish');
    await settle();
    expect(api['walkthrough.set']).toHaveBeenCalledWith({
      state: 'finished',
      googleStepsSkipped: false,
    });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('plays again from the first stop when asked (spec 140o)', async () => {
    setup({ state: 'finished', googleStepsSkipped: false });
    await show();
    await click('Play the walkthrough again');
    expect(box().textContent).toContain(`1 of ${String(TOTAL)}`);
  });
});

describe('Play the walkthrough again (spec 140o)', () => {
  it('is in Help and in Settings, About, and starts at the first stop', async () => {
    for (const Page of [HelpPage, SettingsPage]) {
      setup({ state: 'finished', googleStepsSkipped: false });
      render(
        <GoogleStateProvider>
          <WalkthroughProvider>
            <Page />
          </WalkthroughProvider>
        </GoogleStateProvider>,
      );
      await settle();
      expect(screen.queryByRole('dialog')).toBeNull();
      await click('Play the walkthrough again');
      expect(screen.getByRole('dialog', { name: 'Welcome' })).toBeTruthy();
      cleanup();
    }
  });
});
