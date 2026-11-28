import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { checkClient, fileClientStore, projectFingerprint } from './client-store';
import type { TokenCipher } from './token-store';

// Invented values in Google's shape. Not a real project.
const ID = '123456789012-abcdefghijklmnop.apps.googleusercontent.com';
const SECRET = 'GOCSPX-InventedSecretForTests1';

// A cipher that changes the bytes, so a test can tell the file holds no plain text.
const cipher: TokenCipher = {
  isAvailable: () => Promise.resolve(true),
  encrypt: (text) => Promise.resolve(Buffer.from(text, 'utf8').reverse()),
  decrypt: (data) =>
    Promise.resolve({ text: Buffer.from(data).reverse().toString('utf8'), reEncrypt: false }),
};

const dirs: string[] = [];
function clientPath(): string {
  const dir = mkdtempSync(join(tmpdir(), 'accounting-books-client-'));
  dirs.push(dir);
  return join(dir, 'google-client.bin');
}
afterEach(() => {
  for (const dir of dirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

describe('checkClient', () => {
  it('accepts an id and secret, dropping spaces and line breaks pasted around them', () => {
    expect(checkClient({ clientId: `  ${ID}\n`, clientSecret: ` ${SECRET} ` })).toEqual({
      ok: true,
      value: { clientId: ID, clientSecret: SECRET },
    });
  });

  it('names the field that is wrong', () => {
    expect(checkClient({ clientId: 'not-an-id', clientSecret: SECRET })).toEqual({
      ok: false,
      error: 'bad-id',
    });
    expect(checkClient({ clientId: ID, clientSecret: '' })).toEqual({
      ok: false,
      error: 'bad-secret',
    });
    expect(checkClient({ clientId: ID, clientSecret: 'has spaces inside it' })).toEqual({
      ok: false,
      error: 'bad-secret',
    });
  });
});

describe('projectFingerprint', () => {
  it('is 12 hex characters, the same for the same id, and never the id itself', () => {
    const print = projectFingerprint(ID);
    expect(print).toMatch(/^[0-9a-f]{12}$/);
    expect(projectFingerprint(ID)).toBe(print);
    expect(projectFingerprint(`other-${ID}`)).not.toBe(print);
    expect(ID).not.toContain(print);
  });
});

describe('fileClientStore', () => {
  it('saves encrypted, reads it back, and clears it', async () => {
    const path = clientPath();
    const store = fileClientStore(path, cipher);
    expect(await store.load()).toBeNull();
    expect(await store.save({ clientId: ID, clientSecret: SECRET })).toEqual({
      ok: true,
      value: undefined,
    });
    const raw = readFileSync(path, 'utf8');
    expect(raw).not.toContain('googleusercontent');
    expect(raw).not.toContain(SECRET);
    expect(await fileClientStore(path, cipher).load()).toEqual({
      clientId: ID,
      clientSecret: SECRET,
    });
    store.clear();
    expect(await store.load()).toBeNull();
  });

  it('refuses to save without the Keychain, and writes nothing', async () => {
    const path = clientPath();
    const store = fileClientStore(path, { ...cipher, isAvailable: () => Promise.resolve(false) });
    expect(await store.save({ clientId: ID, clientSecret: SECRET })).toEqual({
      ok: false,
      error: 'no-keychain',
    });
    expect(await fileClientStore(path, cipher).load()).toBeNull();
  });

  it('treats a broken or tampered file as none', async () => {
    const path = clientPath();
    writeFileSync(path, 'not encrypted at all');
    expect(await fileClientStore(path, cipher).load()).toBeNull();
    writeFileSync(path, await cipher.encrypt(JSON.stringify({ clientId: 'x', clientSecret: 'y' })));
    expect(await fileClientStore(path, cipher).load()).toBeNull();
  });
});
