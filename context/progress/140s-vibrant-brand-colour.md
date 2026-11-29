# 140s: A More Vibrant Brand Colour

Spec: [140s](../feature-specs/11-demo-9-settings-help-backup/140s-vibrant-brand-colour.md)
Status: Done
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- A first try (Violet, `#6D28D9`) was picked by hand; the author asked for the skills to choose. UI UX Pro Max's palette search gave finance, invoicing, SaaS and analytics palettes; five candidates were built as full light and dark sets, applied to the running app, and judged with Impeccable's Operate rules. Indigo and coral was chosen: vibrant, not bank-blue, the confirmed coral main action kept, green left to success. The board with all ten screens: `context/brand/palette-options.html` (and `.png`, screens in `context/brand/palette-screens/`).
- `tokens.css`: brand `#4f46e5` (dark `#a5b4fc`), background `#e4e4f7` (dark `#0c0d1f`), text `#15163a`, coral accent kept; the scrim and raised shadow in the new ink.
- `theme-options.css`: Indigo added as current, Violet and Harbour kept. `ui-context.md` and `DESIGN.md` updated.
- The logo kit, its PNGs, the `.icns`, `build/icon.icns` and the Dock PNG recoloured.

## Verified

- Contrast measured for all five candidates in light and dark; Indigo's lowest pair is 4.63:1.
- Each candidate looked at in the running app (Home light, To review dark); the board keeps the ten screenshots.
- `npm run test:layout` passes with Indigo (4 tests); Transactions at 1280 looked at. `npm run check`: typecheck and lint pass; 1,425 of 1,426 tests pass. The one failure is `settings.test.tsx` "says what needs attention": its sample backup date becomes more than 7 days old on 2026-11-29 after 09:14, so a second attention line appears. It depends on the real clock, was not caused by this spec, and was reported to the author.
- `npm run format:check` clean.

**Not checked:** every page in dark by eye; the guide images (still teal); a colour-vision simulation.

## Notes

- UI UX Pro Max's `--design-system` query for this product returned a wellness palette and spa fonts (a misroute its own instructions warn of); only its `--domain color` results were used.
- Follow-ups: retake the guide images; the diagrams keep their colours.
