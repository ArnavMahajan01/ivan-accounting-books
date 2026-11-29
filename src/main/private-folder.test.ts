import { mkdirSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { makePrivateFolder } from './private-folder';

let root = '';
afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

const mode = (dir: string) => statSync(dir).mode & 0o777;

describe('makePrivateFolder (spec 142)', () => {
  it('makes a new folder readable by this user only', () => {
    root = mkdtempSync(join(tmpdir(), 'private-folder-'));
    const dir = join(root, 'Plumb');
    expect(makePrivateFolder(dir)).toBe(true);
    expect(mode(dir)).toBe(0o700);
  });

  it('closes a folder that every user could read', () => {
    root = mkdtempSync(join(tmpdir(), 'private-folder-'));
    const dir = join(root, 'Plumb');
    mkdirSync(dir, { mode: 0o755 });
    expect(makePrivateFolder(dir)).toBe(true);
    expect(mode(dir)).toBe(0o700);
  });

  it('says so when it cannot, rather than stopping the app', () => {
    root = mkdtempSync(join(tmpdir(), 'private-folder-'));
    expect(makePrivateFolder(join(root, '\0bad'))).toBe(false);
  });
});
