// A number that counts to its new value when it changes (spec 140v): Home's figures after an
// import, a report's totals for another period, the difference while reconciling. The first value
// shows at once; only a change is counted. Off under reduced motion.
//
// A figure that is drawn again each time its page opens (Home's) passes `rememberAs`: it then
// counts from what was last shown in this session, or from zero the first time the app opens.

import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from './view-transition';

/** How long a count takes, in ms: long enough to see, short enough not to wait for. */
export const COUNT_MS = 600;

// Fast at first, slow to land (an ease-out), so the eye settles on the final figure.
const easeOut = (t: number) => 1 - (1 - t) ** 3;

const lastShown = new Map<string, number>();

/** The value to show now. Whole numbers only (cents or counts), so every step is exact. */
export function useCountUp(value: number, rememberAs?: string): number {
  const startAt =
    rememberAs === undefined || reducedMotion() ? value : (lastShown.get(rememberAs) ?? 0);
  const [shown, setShown] = useState(startAt);
  const from = useRef(startAt);
  const shownRef = useRef(startAt);

  useEffect(() => {
    if (rememberAs !== undefined) lastShown.set(rememberAs, value);
  }, [rememberAs, value]);

  useEffect(() => {
    if (value === shownRef.current) return;
    if (reducedMotion() || typeof window.requestAnimationFrame !== 'function') {
      shownRef.current = value;
      setShown(value);
      return;
    }
    from.current = shownRef.current;
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_MS);
      const next = t === 1 ? value : Math.round(from.current + (value - from.current) * easeOut(t));
      shownRef.current = next;
      setShown(next);
      if (t < 1) frame = window.requestAnimationFrame(step);
    };
    frame = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [value]);

  return shown;
}
