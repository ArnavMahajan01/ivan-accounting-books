# 140m: The Walkthrough Box: Spotlight, Arrow, Back, Next, Skip

The building block for the walkthrough: a box that points at one part of the screen with an arrow, dims the rest, and says what it is, what to do and what not to do. Built from the app's own components and tokens, with no tour library (the `product-tour-onboarding-ui` skill's platform check, spec 019a: one user, a codebase we control, stable anchors, so a library adds a dependency for little).

**Client sees:** nothing on its own. Spec 140n gives it its stops.

## Depends On

- 019a (the product tour skill), 021 (components), 020 (tokens)

## Implementation

1. Anchors: a `data-tour="<id>"` attribute on each element a stop points at. The ids are a typed list in `src/renderer/walkthrough/tour-anchors.ts`, so a stop cannot name an anchor that does not exist (a test checks every id is used in a component).
2. `src/renderer/walkthrough/WalkthroughBox.tsx`: finds the anchor, scrolls it into view, draws a spotlight cut-out around it (the rest dimmed) and a box beside it with an arrow towards it. The box places itself on the side with room, and moves when the window is resized. With no anchor (a welcome or closing stop), it is a centred box.
3. In the box: the stop's title, a short text, an optional **Do** and **Do not** line, "4 of 11", **Back**, **Next** (or **Finish**), and **Skip walkthrough**. Back is hidden on the first stop.
4. Keyboard: focus moves into the box and stays there (focus trap). Right arrow or Return is Next, left arrow is Back, Escape is Skip. Screen readers hear the title and text (`role="dialog"`, `aria-labelledby`, `aria-describedby`).
5. Motion: the spotlight and box move to the next stop in the token motion length, and not at all under reduced motion. Tokens only, light and dark.

## Rules And Edge Cases

- A stop whose anchor is missing (a page not loaded, a hidden card) falls back to the centred box with the same text, instead of failing.
- Clicking the dimmed area does nothing, so a stray click does not skip.

## Scope Limits

- No stops, no saving. Specs 140l and 140n.
- No checklist, no segment triggers: one user.

## Check When Done

- Component tests: Next, Back, Skip and the keyboard keys call the right handlers; a missing anchor shows the centred box; focus stays in the box.
- Seen by eye in a test page at 1100 and 1700 wide, light and dark, the arrow pointing at the anchor on each side.
- The checks in `README.md` ("Every Spec") pass.
