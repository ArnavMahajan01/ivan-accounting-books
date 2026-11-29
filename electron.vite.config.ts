import { createHash } from 'node:crypto';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'electron-vite';
import { contentSecurityPolicy } from './src/main/csp';

// React Fast Refresh injects one fixed inline script while developing. It is allowed by its
// hash, so the policy never allows inline scripts in general.
const refreshPreamble = react.preambleCode.replace('__BASE__', '/');
const refreshPreambleHash = `sha256-${createHash('sha256').update(refreshPreamble).digest('base64')}`;

// `--mode client` is the build handed to the client (`npm run package:client`, spec 144a): no
// sample data switch, and no built-in Google client id, whatever `.env` holds. He uses his own
// Google project (decisions/google-project-owner.md), so the author's test id never reaches his Mac.
const clientDefines = {
  'import.meta.env.MAIN_VITE_CLIENT_BUILD': JSON.stringify('1'),
  'import.meta.env.MAIN_VITE_GOOGLE_CLIENT_ID': 'undefined',
  'import.meta.env.MAIN_VITE_GOOGLE_CLIENT_SECRET': 'undefined',
};

export default defineConfig(({ mode }) => ({
  main: {
    resolve: { tsconfigPaths: true },
    ...(mode === 'client' ? { define: clientDefines } : {}),
  },
  preload: {
    resolve: { tsconfigPaths: true },
    build: {
      // A sandboxed preload must be one self-contained CommonJS file.
      externalizeDeps: false,
      rolldownOptions: { output: { format: 'cjs', entryFileNames: '[name].cjs' } },
    },
  },
  renderer: {
    resolve: { tsconfigPaths: true },
    plugins: [react()],
    server: {
      headers: {
        'Content-Security-Policy': contentSecurityPolicy({
          development: true,
          scriptHashes: [refreshPreambleHash],
        }),
      },
    },
  },
}));
