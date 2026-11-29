// How many times a value has changed since the component first showed it (spec 140v). Used as a
// React key, it restarts a one-off animation, such as the sidebar's count bumping, on each change
// but not when the screen first opens.

import { useEffect, useRef, useState } from 'react';

export function useChanges(value: unknown): number {
  const [changes, setChanges] = useState(0);
  const last = useRef(value);
  useEffect(() => {
    if (Object.is(last.current, value)) return;
    last.current = value;
    setChanges((c) => c + 1);
  }, [value]);
  return changes;
}
