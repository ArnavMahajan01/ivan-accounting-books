import { describe, expect, it } from 'vitest';
import { ok, type Result } from '@shared/result';
import type { GoogleStatus } from '@shared/sheets';
import { createClientChoice, notSetUp } from './client-choice';
import type { ClientStore, SavedClient } from './client-store';
import type { GoogleConnection } from './connection';
import type { GoogleClientConfig } from './oauth';

// Invented ids in Google's shape. Not real projects.
const HIS = {
  clientId: 'his-1234.apps.googleusercontent.com',
  clientSecret: 'GOCSPX-HisInvented1',
};
const OTHER = {
  clientId: 'other-5678.apps.googleusercontent.com',
  clientSecret: 'GOCSPX-OtherInvented2',
};
const BUILT_IN = { clientId: 'author-9.apps.googleusercontent.com', clientSecret: null };

function memoryStore(
  start: SavedClient | null = null,
): ClientStore & { value: SavedClient | null } {
  const store = {
    value: start,
    load: () => Promise.resolve(store.value),
    save: (config: SavedClient): Promise<Result<void, 'no-keychain'>> => {
      store.value = config;
      return Promise.resolve(ok(undefined));
    },
    clear: () => {
      store.value = null;
    },
  };
  return store;
}

/** Connections that say which id they were made for, and count disconnects. */
function connections() {
  const made: (string | null)[] = [];
  let disconnects = 0;
  const connect = (config: GoogleClientConfig | null): GoogleConnection => {
    made.push(config?.clientId ?? null);
    if (config === null) return notSetUp;
    const status: GoogleStatus = { kind: 'connected', email: config.clientId };
    return {
      status: () => Promise.resolve(status),
      connect: () => Promise.resolve(ok(status)),
      disconnect: () => {
        disconnects += 1;
        return Promise.resolve('disconnected');
      },
      accessToken: () => Promise.resolve(ok('token')),
    };
  };
  return { connect, made, disconnects: () => disconnects };
}

describe('createClientChoice', () => {
  it('is not set up with no saved id and none built in', async () => {
    const c = connections();
    const choice = createClientChoice({ store: memoryStore(), builtIn: null, connect: c.connect });
    expect(await choice.source()).toBe('none');
    expect(await choice.connection.status()).toEqual({ kind: 'not-set-up' });
    expect(await choice.connection.connect()).toEqual({ ok: false, error: 'not-set-up' });
  });

  it('uses the built-in id when he has saved none', async () => {
    const c = connections();
    const choice = createClientChoice({
      store: memoryStore(),
      builtIn: BUILT_IN,
      connect: c.connect,
    });
    expect(await choice.source()).toBe('built-in');
    expect(c.made).toEqual([BUILT_IN.clientId]);
  });

  it('uses his saved id first, over a built-in one', async () => {
    const c = connections();
    const choice = createClientChoice({
      store: memoryStore(HIS),
      builtIn: BUILT_IN,
      connect: c.connect,
    });
    expect(await choice.source()).toBe('saved');
    expect(c.made).toEqual([HIS.clientId]);
  });

  it('saving switches at once, disconnecting the old project, and tells the screens', async () => {
    const c = connections();
    const told: GoogleStatus[] = [];
    const store = memoryStore();
    const choice = createClientChoice({
      store,
      builtIn: BUILT_IN,
      connect: c.connect,
      onStatus: (s) => told.push(s),
    });
    expect(await choice.save(HIS)).toEqual({ ok: true, value: undefined });
    expect(store.value).toEqual(HIS);
    expect(await choice.source()).toBe('saved');
    expect(c.made).toEqual([BUILT_IN.clientId, HIS.clientId]);
    expect(c.disconnects()).toBe(1);
    expect(told.at(-1)).toEqual({ kind: 'connected', email: HIS.clientId });
  });

  it('saving the same id again keeps the sign-in', async () => {
    const c = connections();
    const choice = createClientChoice({
      store: memoryStore(HIS),
      builtIn: null,
      connect: c.connect,
    });
    await choice.save({ clientId: ` ${HIS.clientId} `, clientSecret: HIS.clientSecret });
    expect(c.disconnects()).toBe(0);
    expect(c.made).toEqual([HIS.clientId]);
  });

  it('refuses a wrong paste without touching what is saved', async () => {
    const c = connections();
    const store = memoryStore(HIS);
    const choice = createClientChoice({ store, builtIn: null, connect: c.connect });
    expect(await choice.save({ clientId: 'nope', clientSecret: OTHER.clientSecret })).toEqual({
      ok: false,
      error: 'bad-id',
    });
    expect(store.value).toEqual(HIS);
    expect(c.disconnects()).toBe(0);
  });

  it('clearing goes back to the built-in id, or to not set up', async () => {
    const c = connections();
    const store = memoryStore(HIS);
    const choice = createClientChoice({ store, builtIn: null, connect: c.connect });
    await choice.clear();
    expect(store.value).toBeNull();
    expect(c.disconnects()).toBe(1);
    expect(await choice.source()).toBe('none');
    expect(await choice.connection.status()).toEqual({ kind: 'not-set-up' });

    const c2 = connections();
    const withBuiltIn = createClientChoice({
      store: memoryStore(HIS),
      builtIn: BUILT_IN,
      connect: c2.connect,
    });
    await withBuiltIn.clear();
    expect(await withBuiltIn.source()).toBe('built-in');
    expect(c2.made).toEqual([HIS.clientId, BUILT_IN.clientId]);
  });
});
