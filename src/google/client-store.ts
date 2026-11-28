// His own Google project's client id and secret (spec 140j), saved once from Settings and kept
// encrypted with Electron's safeStorage (the Mac's Keychain) in one file in the data folder, the
// same way as the sign-in (token-store.ts). Main process only. Nothing here returns the values to
// the screens or logs them: they go one way, from the paste field into this file.

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { z } from 'zod';
import { googleClientIdSchema, googleClientSecretSchema } from '@shared/env';
import { err, ok, type Result } from '@shared/result';
import type { GoogleClientConfig } from './oauth';
import type { TokenCipher } from './token-store';

export const CLIENT_FILE = 'google-client.bin';

export interface ClientStore {
  /** Null when there is none, or it cannot be read (then Google shows as not set up). */
  load(): Promise<GoogleClientConfig | null>;
  save(config: SavedClient): Promise<Result<void, 'no-keychain'>>;
  clear(): void;
}

export interface SavedClient {
  readonly clientId: string;
  readonly clientSecret: string;
}

const savedSchema = z.object({
  clientId: googleClientIdSchema,
  clientSecret: googleClientSecretSchema,
});

export type ClientProblem = 'bad-id' | 'bad-secret';

/**
 * Checks what he pasted. Spaces and line breaks copied around a value are dropped first; the
 * problem names the field, never the value.
 */
export function checkClient(input: {
  readonly clientId: string;
  readonly clientSecret: string;
}): Result<SavedClient, ClientProblem> {
  const clientId = input.clientId.trim();
  const clientSecret = input.clientSecret.trim();
  if (!googleClientIdSchema.safeParse(clientId).success) return err('bad-id');
  if (!googleClientSecretSchema.safeParse(clientSecret).success) return err('bad-secret');
  return ok({ clientId, clientSecret });
}

/**
 * Which Google project a sign-in or a workbook belongs to: the first 12 hex characters of the
 * SHA-256 of the client id. It is not the id, and cannot be turned back into it.
 */
export function projectFingerprint(clientId: string): string {
  return createHash('sha256').update(clientId).digest('hex').slice(0, 12);
}

export function fileClientStore(path: string, cipher: TokenCipher): ClientStore {
  return {
    async load() {
      if (!existsSync(path) || !(await cipher.isAvailable())) return null;
      try {
        const opened = await cipher.decrypt(readFileSync(path));
        const parsed = savedSchema.safeParse(JSON.parse(opened.text));
        if (!parsed.success) return null;
        if (opened.reEncrypt) {
          writeFileSync(path, await cipher.encrypt(JSON.stringify(parsed.data)), { mode: 0o600 });
        }
        return parsed.data;
      } catch {
        return null;
      }
    },
    async save(config) {
      if (!(await cipher.isAvailable())) return err('no-keychain');
      writeFileSync(path, await cipher.encrypt(JSON.stringify(config)), { mode: 0o600 });
      return ok(undefined);
    },
    clear() {
      rmSync(path, { force: true });
    },
  };
}
