// The data folder is readable by this Mac user only (spec 142, risk D1). macOS makes a new folder
// readable by every account on the Mac, so without this another user could copy the books, the
// logs or the encrypted files. The files inside need no change: nobody else can enter the folder.

import { chmodSync, mkdirSync } from 'node:fs';

export const PRIVATE_FOLDER_MODE = 0o700;

/** Creates the folder if needed, and makes it private to this user. Returns false if it could not. */
export function makePrivateFolder(dir: string): boolean {
  try {
    mkdirSync(dir, { recursive: true, mode: PRIVATE_FOLDER_MODE });
    chmodSync(dir, PRIVATE_FOLDER_MODE);
    return true;
  } catch {
    return false;
  }
}
