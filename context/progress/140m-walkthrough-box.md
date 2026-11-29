# 140m: The Walkthrough Box: Spotlight, Arrow, Back, Next, Skip

Spec: [140m](../feature-specs/11-demo-9-settings-help-backup/140m-walkthrough-box.md)
Status: Done (seen on screen with its stops in 140n)
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- `src/renderer/walkthrough/tour-anchors.ts`: the ten `data-tour` anchors as a typed list, and `tourAnchor(id)` to put one on an element. A stop cannot name an anchor that is not in the list.
- `WalkthroughBox.tsx`: a portal over the window. The lit cut-out is a transparent box whose shadow is the scrim, with a brand-coloured ring; the box sits on the side with the most room (`place`, a pure function), inside the window, with an arrow towards the cut-out. It waits up to 1.5 s for a page to draw the element, scrolls it into view, and places itself again on resize. With no anchor, or none on screen, the box sits in the middle over a plain scrim.
- In the box: "2 of 11", the title, text, optional Do and Don't lines, Skip walkthrough, Back (not on the first stop), Next or Finish. Focus starts on Next (Return goes on); right and left arrows go on and back; Escape skips; Tab stays inside; focus goes back to where it was when the walkthrough ends. `role="dialog"`, `aria-modal`, named by the title and described by the text. A click on the dimmed area does nothing.
- `walkthrough.css`: tokens only. The cut-out and box slide with `--motion-duration` and `--motion-easing` (transform, width and height), which reduced motion already turns off in `tokens.css`. Corporate motion, as the motion-design skill's `SOURCE.md` says.
- No tour library, as the product-tour skill's own check suggests for one user and a codebase we control.
- The spec's "a test checks every id is used" is done in 140n's built-app test, which checks each anchor is on screen at its stop (the skill's "CI smoke test"), since a renderer test cannot read the source files.

## Verified

- `walkthrough-box.test.tsx` (10 tests): placement beside, left, below, above and inside the window; dialog name, count, Do and Don't; Next, Back and Skip; no Back on the first stop and Finish on the last; Return, arrows and Escape; Tab wraps inside; the middle box when the anchor is not on screen.
- Typecheck and lint pass.

**Not yet looked at by eye:** done in 140n with the real stops.
