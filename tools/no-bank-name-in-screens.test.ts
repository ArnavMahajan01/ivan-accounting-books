// Spec 139a: the app reads statement files from any bank (decisions/any-bank.md), so the screens
// and the import path never name one bank. A bank's name is data: the bank account's own `bank`.
// Allowed: comments, the invented sample data and test helpers, and the list of banks offered as
// suggestions when adding a bank account.

import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

const ALLOWED = new Set([
  'src/renderer/settings/BankAccountsCard.tsx',
  'src/renderer/test-bridge.ts',
  'src/services/test-review-books.ts',
]);

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const path = join(dir, e.name);
    if (e.isDirectory()) return path.includes('sample') ? [] : files(path);
    return /\.(ts|tsx)$/.test(e.name) && !/\.test\.tsx?$/.test(e.name) ? [path] : [];
  });
}

/** The text with comments taken out, so a comment may name a bank. */
function code(text: string): string {
  return (
    text
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/(^|[^:'"`])\/\/.*$/gm, '$1')
      // The import guide's id, until spec 139f renames the guide.
      .replace(/import-a-westpac-file/g, '')
  );
}

describe('no bank named in the screens or the import path (spec 139a)', () => {
  it('says "your bank", never Westpac', () => {
    const found = files('src')
      .map((f) => relative('.', f))
      .filter((f) => !ALLOWED.has(f))
      .filter((f) => /westpac/i.test(code(readFileSync(f, 'utf8'))));
    expect(found).toEqual([]);
  });
});
