// Makes `.dev-app/Plumb Dev.app` for `npm run dev`: a copy of the Electron.app in node_modules, named
// Plumb Dev and given the Plumb icon, then signed again on this Mac (ad hoc), because changing its
// Info.plist breaks Electron's own signature. macOS takes the name in the menu bar, the Dock and
// Command-Tab from the app bundle, so without this a development run says "Electron" (spec 140r).
// The packaged app and the tests are unaffected: they use their own Electron. Development only:
// `.dev-app/` is git-ignored and never packaged. The copy is remade only when Electron or the icon
// changes.

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE = join('node_modules', 'electron', 'dist', 'Electron.app');
const FOLDER = '.dev-app';
const APP = join(FOLDER, 'Plumb Dev.app');
const STAMP = join(FOLDER, 'stamp.txt');
const ICON = join('build', 'icon.icns');
const NAME = 'Plumb Dev';
const BUNDLE_ID = 'app.plumb.desktop.dev';

if (process.platform !== 'darwin') {
  process.exit(0);
}

const electronVersion = readFileSync(join('node_modules', 'electron', 'dist', 'version'), 'utf8');
const iconHash = createHash('sha256').update(readFileSync(ICON)).digest('hex');
const wanted = `${electronVersion.trim()} ${iconHash}`;

if (existsSync(APP) && existsSync(STAMP) && readFileSync(STAMP, 'utf8') === wanted) {
  process.exit(0);
}

rmSync(APP, { recursive: true, force: true });
mkdirSync(FOLDER, { recursive: true });
// -c clones the files on APFS, so the copy takes no extra disk space; -R keeps the bundle's links.
execFileSync('cp', ['-Rc', SOURCE, APP]);

const plist = join(APP, 'Contents', 'Info.plist');
for (const command of [
  `Set :CFBundleName ${NAME}`,
  `Set :CFBundleDisplayName ${NAME}`,
  `Set :CFBundleIdentifier ${BUNDLE_ID}`,
]) {
  execFileSync('/usr/libexec/PlistBuddy', ['-c', command, plist]);
}
copyFileSync(ICON, join(APP, 'Contents', 'Resources', 'electron.icns'));
execFileSync('codesign', ['--force', '--deep', '--sign', '-', APP], { stdio: 'ignore' });
writeFileSync(STAMP, wanted);
console.log(`Made ${APP} for development.`);
