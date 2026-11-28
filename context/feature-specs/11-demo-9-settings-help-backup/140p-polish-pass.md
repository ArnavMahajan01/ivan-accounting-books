# 140p: A Polish Pass Over Every Page

The author asked on 2026-11-29 that the whole app look really good and convincing. Impeccable passes were skipped at the author's request in folders 07 and 08. This is one pass over every page with the UI skills, including motion.

**Client sees:** the same pages, more consistent and finished: spacing, type, states, small motion on actions.

## Depends On

- 019a (the motion skill), 140n (so the walkthrough is included)

## Implementation

1. For each page in `src/shared/pages.ts`, and the walkthrough and Google steps: run Impeccable `critique` and `audit` (Operate mode), and check UI UX Pro Max's UX guidelines for its forms and tables. Write the findings in `context/progress/140p-polish-pass.md`, page by page.
2. Fix the findings that need only tokens, spacing, type, states and existing components. A finding that needs a new component or a new token is listed for the author instead.
3. Motion, guided by the `motion-design` skill: a short response to an action (a sheet opening, a row posted, a toast), from the token motion lengths, off under reduced motion. Nothing moves by itself. No animation library.
4. Then Impeccable `polish` once over the whole app.

## Rules And Edge Cases

- `ui-context.md` outranks every skill (`decisions/ui-and-wireframe-skills.md`). The calm Mac-native look stays.
- Screenshots for the findings use sample data only.

## Scope Limits

- No new pages, no new features, no change to what any page does.
- No new brand (client question 15 is still open).

## Check When Done

- The progress file lists each page's findings and what was fixed.
- `npm run test:layout` passes, and its screenshots were looked at in light and dark.
- Reduced motion on (System Settings, Accessibility, Display): nothing moves.
- The checks in `README.md` ("Every Spec") pass.
