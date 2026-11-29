// Bank statement files, bank by bank (spec 140t): its own page under Settings, so the Settings
// cards stay short. The rules for every bank first, then one bank at a time, picked from a list.

import { ArrowLeft, OctagonAlert, ThumbsUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { formatDateAU, parseCalendarDate } from '@shared/dates';
import { Button } from '../components/Button';
import { PageToolbar } from '../layout/PageToolbar';
import { LinkLine } from '../legal/LegalReader';
import { routeHref } from '../routes';
import { BANK_FILES, EVERY_BANK, OTHER_BANK, type BankFiles } from './bank-files';
import '../pages/HelpPage.css';
import '../legal/legal.css';
import './bank-files.css';

const OTHER_ID = 'other';

function showDate(text: string): string {
  const date = parseCalendarDate(text, 'YYYY-MM-DD');
  return date.ok ? formatDateAU(date.value) : text;
}

function Lines({
  kind,
  lines,
}: {
  readonly kind: 'do' | 'watch';
  readonly lines: readonly string[];
}) {
  const Icon = kind === 'do' ? ThumbsUp : OctagonAlert;
  return (
    <ul className={`bank-files__lines bank-files__lines--${kind}`}>
      {lines.map((line) => (
        <li key={line} className="bank-files__line">
          <Icon aria-hidden="true" className="bank-files__line-icon" />
          <span>
            <strong>{kind === 'do' ? 'Do: ' : 'Watch out: '}</strong>
            {line}
          </span>
        </li>
      ))}
    </ul>
  );
}

function BankPanel({ bank }: { readonly bank: BankFiles }) {
  return (
    <>
      <h3 id="bank-files-panel-title" className="bank-files__bank-title">
        {bank.name}
      </h3>
      <p className="bank-files__choose">
        Choose <strong>{bank.best}</strong>
      </p>
      <p className="help-reader__text bank-files__offers">Offers: {bank.offers}.</p>
      <h4 className="bank-files__subheading">Download the file</h4>
      <ol className="help-reader__steps">
        {bank.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <h4 className="bank-files__subheading">Do and watch out</h4>
      <Lines kind="do" lines={bank.doLines} />
      <Lines kind="watch" lines={bank.watchLines} />
      <h4 className="bank-files__subheading">Where this comes from</h4>
      <ul className="legal__links" aria-label="Links">
        <LinkLine link={bank.source} />
      </ul>
      <p className="bank-files__checked">
        Checked on <time dateTime={bank.checkedOn}>{showDate(bank.checkedOn)}</time>. Banks change
        these screens; if a step looks different, look for Export or Download.
      </p>
    </>
  );
}

function OtherPanel() {
  return (
    <>
      <h3 id="bank-files-panel-title" className="bank-files__bank-title">
        {OTHER_BANK.name}
      </h3>
      <p className="bank-files__choose">
        Choose <strong>OFX</strong>, or <strong>CSV</strong>
      </p>
      <h4 className="bank-files__subheading">Download the file</h4>
      <ol className="help-reader__steps">
        {OTHER_BANK.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </>
  );
}

export function BankFilesPage() {
  const [chosen, setChosen] = useState<string>(BANK_FILES[0]?.id ?? OTHER_ID);
  const surface = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const bank = BANK_FILES.find((b) => b.id === chosen);

  useEffect(() => {
    surface.current?.focus({ preventScroll: true });
  }, []);

  const choose = (id: string) => {
    setChosen(id);
    // The panel takes focus, so a screen reader starts at the bank just chosen.
    requestAnimationFrame(() => panel.current?.focus({ preventScroll: true }));
  };

  const entries = [
    ...BANK_FILES.map((b) => ({ id: b.id, name: b.name })),
    { id: OTHER_ID, name: OTHER_BANK.name },
  ];

  return (
    <>
      <PageToolbar
        title="Bank statement files"
        actions={
          <Button
            icon={ArrowLeft}
            onClick={() => {
              window.location.hash = routeHref('settings');
            }}
          >
            Back to Settings
          </Button>
        }
      />
      <article
        ref={surface}
        tabIndex={-1}
        aria-labelledby="bank-files-title"
        className="page-surface help-surface bank-files"
      >
        <header className="bank-files__header">
          <h2 id="bank-files-title" className="legal__title">
            Get a statement file from your bank
          </h2>
          <p className="help-reader__summary">
            The app reads OFX and CSV files from any bank. Download one from your online banking,
            then click Import file on the Bank page.
          </p>
        </header>
        <section className="bank-files__every" aria-labelledby="bank-files-every">
          <h3 id="bank-files-every" className="help-reader__heading">
            For every bank
          </h3>
          <Lines kind="do" lines={EVERY_BANK.doLines} />
          <Lines kind="watch" lines={EVERY_BANK.watchLines} />
        </section>
        <div className="bank-files__body">
          <nav aria-label="Banks" className="bank-files__banks">
            <ul className="bank-files__bank-list">
              {entries.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    className="bank-files__bank"
                    aria-current={entry.id === chosen ? 'true' : undefined}
                    onClick={() => {
                      choose(entry.id);
                    }}
                  >
                    {entry.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div
            ref={panel}
            tabIndex={-1}
            role="region"
            aria-labelledby="bank-files-panel-title"
            className="bank-files__panel"
          >
            {bank === undefined ? <OtherPanel /> : <BankPanel key={bank.id} bank={bank} />}
          </div>
        </div>
      </article>
    </>
  );
}
