// Puts the Google connection together for the main process (specs 106 to 108, 140j): his own client
// id saved in Settings, or the one from the build, the Keychain through safeStorage, the system
// browser, and the loopback address. An
// unpackaged build started with GOOGLE_FAKE=1 gets the in-memory Google instead, so the screens
// can be built without a Google account. The packaged app never does.

import { safeStorage, shell } from 'electron';
import { join } from 'node:path';
import type { RandomSource } from '@shared/ids';
import type { Logger } from '@shared/logger';
import type { Env } from '@shared/env';
import type { GoogleStatus } from '@shared/sheets';
import { createClientChoice, notSetUp, type ClientChoice } from '@google/client-choice';
import { CLIENT_FILE, fileClientStore } from '@google/client-store';
import { createConnection, type GoogleConnection } from '@google/connection';
import { createFakeGoogle, type FakeGoogle } from '@google/fake-google';
import type { GoogleApi } from '@google/google-api';
import { createHttpGoogle } from '@google/http-google';
import { openLoopback } from '@google/loopback';
import { fileTokenStore, type TokenCipher } from '@google/token-store';

export interface GoogleAccess {
  readonly connection: GoogleConnection;
  /** Which client id is used, and saving or removing his own (spec 140j). */
  readonly client: Pick<ClientChoice, 'source' | 'project' | 'save' | 'clear'>;
  readonly api: GoogleApi;
  /** The in-memory Google, in development only. */
  readonly fake: FakeGoogle | null;
  /** Opens an https address in his normal browser. Anything else is refused. */
  openInBrowser(url: string): Promise<boolean>;
}

export const TOKEN_FILE = 'google-sign-in.bin';

/** The in-memory Google's pretend client id, development only. Not a real project. */
const FAKE_CLIENT = { clientId: 'in-memory.apps.googleusercontent.com', clientSecret: null };

export async function openHttps(url: string): Promise<boolean> {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:') return false;
  await shell.openExternal(parsed.toString());
  return true;
}

export function createGoogleAccess(options: {
  readonly dataDir: string;
  readonly packaged: boolean;
  readonly env: Env;
  readonly random: RandomSource;
  readonly now: () => string;
  readonly log: Logger;
  readonly onStatus: (status: GoogleStatus) => void;
}): GoogleAccess {
  const cipher: TokenCipher = {
    isAvailable: () => safeStorage.isAsyncEncryptionAvailable(),
    encrypt: (text) => safeStorage.encryptStringAsync(text),
    decrypt: async (data) => {
      const opened = await safeStorage.decryptStringAsync(data);
      return { text: opened.result, reEncrypt: opened.shouldReEncrypt };
    },
  };
  const clientStore = fileClientStore(join(options.dataDir, CLIENT_FILE), cipher);
  if (!options.packaged && options.env.GOOGLE_FAKE === '1') {
    options.log.info('google.fake');
    const fake = createFakeGoogle({
      path: join(options.dataDir, 'fake-google.json'),
      now: options.now,
      onStatus: options.onStatus,
    });
    // The in-memory Google counts as built in, so it works without setting up a project.
    const choice = createClientChoice({
      store: clientStore,
      builtIn: FAKE_CLIENT,
      connect: (config) => (config === null ? notSetUp : fake.connection),
      onStatus: options.onStatus,
    });
    return {
      connection: choice.connection,
      client: choice,
      api: fake.api,
      fake,
      openInBrowser: openHttps,
    };
  }
  const clientId = options.env.MAIN_VITE_GOOGLE_CLIENT_ID;
  const builtIn =
    clientId === undefined
      ? null
      : { clientId, clientSecret: options.env.MAIN_VITE_GOOGLE_CLIENT_SECRET ?? null };
  const fetchFn = (url: string, init?: RequestInit) => fetch(url, init);
  const tokenStore = fileTokenStore(join(options.dataDir, TOKEN_FILE), cipher);
  const choice = createClientChoice({
    store: clientStore,
    builtIn,
    connect: (config) =>
      createConnection({
        config,
        fetch: fetchFn,
        store: tokenStore,
        random: options.random,
        now: () => Date.now(),
        openBrowser: async (url) => {
          await openHttps(url);
        },
        openLoopback,
        emailOf: async (accessToken) => {
          const about = await createHttpGoogle(fetchFn, () =>
            Promise.resolve({ ok: true, value: accessToken }),
          ).email();
          return about.ok ? about.value : null;
        },
        onStatus: options.onStatus,
      }),
    onStatus: options.onStatus,
  });
  const connection = choice.connection;
  const api = createHttpGoogle(fetchFn, () => connection.accessToken());
  return { connection, client: choice, api, fake: null, openInBrowser: openHttps };
}
