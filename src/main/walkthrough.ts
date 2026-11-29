// The first-launch walkthrough, seen or not (spec 140l). A choice about the person on this Mac,
// not about one set of books, so it is kept beside the appearance, and loading or clearing the
// sample books, or restoring a backup, never resets it. The file is outside input, so it is
// checked with Zod; a missing or broken file reads as not seen.

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { WALKTHROUGH_NOT_SEEN, walkthroughSchema, type Walkthrough } from '@shared/walkthrough';

export const WALKTHROUGH_FILE = 'walkthrough.json';

export function loadWalkthrough(dataDir: string): Walkthrough {
  try {
    const parsed = walkthroughSchema.safeParse(
      JSON.parse(readFileSync(join(dataDir, WALKTHROUGH_FILE), 'utf8')),
    );
    return parsed.success ? parsed.data : WALKTHROUGH_NOT_SEEN;
  } catch {
    return WALKTHROUGH_NOT_SEEN;
  }
}

export function saveWalkthrough(dataDir: string, walkthrough: Walkthrough): void {
  writeFileSync(join(dataDir, WALKTHROUGH_FILE), `${JSON.stringify(walkthrough)}\n`, {
    mode: 0o600,
  });
}
