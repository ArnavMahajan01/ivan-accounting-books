import { CircleCheck } from 'lucide-react';
import type { NextStep } from '@shared/views';
import { Button } from '../components/Button';
import { routeHref } from '../routes';
import { describeStep, type StepText } from './next-step-text';
import './HomePage.css';

export interface NextStepsListProps {
  readonly steps: readonly NextStep[];
  readonly upToDate: boolean;
  /** Jobs the main process knows of, such as Google asking to sign in again (spec 140a). */
  readonly extra?: readonly StepText[];
}

/** Home's to-do list (wireframe W03, Option 2): one job per row, with one button. Done jobs are ticked. */
export function NextStepsList({ steps, upToDate, extra = [] }: NextStepsListProps) {
  // Jobs still to do come first, then the extra ones, then the ticked ones.
  const rows = [
    ...steps.filter((s) => s.state !== 'done').map((s) => ({ text: describeStep(s), done: false })),
    ...extra.map((text) => ({ text, done: false })),
    ...steps.filter((s) => s.state === 'done').map((s) => ({ text: describeStep(s), done: true })),
  ];
  const caughtUp = upToDate && extra.length === 0;
  if (rows.length === 0) {
    return (
      <div className="home-todo__empty">
        <CircleCheck aria-hidden="true" className="home-todo__empty-icon" />
        <p className="home-todo__empty-title">You are up to date.</p>
        <p className="home-todo__empty-note">
          Jobs, such as reviewing bank lines, appear here when there is something to do.
        </p>
      </div>
    );
  }
  return (
    <>
      <ol className="home-todo__list">
        {rows.map(({ text, done }, index) => (
          <li key={`${text.title}-${String(index)}`} className="home-todo__row">
            {done ? (
              <CircleCheck aria-label="Done" className="home-todo__tick" />
            ) : (
              <span className="home-todo__number" aria-hidden="true">
                {index + 1}
              </span>
            )}
            <div className="home-todo__text">
              <span
                className={done ? 'home-todo__title home-todo__title--done' : 'home-todo__title'}
              >
                {text.title}
              </span>
              <span className="home-todo__detail">{text.detail}</span>
            </div>
            {text.action !== null && (
              <Button
                size="small"
                onClick={() => {
                  window.location.hash = routeHref(text.action?.route ?? 'home');
                }}
              >
                {text.action.label}
              </Button>
            )}
          </li>
        ))}
      </ol>
      {caughtUp && <p className="home-todo__caught-up">You are up to date.</p>}
    </>
  );
}
