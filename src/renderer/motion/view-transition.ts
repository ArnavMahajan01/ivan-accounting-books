// Smooth changes between two states of the window (spec 140v), with the browser's own View
// Transitions: the old view is captured, the change is made at once, and the two are blended by
// the rules in motion.css. Elements sharing a `view-transition-name` move from one place to the
// other, such as the sidebar's highlight or a row growing into its panel.
//
// Where the browser has none (the unit tests' DOM) or the Mac asks for reduced motion, the change
// is simply made.

import { flushSync } from 'react-dom';

export function reducedMotion(): boolean {
  return (
    typeof window.matchMedia !== 'function' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Makes a change to the screen, blended from the old view to the new one. */
export function withViewTransition(change: () => void): void {
  if (typeof document.startViewTransition !== 'function' || reducedMotion()) {
    change();
    return;
  }
  // flushSync, so React has drawn the new state before the browser captures it.
  document.startViewTransition(() => {
    flushSync(change);
  });
}

/** What a row or figure grows into: the side panel, or the sheet of a figure's lines (motion.css). */
const DETAIL = 'detail';
const DETAIL_TARGETS = '.side-panel, .sheet:has(.drill)';

/**
 * Opens a detail so that it grows out of what was clicked (spec 140v): the clicked row or figure
 * is named for a moment, the detail carries the same name, and the browser moves one into the
 * other. If a detail is already open, the old one simply blends into the new one.
 */
export function growFrom(source: Element | null, open: () => void): void {
  if (typeof document.startViewTransition !== 'function' || reducedMotion()) {
    open();
    return;
  }
  const alreadyOpen = document.querySelector(DETAIL_TARGETS) !== null;
  const named = !alreadyOpen && source instanceof HTMLElement ? source : null;
  if (named !== null) named.style.viewTransitionName = DETAIL;
  const root = document.documentElement;
  root.classList.add('growing');
  const transition = document.startViewTransition(() => {
    if (named !== null) named.style.viewTransitionName = '';
    flushSync(open);
  });
  void transition.finished.finally(() => {
    root.classList.remove('growing');
  });
}
