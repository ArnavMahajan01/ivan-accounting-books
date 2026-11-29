// Whether the first-launch walkthrough has been seen (spec 140l). Shared by the main process,
// which keeps it in a small file, and the screens, which show the walkthrough.

import { z } from 'zod';

export const WALKTHROUGH_STATES = ['not-seen', 'finished', 'skipped'] as const;
export type WalkthroughState = (typeof WALKTHROUGH_STATES)[number];

export const walkthroughSchema = z
  .object({
    state: z.enum(WALKTHROUGH_STATES),
    /** He chose Skip for now on the Google step after the walkthrough (spec 140n). */
    googleStepsSkipped: z.boolean(),
  })
  .strict();

export type Walkthrough = z.infer<typeof walkthroughSchema>;

export const WALKTHROUGH_NOT_SEEN: Walkthrough = { state: 'not-seen', googleStepsSkipped: false };
