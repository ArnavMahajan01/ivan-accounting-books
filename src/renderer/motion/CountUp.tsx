// Money and counts that count to a new value (spec 140v). While counting, screen readers get the
// final value only, never the steps in between.

import type { ReactNode } from 'react';
import { asCents, type Cents } from '@shared/money';
import { Amount } from '../components/Amount';
import { useCountUp } from './use-count-up';
import './motion.css';

function Counting({ steps, final }: { readonly steps: ReactNode; readonly final: ReactNode }) {
  return (
    <span className="count-up">
      <span aria-hidden="true">{steps}</span>
      <span className="visually-hidden">{final}</span>
    </span>
  );
}

interface Remember {
  /** Count from the last value shown in this session (use-count-up.ts). */
  readonly rememberAs?: string;
}

export function CountUpAmount({ cents, rememberAs }: { readonly cents: Cents } & Remember) {
  const shown = useCountUp(cents, rememberAs);
  if (shown === cents) return <Amount cents={cents} />;
  return <Counting steps={<Amount cents={asCents(shown)} />} final={<Amount cents={cents} />} />;
}

export function CountUpNumber({ value, rememberAs }: { readonly value: number } & Remember) {
  const shown = useCountUp(value, rememberAs);
  if (shown === value) return <span className="amount">{value}</span>;
  return (
    <Counting
      steps={<span className="amount">{shown}</span>}
      final={<span className="amount">{value}</span>}
    />
  );
}
