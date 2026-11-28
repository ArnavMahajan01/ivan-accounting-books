import { Building2, CircleCheck, Cloud, Landmark, Upload } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { bridge } from '../bridge';
import { useBooksState } from '../books-state';
import { Button } from '../components/Button';
import { useImport } from '../import/ImportProvider';
import { routeHref } from '../routes';
import './HomePage.css';

interface Step {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly detail: string;
  /** Null while it is not known yet. */
  readonly done: boolean | null;
  readonly action: { readonly label: string; readonly run: () => void };
}

interface Facts {
  readonly bankAccounts: number | null;
  readonly google: 'connected' | 'not-set-up' | 'not-connected' | null;
}

const goTo = (route: 'settings') => () => {
  window.location.hash = routeHref(route);
};

/**
 * What Home shows for books with nothing posted yet (the "Brand-new book" state of Home, Option 2,
 * Next Steps): each step with its button, ticked once done (spec 140b).
 */
export function GettingStarted({ linesToReview }: { readonly linesToReview: number }) {
  const { state } = useBooksState();
  const { start } = useImport();
  const [facts, setFacts] = useState<Facts>({ bankAccounts: null, google: null });

  useEffect(() => {
    let live = true;
    const api = bridge();
    void Promise.all([api['bankAccounts.settings']({}), api['google.getStatus']({})])
      .then(([banks, google]) => {
        if (!live) return;
        setFacts({
          bankAccounts: banks.ok ? banks.value.accounts.filter((a) => a.active).length : null,
          google: !google.ok
            ? null
            : google.value.kind === 'not-set-up'
              ? 'not-set-up'
              : google.value.kind === 'not-connected'
                ? 'not-connected'
                : 'connected',
        });
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, []);

  const businessSet = state === null ? null : state.businessName !== null;
  const steps: Step[] = [
    {
      icon: Building2,
      title: 'Set up your business',
      detail: 'Your business name, ABN, GST basis and BAS frequency.',
      done: businessSet,
      action: { label: 'Set up', run: goTo('settings') },
    },
    {
      icon: Landmark,
      title: 'Add your bank accounts',
      detail: 'Each account by name, its bank, and the last four digits of its number.',
      done: facts.bankAccounts === null ? null : facts.bankAccounts > 0,
      action: { label: 'Add', run: goTo('settings') },
    },
    {
      icon: Upload,
      title: 'Import a statement',
      detail: 'Download a statement file (OFX or CSV) from your online banking, then import it.',
      done: linesToReview > 0,
      action: {
        label: 'Import file',
        run: () => {
          window.location.hash = routeHref('bank');
          start({ kind: 'choose' });
        },
      },
    },
    {
      icon: Cloud,
      title: 'Connect Google',
      detail:
        facts.google === 'not-set-up'
          ? 'Not available in this copy of the app yet. Only needed to share sheets with your accountant.'
          : 'Only needed when you want to share sheets with your accountant.',
      // Not set up in this copy: no button, since Connect could not work.
      done:
        facts.google === null || facts.google === 'not-set-up'
          ? null
          : facts.google === 'connected',
      action: { label: 'Connect', run: goTo('settings') },
    },
  ];

  return (
    <section className="page-surface home-start" aria-labelledby="home-start-title">
      <h2 id="home-start-title" className="home-start__title">
        Getting started
      </h2>
      <ol className="home-start__list">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <li key={step.title} className="home-start__step">
              {step.done === true ? (
                <CircleCheck aria-label="Done" className="home-start__number home-start__tick" />
              ) : (
                <span className="home-start__number" aria-hidden="true">
                  {index + 1}
                </span>
              )}
              <Icon aria-hidden="true" className="home-start__icon" />
              <div className="home-start__text">
                <span className="home-start__step-title">{step.title}</span>
                <span className="home-start__detail">{step.detail}</span>
              </div>
              {step.done === true ? (
                <span className="home-start__later">Done</span>
              ) : (
                step.done === false && (
                  <Button size="small" onClick={step.action.run}>
                    {step.action.label}
                  </Button>
                )
              )}
            </li>
          );
        })}
      </ol>
      <p className="home-start__done">
        <CircleCheck aria-hidden="true" className="home-start__done-icon" />
        Your books are set up on this Mac and work offline.
      </p>
    </section>
  );
}
