# 05: Folder 02, Demo 1: The App Opens (specs 020 to 029)

## What was built

| Spec | What |
|---|---|
| 020 | Design tokens: colours, sizes, radii, motion, light and dark, contrast measured |
| 021 | Basic components: Button, Badge, Amount, DateCell |
| 022 | The shared Table (right-aligned amounts with tabular figures, fit columns, selection) |
| 023 | Feedback components: EmptyState, Sheet, ConfirmDialog, ErrorMessage, SampleDataLabel |
| 024 | App layout: the left sidebar, the toolbar on each page, a solid page surface |
| 025 | Every page, at first with its empty state ("Coming in a later version") |
| 026 | Mac menus and keyboard shortcuts, from one list in `src/shared/shortcuts.ts` |
| 027 | The guide format (JSON in `guides/`) and the Getting started guide |
| 028 | The Help page with search and a reader |
| 029 | **The demo itself: not done.** Skipped at your instruction while the ledger was built |

**Today the pages are no longer empty.** Folders 04 to 11 filled them. So Demo 1 as written (an app
with empty pages) cannot be shown any more from this branch. If you still want a Demo 1, show the
shell (window, sidebar, menus, light and dark, Help) on **his own empty books**, then go straight
into Demo 2. Or fold Demo 1 into Demo 2. Your call; see file 17.

## The walk (about 10 minutes)

1. Open the packaged app (or `npm run dev`). If it is the first launch, you see the choice: **Start
   with sample data** or **Start my own books**. For this walk choose **Start with sample data**.
2. **The window.** Resize it from small to large. The smallest size is about 1100 wide. Nothing
   should scroll sideways, no column should be cut off, no heading should sit away from its figures.
   Close and reopen: the window comes back at the same size and place.
3. **The sidebar.** The pages, in order:
   Home, To review, Bank, Transactions, Accounts, Reports, Rules, Invoices, Contacts, Shared sheets,
   Accountant changes, Settings, Help. Click each one. Each page has its title as the main heading,
   "Sample data" beside it, and a toolbar.
4. **Shortcuts.** Try each:

   | Keys | Opens |
   |---|---|
   | Command-1 | Home |
   | Command-2 | To review |
   | Command-3 | Bank |
   | Command-4 | Transactions |
   | Command-5 | Accounts |
   | Command-6 | Reports |
   | Command-7 | Rules |
   | Command-8 | Invoices |
   | Command-9 | Contacts |
   | Command-comma | Settings |
   | Command-? (Command-Shift-/) | Help |
   | Control-Command-S | Show or hide the sidebar |

   **Shared sheets and Accountant changes have no number key** (folder 10 pushed them past 9). That
   is an open follow-up for you to decide.
5. **The menus.** The Mac menu bar: the app menu, File, Edit, **View** (every page by name, then
   full screen; in development also Reload and Toggle Developer Tools), Window, and **Help**
   ("Accounting Books Help"). Check the shortcut shown beside each page in View matches the table.
6. **Keyboard only.** Put the mouse away. Press Tab repeatedly on each page. Every button, field and
   link must be reached, in a sensible order, with a **visible focus ring**. Press Escape on any open
   sheet or panel: it closes, and focus goes back to where it was.
7. **Light and dark.** macOS System Settings, Appearance: Light, then Dark. The app follows. Then in
   the app: Settings, **Appearance**, **Dark**, then **Light**, then **Same as Mac**. Every page,
   table and sheet must be readable in both. No colour alone carries meaning: a negative amount has a
   minus sign.
8. **Help.** Command-?. The guide groups on the left (Getting started, Your books, Bank, To review,
   Rules, Reports and BAS, Google Sheets, Invoices and contacts, Settings and backups). Type a word,
   such as `backup`, in the search box: the list narrows. Open **Getting started**: it opens at its
   title (a bug once opened it scrolled past). Lines are a readable length.
9. **Reduced motion.** macOS System Settings, Accessibility, Display, **Reduce motion** on. Open and
   close a sheet: no slide, just there. Turn it off again.

## Developer-only: the components gallery

In `npm run dev` only, open the window's developer tools (View, Toggle Developer Tools) and in the
console type `location.hash = '#components'; location.reload()`. The gallery shows every shared
component in each state. Not in the packaged app, never for the client.

## What to check (pass or fail)

- [ ] The app opens with no warning other than the unsigned-app one.
- [ ] Every sidebar page opens, by click and by its key.
- [ ] Every menu item opens the right page.
- [ ] Tab reaches every control on every page, with a visible ring.
- [ ] Light and dark both readable, on every page.
- [ ] At 1100 wide and at full screen, nothing cut off or scrolling sideways (also `npm run test:layout`).
- [ ] Amounts right-aligned, tabular figures, minus sign for negatives.
- [ ] Help search works, a guide opens at its title.
- [ ] Reduced motion stops the motion.

## Known open items for this folder

- Spec 029 (the demo) not done; `demo-feedback.md` "Demo 1" is empty.
- Impeccable `polish` was never run on these screens. Critique and audit were run on 2026-11-24.
- The Mac menus were never seen by the design detector (they are native).
- Open P2 items from the 2026-11-24 reviews: no table of contents in a long guide.
- Getting started guide must be checked again: it used to say pages were "coming"; spec 130 says it
  no longer does. Read it for plain wording.
