// A circle and a tick that draw themselves (spec 140v): the moment something is finished, such as
// To review emptied or an account reconciled. Decorative: the words beside it say what happened.

import './motion.css';

export function DoneCheck({ size = 'regular' }: { readonly size?: 'regular' | 'small' }) {
  return (
    <svg
      className={`done-check done-check--${size}`}
      viewBox="0 0 52 52"
      aria-hidden="true"
      focusable="false"
    >
      <circle className="done-check__circle" cx="26" cy="26" r="23" pathLength="1" />
      <path className="done-check__tick" d="M15 27 l7.5 7.5 L37 19" pathLength="1" />
    </svg>
  );
}
