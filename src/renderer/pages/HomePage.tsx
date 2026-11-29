import { Upload } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { BooksProblem } from '@shared/kinds';
import type { HomeSummary } from '@shared/views';
import { Button } from '../components/Button';
import { ErrorMessage } from '../components/ErrorMessage';
import { useImport } from '../import/ImportProvider';
import { PageToolbar } from '../layout/PageToolbar';
import { bridge } from '../bridge';
import { HomeTrends } from '../home/HomeTrends';
import { GettingStarted } from './GettingStarted';
import { HomeNumbers } from './HomeNumbers';
import { NextStepsList } from './NextStepsList';
import { googleStep, setUpGoogleStep, invoiceFolderStep, type StepText } from './next-step-text';
import { loadHomeSummary } from './data-status';
import { useBridge } from './use-bridge';
import './HomePage.css';

// What the books check found, in words he can act on. Home shows one only when something is wrong.
const WARNING_TEXT: Record<BooksProblem, string> = {
  'out-of-balance':
    'Your books do not balance: the debits and credits no longer match. Do not add anything new. Close the app and ask for help.',
  'integrity-failed':
    'The file that holds your books has a problem. Close the app, and ask for help before you go on.',
  'not-open': 'Your books could not be opened. Close the app and open it again.',
};

function HomeSkeleton() {
  return (
    <div className="home-overview" aria-busy="true" aria-label="Loading Home">
      <div className="page-surface home-todo home-skeleton" />
      <div className="page-surface home-numbers home-skeleton" />
    </div>
  );
}

/**
 * Jobs the main process knows of and the books do not: Google asking to sign in again, and new
 * invoices in the linked folder (spec 140a). A call that fails adds nothing.
 */
function useOutsideJobs(): readonly StepText[] {
  const [jobs, setJobs] = useState<readonly StepText[]>([]);
  useEffect(() => {
    let live = true;
    const api = bridge();
    void Promise.all([
      api['google.getStatus']({}),
      api['invoices.checkFolder']({}),
      api['walkthrough.get']({}),
    ])
      .then(([google, folder, walkthrough]) => {
        if (!live) return;
        const skipped = walkthrough.ok && walkthrough.value.googleStepsSkipped;
        const found = [
          google.ok ? googleStep(google.value) : null,
          google.ok ? setUpGoogleStep(google.value, skipped) : null,
          folder.ok ? invoiceFolderStep(folder.value) : null,
        ];
        setJobs(found.filter((j): j is StepText => j !== null));
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, []);
  return jobs;
}

function Overview({ summary }: { readonly summary: HomeSummary }) {
  const extra = useOutsideJobs();
  return (
    <div className="home-overview">
      <section className="page-surface home-todo" aria-labelledby="home-todo-title">
        <h2 id="home-todo-title" className="home-section__title">
          To do
        </h2>
        <NextStepsList steps={summary.nextSteps} upToDate={summary.upToDate} extra={extra} />
      </section>
      <section className="page-surface home-numbers" aria-labelledby="home-numbers-title">
        <h2 id="home-numbers-title" className="home-section__title">
          Numbers
        </h2>
        <HomeNumbers summary={summary} />
      </section>
    </div>
  );
}

/** The overview, then the year's charts under it (spec 140v). */
function OverviewAndTrends({ summary }: { readonly summary: HomeSummary }) {
  return (
    <>
      <Overview summary={summary} />
      <HomeTrends />
    </>
  );
}

export function HomePage() {
  const summary = useBridge<HomeSummary>(loadHomeSummary);
  const { start } = useImport();
  return (
    <>
      <PageToolbar
        title="Home"
        mainAction={
          <Button
            variant="main"
            icon={Upload}
            onClick={() => {
              // The preview sheet sits over the Bank page, where the new lines will be counted.
              window.location.hash = '#/bank';
              start({ kind: 'choose' });
            }}
          >
            Import file
          </Button>
        }
      />
      {summary.status === 'failed' && (
        <ErrorMessage message="Home could not be read. Close the app and open it again. If this keeps happening, ask for help." />
      )}
      {summary.status === 'ready' &&
        summary.value.warnings.map((problem) => (
          <ErrorMessage key={problem} message={WARNING_TEXT[problem]} />
        ))}
      {summary.status === 'loading' && <HomeSkeleton />}
      {summary.status === 'ready' &&
        (summary.value.brandNew ? (
          <GettingStarted linesToReview={summary.value.linesToReview.count} />
        ) : (
          <OverviewAndTrends summary={summary.value} />
        ))}
    </>
  );
}
