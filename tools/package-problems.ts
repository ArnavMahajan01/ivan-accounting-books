// What must never be inside the packaged app (spec 014, risk B2): the developer's home path in
// any file, a `.env` file anywhere, and the project's own tests, tools, private references or
// wireframes. Folder names are checked only in the app's own files, because dependencies may
// ship a folder called tests that is harmless.

export interface PackagedFile {
  /** Path inside the package, starting with `/`. */
  readonly path: string;
  /** True for files inside a dependency (`node_modules`). */
  readonly inDependency: boolean;
  readonly read: () => Buffer;
}

export interface PackageProblem {
  readonly path: string;
  readonly reason: 'home-path' | 'env-file' | 'forbidden-folder' | 'google-client-id';
}

const FORBIDDEN_FOLDERS = new Set(['tests', 'tools', 'references', 'wireframe', 'context']);
const ENV_FILE = /(^|\/)\.env(\.[^/]*)?$/;

export function findPackageProblems(
  files: Iterable<PackagedFile>,
  homeDir: string,
): PackageProblem[] {
  const home = Buffer.from(homeDir, 'utf8');
  const problems: PackageProblem[] = [];
  for (const file of files) {
    if (ENV_FILE.test(file.path)) problems.push({ path: file.path, reason: 'env-file' });
    const segments = file.path.split('/').filter((s) => s !== '');
    if (!file.inDependency && segments.slice(0, -1).some((s) => FORBIDDEN_FOLDERS.has(s))) {
      problems.push({ path: file.path, reason: 'forbidden-folder' });
    }
    if (file.read().includes(home)) problems.push({ path: file.path, reason: 'home-path' });
  }
  return problems;
}

// A real Google OAuth client id: the project number, a dash, a long random part, then the domain.
// The app's own in-memory id and its help text name the domain without that shape.
const GOOGLE_CLIENT_ID = /\d{6,}-[a-z0-9]{16,}\.apps\.googleusercontent\.com/;

/**
 * The client's build (spec 144a) holds no Google client id in the app's own files: he uses his own
 * Google project, entered in the app, never one built in (decisions/google-project-owner.md).
 */
export function findClientIdProblems(files: Iterable<PackagedFile>): PackageProblem[] {
  const problems: PackageProblem[] = [];
  for (const file of files) {
    if (file.inDependency) continue;
    if (GOOGLE_CLIENT_ID.test(file.read().toString('latin1'))) {
      problems.push({ path: file.path, reason: 'google-client-id' });
    }
  }
  return problems;
}
