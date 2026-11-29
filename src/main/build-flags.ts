// Flags fixed when the app is built.

/** The build handed to the client (`npm run package:client`, spec 144a), not a demo build. */
export const CLIENT_BUILD = import.meta.env.MAIN_VITE_CLIENT_BUILD === '1';

// Whether this build can load and clear sample data. On in development and demo builds. The
// client's build turns it off, which hides the Developer section in Settings and the first-launch
// choice, and makes the main process refuse both calls (spec 150).
export const SAMPLE_DATA_SWITCH = !CLIENT_BUILD;
