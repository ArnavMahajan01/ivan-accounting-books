import { useSyncExternalStore } from 'react';
import { withViewTransition } from './motion/view-transition';
import { routeFromHash, routeHref, type RouteId } from './routes';

// One listener for the whole window, so a change of page is drawn once, inside one view
// transition (spec 140v): the sidebar's highlight slides and the page fades, instead of each
// part of the screen catching the change on its own.
const listeners = new Set<() => void>();
let current = typeof window === 'undefined' ? '' : window.location.hash;

function onHashChange(): void {
  const next = window.location.hash;
  if (next === current) return;
  withViewTransition(() => {
    current = next;
    for (const listener of listeners) listener();
  });
}

function subscribe(listener: () => void): () => void {
  if (listeners.size === 0) {
    current = window.location.hash;
    window.addEventListener('hashchange', onHashChange);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener('hashchange', onHashChange);
  };
}

/** The address hash, kept current. Back and forward work, and a reload keeps the page. */
export function useHash(): string {
  return useSyncExternalStore(subscribe, () =>
    listeners.size === 0 ? window.location.hash : current,
  );
}

/** The current page, from the address hash. */
export function useRoute(): [RouteId, (id: RouteId) => void] {
  const route = routeFromHash(useHash());
  const navigate = (id: RouteId) => {
    window.location.hash = routeHref(id);
  };
  return [route, navigate];
}
