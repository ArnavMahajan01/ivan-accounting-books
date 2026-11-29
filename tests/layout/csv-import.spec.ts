// A CSV from any bank in the built app (specs 139d, 139e, 140f): the first file asks for its account and
// columns, with a guess; importing saves the columns; the account's next file goes straight to the
// preview. Invented files and sample books, in a throwaway data folder.

import { _electron as electron, expect, test, type Page } from '@playwright/test';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { markWalkthroughSeen } from './walkthrough-seen';

const go = (page: Page, hash: string) => page.evaluate(`location.hash = ${JSON.stringify(hash)}`);

test('a CSV is mapped once, and the next file from that account is not', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'accounting-books-csv-'));
  markWalkthroughSeen(dir);
  const files = mkdtempSync(join(tmpdir(), 'accounting-books-csv-files-'));
  const first = join(files, 'export-1.csv');
  const second = join(files, 'export-2.csv');
  const header = 'Transaction Date,Narrative,Debit Amount,Credit Amount,Balance\n';
  writeFileSync(
    first,
    `${header}24/11/2026,WORKSHOP SUPPLIES,"$120.00",,"$1,000.00"\n25/11/2026,DEPOSIT FOSTER FITOUTS,,"$880.00","$1,880.00"\n`,
  );
  writeFileSync(second, `${header}26/11/2026,TIMBER ORDER,"$300.00",,"$1,580.00"\n`);
  const env = { ...process.env };
  delete env.ELECTRON_RUN_AS_NODE;
  const app = await electron.launch({
    args: [join('out', 'main', 'index.js'), `--data-dir=${dir}`],
    env: env as Record<string, string>,
  });
  try {
    const page = await app.firstWindow();
    await app.evaluate(({ BrowserWindow }) => {
      BrowserWindow.getAllWindows()[0]?.setSize(1280, 800);
    });
    await page.getByRole('button', { name: 'Start with sample data' }).click();
    await page.getByRole('navigation', { name: 'Main' }).waitFor();
    const choose = (path: string) =>
      app.evaluate(({ dialog }, p) => {
        dialog.showOpenDialog = () => Promise.resolve({ canceled: false, filePaths: [p] });
      }, path);

    await choose(first);
    await go(page, '#/bank');
    await page.getByRole('button', { name: 'Import file' }).click();
    const sheet = page.getByRole('dialog', { name: 'export-1.csv' });
    // With two bank accounts the sheet waits for him to say which (spec 140f).
    await expect(
      sheet.getByText('Choose which of your bank accounts this file is for.'),
    ).toBeVisible();
    await expect(sheet.getByRole('button', { name: 'Nothing to import' })).toBeDisabled();
    await sheet.getByRole('combobox', { name: 'This file is for' }).selectOption({ index: 1 });
    await expect(sheet.getByText('Check which column is which.')).toBeVisible();
    await expect(sheet.getByRole('combobox', { name: 'Column 3 is' })).toHaveValue('out');
    await expect(sheet.getByText('2 new lines')).toBeVisible();
    await page.screenshot({ path: join('test-results', 'layout', 'csv-columns.png') });
    await sheet.getByRole('button', { name: 'Import 2 lines' }).click();
    await expect(page.getByRole('dialog', { name: '2 lines added to To review' })).toBeVisible();
    await page.getByRole('button', { name: 'Done' }).click();

    await choose(second);
    await page.getByRole('button', { name: 'Import file' }).click();
    const next = page.getByRole('dialog', { name: 'export-2.csv' });
    await next.getByRole('combobox', { name: 'This file is for' }).selectOption({ index: 1 });
    await expect(next.getByText('Read with the columns saved for this account.')).toBeVisible();
    await expect(next.getByRole('combobox', { name: 'Column 1 is' })).toHaveCount(0);
    await expect(next.getByRole('button', { name: 'Import 1 line' })).toBeEnabled();
  } finally {
    await app.close();
    rmSync(dir, { recursive: true, force: true });
    rmSync(files, { recursive: true, force: true });
  }
});
