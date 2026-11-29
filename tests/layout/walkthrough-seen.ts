// The first-launch walkthrough (spec 140n) covers the window in a new data folder. Tests that are
// about something else mark it as already seen, exactly as the app would after Finish.

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

export function markWalkthroughSeen(dataDir: string): void {
  writeFileSync(
    join(dataDir, 'walkthrough.json'),
    `${JSON.stringify({ state: 'finished', googleStepsSkipped: false })}\n`,
  );
}
