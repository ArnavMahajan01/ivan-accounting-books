# 140p: A Polish Pass Over Every Page

Spec: [140p](../feature-specs/11-demo-9-settings-help-backup/140p-polish-pass.md)
Status: Done with known issues: motion added; the layout findings below are listed for the author, not fixed
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

Motion, from the motion-design skill (Corporate) and Impeccable's `animate` reference for app screens: only feedback and state, 100 to 200 ms, nothing moving by itself, and everything off under reduced motion through the existing `--motion-duration` token (no new token, so `tokens.css` was not touched).

- `Button.css`: pressing a button scales it to 97% for about 0.1 s (`calc(var(--motion-duration) / 2)`).
- `Sheet.css`: the backdrop fades in as the sheet comes down.
- `SidePanel.css`: the panel slides in a few pixels from the right edge it sits against.
- `ErrorMessage.css`: an error arrives with a short drop and fade, where the problem is.
- `Table.css` (clickable rows) and `Sidebar.css` (items): the hover colour eases in about 0.1 s.
- The one authored moment is the walkthrough's cut-out moving from stop to stop (140m).

## Critique and audit (Impeccable, Operate mode, launcher not used)

Looked at the `npm run test:layout` screenshots at 1100 wide, light, for Transactions, Profit and loss, Help, Settings and the walkthrough stops; 1700 dark for Settings and the Google setup steps. No P0 (broken or unreadable) or P1 finding. P2, for the author, each needing a layout change beyond tokens and spacing:

1. **Transactions at 1100:** Select wraps onto a line of its own under the filters. Type and Payee wrap to two or three lines, so rows are tall.
2. **Profit and loss:** Export CSV, Export PDF and Publish to Google Sheets sit on a second row below the period, apart from the title bar's buttons: two rows of actions.
3. **Colour** is being changed by the 140s work (indigo brand) at the same time, so it was not judged here.

## Verified

- `npm run test:layout`: all 5 built-app tests pass, the sweep with every page, sheet and panel at four sizes.
- `npm run check`: 1445 of 1446 pass; the failure is the clock-dependent `settings.test.tsx` "says what needs attention" (see 140k).

**Not checked:** the motion frame by frame. Impeccable's `motion-capture` needs its launcher, which the project does not run (`impeccable/SOURCE.md`). Reduced motion relies on the existing token rule, not on a new test.
