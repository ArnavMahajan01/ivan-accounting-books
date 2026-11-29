import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { WALKTHROUGH_FILE, loadWalkthrough, saveWalkthrough } from './walkthrough';

let dir: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'walkthrough-'));
});
afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

describe('whether the walkthrough was seen (spec 140l)', () => {
  it('is not seen with no file', () => {
    expect(loadWalkthrough(dir)).toEqual({ state: 'not-seen', googleStepsSkipped: false });
  });

  it('keeps each state, and the Google steps skipped', () => {
    for (const state of ['finished', 'skipped', 'not-seen'] as const) {
      saveWalkthrough(dir, { state, googleStepsSkipped: state === 'skipped' });
      expect(loadWalkthrough(dir)).toEqual({ state, googleStepsSkipped: state === 'skipped' });
    }
  });

  it('reads a file it cannot trust as not seen', () => {
    for (const text of [
      'not json',
      '{"state":"half-way","googleStepsSkipped":false}',
      '{"state":"finished"}',
      '{"state":"finished","googleStepsSkipped":false,"extra":1}',
    ]) {
      writeFileSync(join(dir, WALKTHROUGH_FILE), text);
      expect(loadWalkthrough(dir)).toEqual({ state: 'not-seen', googleStepsSkipped: false });
    }
  });
});
