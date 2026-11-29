// What the walkthrough points at (spec 140m). Each is a `data-tour` attribute on one element: a
// fixed contract between the screens and the walkthrough, so renaming a class or a label never
// breaks a stop (the product-tour-onboarding-ui skill, "Stable anchors first"). The built-app test
// in tests/layout/walkthrough.spec.ts checks that each one is on screen at its stop.

export const TOUR_ANCHORS = [
  'sidebar',
  'home-numbers',
  'bank-import',
  'to-review-page',
  'transactions-page',
  'rules-page',
  'reports-page',
  'shared-sheets-page',
  'settings-backups',
  'help-nav',
] as const;

export type TourAnchor = (typeof TOUR_ANCHORS)[number];

/** Spread onto the element a stop points at: `<nav {...tourAnchor('sidebar')}>`. */
export function tourAnchor(id: TourAnchor): { readonly 'data-tour': TourAnchor } {
  return { 'data-tour': id };
}
