// The first-launch walkthrough in the built app (specs 140m, 140n): it starts after the start
// choice, each stop opens its page and finds what it points at (the product-tour skill's check
// that every anchor is on screen), nothing on any stop breaks at the smallest and largest window,
// Skip asks, the Google step and its warning follow, and after that it does not start again.
// Screenshots go to test-results/layout/ to be looked at.

import { _electron as electron, expect, test, type Page } from '@playwright/test';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PAGE_CHECKS } from './page-checks';

const SHOTS = join('test-results', 'layout');
const STOPS = 11;

const count = (page: Page) => page.locator('.walkthrough__count');

const centred = (page: Page) =>
  page.locator('.walkthrough').getAttribute('data-centred', { timeout: 5000 });

test('the walkthrough points at every stop, can be skipped, then offers Google once', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'accounting-books-walkthrough-'));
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
    const box = page.getByRole('dialog');
    await expect(count(page)).toHaveText(`1 of ${String(STOPS)}`);
    await expect(box).toContainText('The numbers you see now are made up');

    const problems: string[] = [];
    for (const [width, height, scheme] of [
      [1100, 700, 'light'],
      [1700, 1000, 'dark'],
    ] as const) {
      await app.evaluate(
        ({ BrowserWindow }, [w, h]) => {
          BrowserWindow.getAllWindows()[0]?.setSize(w ?? 1100, h ?? 700);
        },
        [width, height],
      );
      await page.emulateMedia({ colorScheme: scheme });
      // Back to the first stop, then through every one.
      while ((await count(page).textContent()) !== `1 of ${String(STOPS)}`) {
        await box.getByRole('button', { name: 'Back' }).click();
      }
      for (let stop = 1; stop <= STOPS; stop += 1) {
        await expect(count(page)).toHaveText(`${String(stop)} of ${String(STOPS)}`);
        // Every stop but the welcome points at something on its page.
        await expect.poll(() => centred(page)).toBe(stop === 1 ? 'true' : 'false');
        await page.waitForTimeout(300);
        await page.screenshot({
          path: join(SHOTS, `walkthrough-${String(stop)}-${scheme}-${String(width)}.png`),
        });
        const found = await page.evaluate<string[]>(PAGE_CHECKS);
        problems.push(...found.map((p) => `stop ${String(stop)} at ${String(width)}: ${p}`));
        if (stop < STOPS) await box.getByRole('button', { name: 'Next' }).click();
      }
    }
    await page.emulateMedia({ colorScheme: null });
    expect(problems).toEqual([]);

    // Skip asks first; Keep going comes back.
    await box.getByRole('button', { name: 'Skip walkthrough' }).click();
    const ask = page.getByRole('alertdialog');
    await expect(ask).toContainText('You can play it again any time');
    await ask.getByRole('button', { name: 'Keep going' }).click();
    await expect(count(page)).toHaveText(`${String(STOPS)} of ${String(STOPS)}`);
    await box.getByRole('button', { name: 'Skip walkthrough' }).click();
    await page.getByRole('alertdialog').getByRole('button', { name: 'Skip' }).click();

    // Then the Google step, and its warning.
    const google = page.getByRole('dialog', { name: 'Last step: set up Google' });
    await expect(google).toBeVisible();
    await page.waitForTimeout(400);
    await page.screenshot({ path: join(SHOTS, 'walkthrough-google.png') });
    await google.getByRole('button', { name: 'Not now' }).click();
    const warning = page.getByRole('alertdialog');
    await expect(warning).toContainText('Without Google, you cannot publish reports');
    await page.waitForTimeout(400);
    await page.screenshot({ path: join(SHOTS, 'walkthrough-google-warning.png') });
    await warning.getByRole('button', { name: 'Go back' }).click();
    await page
      .getByRole('dialog', { name: 'Last step: set up Google' })
      .getByRole('button', { name: 'Not now' })
      .click();
    await page.getByRole('alertdialog').getByRole('button', { name: 'Skip for now' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    expect(JSON.parse(readFileSync(join(dir, 'walkthrough.json'), 'utf8'))).toEqual({
      state: 'skipped',
      googleStepsSkipped: true,
    });
    await app.close();

    // Not again after a restart; Home reminds him about Google.
    app = await launch();
    page = await app.firstWindow();
    await page.getByRole('navigation', { name: 'Main' }).waitFor();
    await page.evaluate('location.hash = "#/home"');
    await expect(page.getByText('Set up Google', { exact: true })).toBeVisible();
    await expect(page.locator('.walkthrough')).toHaveCount(0);
    await app.close();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
