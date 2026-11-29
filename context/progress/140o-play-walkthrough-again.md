# 140o: Play The Walkthrough Again, And Its Guide

Spec: [140o](../feature-specs/11-demo-9-settings-help-backup/140o-play-walkthrough-again.md)
Status: Done
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- **Play the walkthrough again** in Settings, About card, and in Help's toolbar beside Manage tags, both calling `useWalkthrough().start()` (spec 140n): it opens Home and starts at stop 1. At the end it offers the Google step again only if Google is still not set up, as the spec says.
- Settings, Google card, Set up Google… stays the way to the Google steps on their own (140k).
- Guide `getting-started.json`, "Find your way around": one line on the walkthrough and both places to play it again.

## Verified

- `walkthrough.test.tsx`: with the walkthrough already finished, the button in Help and in Settings each starts it at the Welcome stop.
- Renderer tests for the walkthrough, pages and guides: 175 pass. Typecheck and lint pass.
- The Settings page with the new button is in `npm run test:layout`'s sweep, run again at 140p.
