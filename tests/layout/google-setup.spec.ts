// Set up Google in the built app (specs 140j, 140k): with no Google project, Settings offers the
// steps; an invented client id is saved through the real Keychain, is not readable in the file,
// is never in the log, survives a restart, and Remove takes it away. Runs with
// `npm run test:layout`, against real (not in-memory) Google code, in a throwaway data folder.
// Nothing here talks to Google: Connect is never clicked.

import { _electron as electron, expect, test, type Page } from '@playwright/test';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PAGE_CHECKS } from './page-checks';
import { markWalkthroughSeen } from './walkthrough-seen';

// Invented values in Google's shape. Not a real project.
const ID = 'invented-140k.apps.googleusercontent.com';
const SECRET = 'GOCSPX-InventedForLayoutTest';

const SHOTS = join('test-results', 'layout');

const go = (page: Page, hash: string) => page.evaluate(`location.hash = ${JSON.stringify(hash)}`);

function allLogText(dir: string): string {
  const logs = join(dir, 'logs');
  if (!existsSync(logs)) return '';
  return readdirSync(logs)
    .map((f) => readFileSync(join(logs, f), 'utf8'))
    .join('\n');
}

test('his own Google project is set up step by step, kept encrypted, and removed', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'accounting-books-google-setup-'));
  markWalkthroughSeen(dir);
  const env = { ...process.env };
  delete env.ELECTRON_RUN_AS_NODE;
  delete env.GOOGLE_FAKE;
  const launch = () =>
    electron.launch({
      args: [join('out', 'main', 'index.js'), `--data-dir=${dir}`],
      env: env as Record<string, string>,
    });
  try {
    let app = await launch();
    let page = await app.firstWindow();
    await page.getByRole('button', { name: 'Start with sample data' }).click();
    await page.getByRole('navigation', { name: 'Main' }).waitFor();
    await go(page, '#/settings');
    await expect(page.getByText('Not set up', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Set up Google…' }).click();
    const sheet = page.getByRole('dialog');
    await expect(sheet).toContainText('Step 1 of 8');
    for (let step = 2; step <= 7; step += 1) {
      await sheet.getByRole('button', { name: 'Next' }).click();
      await expect(sheet).toContainText(`Step ${String(step)} of 8`);
    }
    // The paste step and a step with a warning, at the smallest and largest window, light and dark.
    const problems: string[] = [];
    for (const [width, height] of [
      [1100, 700],
      [1700, 1000],
    ] as const) {
      await app.evaluate(
        ({ BrowserWindow }, [w, h]) => {
          BrowserWindow.getAllWindows()[0]?.setSize(w ?? 1100, h ?? 700);
        },
        [width, height],
      );
      for (const scheme of ['light', 'dark'] as const) {
        await page.emulateMedia({ colorScheme: scheme });
        for (const [name, back] of [
          ['google-setup-paste', 0],
          ['google-setup-warning', 2],
        ] as const) {
          for (let i = 0; i < back; i += 1) {
            await sheet.getByRole('button', { name: 'Back' }).click();
          }
          await page.waitForTimeout(250);
          await page.screenshot({ path: join(SHOTS, `${name}-${scheme}-${String(width)}.png`) });
          const found = await page.evaluate<string[]>(PAGE_CHECKS);
          problems.push(...found.map((p) => `${name} ${scheme} at ${String(width)}: ${p}`));
          for (let i = 0; i < back; i += 1) {
            await sheet.getByRole('button', { name: 'Next' }).click();
          }
        }
      }
    }
    await page.emulateMedia({ colorScheme: null });
    expect(problems).toEqual([]);

    await sheet.getByLabel('Client ID').fill(ID);
    await sheet.getByLabel('Client secret').fill(SECRET);
    await sheet.getByRole('button', { name: 'Save' }).click();
    await expect(sheet).toContainText('Step 8 of 8');
    await sheet.getByRole('button', { name: 'Close' }).click();
    await expect(page.getByText('Not connected', { exact: true })).toBeVisible();
    await expect(page.getByText(/Uses your own Google project/)).toBeVisible();

    const file = readFileSync(join(dir, 'google-client.bin'));
    expect(file.toString('latin1')).not.toContain('googleusercontent');
    expect(file.toString('latin1')).not.toContain(SECRET);
    await app.close();

    app = await launch();
    page = await app.firstWindow();
    await page.getByRole('navigation', { name: 'Main' }).waitFor();
    await go(page, '#/settings');
    await expect(page.getByText('Not connected', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Remove…' }).click();
    await page.getByRole('alertdialog').getByRole('button', { name: 'Remove' }).click();
    await expect(page.getByText('Not set up', { exact: true })).toBeVisible();
    expect(existsSync(join(dir, 'google-client.bin'))).toBe(false);
    await app.close();

    const log = allLogText(dir);
    expect(log).not.toContain('googleusercontent');
    expect(log).not.toContain(SECRET);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
