# 140o: Play The Walkthrough Again, And Its Guide

The walkthrough shows once (spec 140n). The client can play it again when he wants a reminder, from Settings and from Help.

**Client sees:** **Play the walkthrough again** in Settings, About card, and at the top of Help. The guide "Getting started" mentions it.

## Depends On

- 140n, 140k, 140 (the settings guide)

## Implementation

1. `src/renderer/pages/SettingsPage.tsx`, About card: **Play the walkthrough again**. It starts at stop 1 on Home, and at the end offers the Google box again only if Google is still not set up.
2. `src/renderer/pages/HelpPage.tsx`: the same button above the guide list.
3. Settings, Google card: **Set up Google…** stays the way to the Google steps on their own (spec 140k).
4. Guide `guides/getting-started.json`: a line on the walkthrough and where to play it again. Follow `context/guide-writing-rules.md`.

## Scope Limits

- No choice of which stop to start from.

## Check When Done

- After the walkthrough was finished, Settings, Play the walkthrough again starts it at stop 1; Help's button does the same.
- The guide text matches the app.
- The checks in `README.md` ("Every Spec") pass.
