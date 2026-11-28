// Which Google project the app signs in through (spec 140j): his own, saved in Settings, first;
// then one built into the app; then none, "not set up". Saving or removing his id switches the
// connection at once, without restarting the app. The screens are only ever told which of the
// three it is, never the id or the secret.

import { err, ok, type Result } from '@shared/result';
import type { GoogleStatus } from '@shared/sheets';
import {
  checkClient,
  projectFingerprint,
  type ClientProblem,
  type ClientStore,
} from './client-store';
import type { GoogleConnection } from './connection';
import type { GoogleClientConfig } from './oauth';

export type ClientSource = 'saved' | 'built-in' | 'none';

export interface ClientChoice {
  /** Always the connection for the id in use now. */
  readonly connection: GoogleConnection;
  source(): Promise<ClientSource>;
  /** The fingerprint of the project in use, or '' when none (spec 140q). Never the id. */
  project(): Promise<string>;
  save(input: {
    readonly clientId: string;
    readonly clientSecret: string;
  }): Promise<Result<void, ClientProblem | 'no-keychain'>>;
  /** Forgets his id (disconnecting first), and goes back to the built-in one or none. */
  clear(): Promise<void>;
}

export interface ClientChoiceDeps {
  readonly store: ClientStore;
  /** The id built into the app (`.env` at build time), or null. */
  readonly builtIn: GoogleClientConfig | null;
  /** Makes the connection for an id; null means "not set up". */
  readonly connect: (config: GoogleClientConfig | null) => GoogleConnection;
  readonly onStatus?: (status: GoogleStatus) => void;
}

/** What a connection with no id answers: not set up, nothing to sign in to. */
export const notSetUp: GoogleConnection = {
  status: () => Promise.resolve({ kind: 'not-set-up' }),
  connect: () => Promise.resolve(err('not-set-up')),
  disconnect: () => Promise.resolve('disconnected'),
  accessToken: () => Promise.resolve(err('needs-sign-in')),
};

function sameProject(a: GoogleClientConfig | null, b: GoogleClientConfig | null): boolean {
  if (a === null || b === null) return a === b;
  return projectFingerprint(a.clientId) === projectFingerprint(b.clientId);
}

export function createClientChoice(deps: ClientChoiceDeps): ClientChoice {
  let config: GoogleClientConfig | null = null;
  let saved = false;
  let current: GoogleConnection = notSetUp;
  const ready = deps.store.load().then((his) => {
    saved = his !== null;
    config = his ?? deps.builtIn;
    current = deps.connect(config);
  });

  const switchTo = async (next: GoogleClientConfig | null) => {
    if (!sameProject(config, next)) {
      // The old sign-in belongs to the old project: take it back at Google first.
      await current.disconnect();
      config = next;
      current = deps.connect(next);
    }
    deps.onStatus?.(await current.status());
  };

  const connection: GoogleConnection = {
    async status() {
      await ready;
      return current.status();
    },
    async connect() {
      await ready;
      return current.connect();
    },
    async disconnect() {
      await ready;
      return current.disconnect();
    },
    async accessToken() {
      await ready;
      return current.accessToken();
    },
  };

  return {
    connection,
    async source() {
      await ready;
      if (saved) return 'saved';
      return config === null ? 'none' : 'built-in';
    },
    async project() {
      await ready;
      return config === null ? '' : projectFingerprint(config.clientId);
    },
    async save(input) {
      const checked = checkClient(input);
      if (!checked.ok) return checked;
      await ready;
      const kept = await deps.store.save(checked.value);
      if (!kept.ok) return kept;
      saved = true;
      await switchTo(checked.value);
      return ok(undefined);
    },
    async clear() {
      await ready;
      deps.store.clear();
      saved = false;
      await switchTo(deps.builtIn);
    },
  };
}
