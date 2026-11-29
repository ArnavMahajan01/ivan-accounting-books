# 140r: The App's Name and Icon: Plumb

The author chose the name Plumb and its logo (2026-11-29, `context/brand/`) and asked for them in the app now. The app was "Accounting Books", a working title, with Electron's own icon. The name decides the data folder and Keychain access, so it is changed before go-live and never after.

**Client sees:** "Plumb" as the app's name, the window title, the sidebar name of new books and the Help menu; the Plumb icon in the Dock and Finder; backups and exports named "Plumb".

## Depends On

- 010, 013, 136, 139; `context/brand/kit/` (the logo kit)

## Implementation

1. `package.json` `productName` and `electron-builder.yml` `productName`, `appId` (`app.plumb.desktop`) and `mac.icon` (`build/icon.icns`, copied from the kit). The package's internal `name` stays.
2. `src/main/index.ts`: window title; export folder "Plumb export …"; in a development run (not packaged) the Dock icon from `resources/plumb-dock.png`.
3. User-facing text: `index.html` title, the sidebar's fallback name, "Plumb Help" in the menu, the Google sign-in done page, the full export's README, the Ready formulas and published-sheet headings, the Google Drive folder and its wording (after the other session's Google specs are committed).
4. Backups are named "Plumb …"; ones named "Accounting Books …" are still found, restored and kept by the retention rule.
5. Unchanged on purpose: internal ids (`TAB_MARKER`, `PROTECTION_MARK`, the invoice exchange format `accounting-books-invoices`, the `.abbackup` extension).

## Rules And Edge Cases

- The data folder becomes `~/Library/Application Support/Plumb` (and `Plumb Dev`). Books in the old folders are not moved; nothing is deleted.
- A new appId means new Keychain items: a backup key or Google sign-in made under the old name is not found. Pre go-live only (no client data exists).
- `npm run dev` runs a renamed copy of Electron, `.dev-app/Plumb Dev.app` (made by `tools/dev-app.ts`, git-ignored, re-signed ad hoc, remade when Electron or the icon changes), through electron-vite's `ELECTRON_EXEC_PATH`, so the menu bar, Dock and Command-Tab say Plumb Dev. Tests and packaging still use node_modules' Electron.

## Check When Done

- `npm run package` makes `release/mac-arm64/Plumb.app` with the Plumb icon; the package check and `npm run test:e2e` pass.
- `npm run dev` shows the Plumb icon in the Dock.
- `npm run check` passes.
