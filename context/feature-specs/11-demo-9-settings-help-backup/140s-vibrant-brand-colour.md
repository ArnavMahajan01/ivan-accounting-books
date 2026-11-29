# 140s: A More Vibrant Brand Colour

The author asked for a more vibrant colour than the teal of spec 020, chosen with the project's UI skills rather than by hand. The palette is **Indigo**: UI UX Pro Max's indigo brand (its "Micro SaaS" palette), the coral main action confirmed at spec 020 kept, and green kept for success only, as Impeccable's rules for an app (Operate mode) ask.

**Client sees:** indigo where the app had teal (the selected sidebar item, links, focus rings, the logo and icon), a soft indigo-grey background, the coral Import file and Post buttons as before.

## Depends On

- 020, 140r; `context/theme-options.css`

## Implementation

1. Candidates from UI UX Pro Max's palette search (`--domain color`: finance, invoicing, SaaS, analytics), run by the project's rules (`python3 -I -B`, no writing flags, no client data). Its all-in-one `--design-system` answer misrouted to wellness and was not used.
2. Five candidates (indigo and coral, indigo and emerald, navy and gold, blue and amber, the earlier violet) applied to the running app on sample books, Home in light and To review in dark, and judged by Impeccable's Operate rules: colour for action, selection and state; semantic meanings kept; the confirmed accent kept. Board: `context/brand/palette-options.html`.
3. `src/renderer/styles/tokens.css`: the Indigo values in the light block and both dark blocks (kept the same); scrim and raised shadow in its ink.
4. `context/theme-options.css` (Indigo current; Violet and Harbour kept), `context/ui-context.md` Theme tables, `DESIGN.md`.
5. The logo kit, `build/icon.icns` and `resources/plumb-dock.png` recoloured (`#4F46E5`, wordmark `#15163A`).

## Rules And Edge Cases

- Every text colour, brand, success, warning and error on surface and surface-secondary, text on brand and on accent: at least 4.5:1 in light and dark (lowest 4.63, warning on the light table header).
- The skill's own Micro SaaS accent (emerald) was not used: in this app green means success and paid, and a green main action reads as a done state.

## Scope Limits

- The guide images (`guides/images/`) show the old colours until they are retaken. The diagrams keep their colours.

## Check When Done

- `npm run check` and `npm run test:layout` pass; light and dark looked at in the built app.
