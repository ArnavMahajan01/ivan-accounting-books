# 140u: Hover on Everything Clickable, and a Page Fade

Spec: [140u](../feature-specs/11-demo-9-settings-help-backup/140u-hover-and-page-motion.md)
Status: Done
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- Tokens `--color-hover` and `--color-link-hover`.
- Report rows with lines tint and open from anywhere on the row; Reports list rows open from anywhere; "< Reports" and "< Contacts" are pills with a hover tint and an arrow nudge.
- Hover added to the 14 clickable elements that had none (found by a script listing every button and link class with no `:hover` rule).
- Each page fades and rises in when it opens.

## Verified

- `reports.test.tsx`: a click on an account's name opens its lines; a total row is not clickable.
- Looked at in the built app at 1280: the Reports list row hover, a profit and loss row hover (light and dark), "< Reports" hover, and a row click opening its lines.
- `npm run check` and `npm run test:layout`: see the commit's report.

## Notes

- No motion library: the motion here is short feedback, which CSS and the motion tokens cover, off under reduced motion. Framer Motion (now `motion`) would add a dependency for spring and layout animations the app does not use.
