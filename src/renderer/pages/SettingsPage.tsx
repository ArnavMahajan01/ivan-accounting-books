import { CircleAlert, Info, Signpost } from 'lucide-react';
import { useCallback, useState, type ReactNode } from 'react';
import type { AppInfo, DataStatus } from '@shared/bridge-contract';
import type { BackupStatus, BankAccountsSettings, BusinessView } from '@shared/settings';
import { bridge } from '../bridge';
import { Button } from '../components/Button';
import { PageToolbar } from '../layout/PageToolbar';
import { AdminDashboardCard } from '../invoices/AdminDashboardCard';
import { AppearanceCard } from '../settings/AppearanceCard';
import { BackupsCard, daysSince } from '../settings/BackupsCard';
import { BankAccountsCard } from '../settings/BankAccountsCard';
import { BankFilesCard } from '../settings/BankFilesCard';
import { BankFilesPage } from '../settings/BankFilesPage';
import { isBankFilesHash } from '../settings/bank-files';
import { BusinessCard } from '../settings/BusinessCard';
import { GoogleCard } from '../sheets/GoogleCard';
import { useGoogleState } from '../sheets/google-state';
import { LegalReader } from '../legal/LegalReader';
import { legalIdFromHash } from '../legal/legal-documents';
import { LegalCard } from '../settings/LegalCard';
import { useHash } from '../use-route';
import { useWalkthrough } from '../walkthrough/Walkthrough';
import { DeveloperCard } from './DeveloperCard';
import { describeData, loadDataStatus, loadInfo } from './data-status';
import { useBridge, useBridgeQuery } from './use-bridge';
import './SettingsPage.css';

// Option 3, Status Cards (wireframe/2111-settings/; spec 133): each area is a card that says in
// one line whether all is well, with the button that fixes it. Cards with a problem come first,
// under one line that says how many things need attention.

const loadBanks = () => bridge()['bankAccounts.settings']({});
const loadBusiness = () => bridge()['business.get']({});
const loadBackups = () => bridge()['backup.status']({});
/** A backup older than this many days needs attention, as on Home. */
const BACKUP_DAYS = 7;

/** "Google is not connected, and no bank accounts are set up." */
export function attentionSentence(problems: readonly string[]): string {
  const [first = '', ...rest] = problems;
  const joined =
    rest.length === 0
      ? first
      : `${[first, ...rest.slice(0, -1)].join(', ')} and ${rest.at(-1) ?? ''}`;
  return `${joined.charAt(0).toUpperCase()}${joined.slice(1)}.`;
}

function AboutCard() {
  const [exported, setExported] = useState<string | null>(null);
  const exportAll = async () => {
    const result = await bridge()['export.all']({});
    if (!result.ok) setExported('The data could not be exported.');
    else if (result.value.folderName !== null) {
      setExported(
        `Exported ${String(result.value.files)} files to the folder "${result.value.folderName}".`,
      );
    }
  };
  const walkthrough = useWalkthrough();
  const info = useBridge<AppInfo>(loadInfo);
  const data = useBridge<DataStatus>(loadDataStatus);
  return (
    <section className="page-surface settings-card" aria-labelledby="settings-about">
      <h2 id="settings-about" className="settings-card__title">
        <Info aria-hidden="true" className="settings-card__icon" />
        About
      </h2>
      {info.status === 'ready' && (
        <p data-testid="app-info" className="settings-card__line">
          Version {info.value.version}
          {info.value.development ? ', development' : ''}
        </p>
      )}
      {info.status === 'failed' && (
        <p role="alert">Could not read the app version ({info.error.code}).</p>
      )}
      {data.status === 'ready' && (
        <p
          data-testid="data-status"
          className="settings-card__line"
          role={data.value.problem === null ? undefined : 'alert'}
        >
          {describeData(data.value)}
        </p>
      )}
      {data.status === 'failed' && (
        <p role="alert">Could not read the books status ({data.error.code}).</p>
      )}
      <p className="settings-card__line settings-card__line--secondary">
        Your books are one file in the Library folder on this Mac. Export all data writes everything
        as spreadsheet files you can open anywhere.
      </p>
      {exported !== null && (
        <p className="settings-card__line" role="status">
          {exported}
        </p>
      )}
      <div className="settings-card__actions">
        <Button onClick={() => void bridge()['app.showBooksFolder']({})}>Show in Finder</Button>
        <Button onClick={() => void exportAll()}>Export all data…</Button>
        <Button icon={Signpost} onClick={walkthrough.start}>
          Play the walkthrough again
        </Button>
      </div>
    </section>
  );
}

/**
 * Settings, or a page under it when the address names one: the privacy policy or terms
 * (`#/settings/privacy`), or the bank statement files (`#/settings/bank-files`, spec 140t).
 */
export function SettingsPage() {
  const hash = useHash();
  const legal = legalIdFromHash(hash);
  if (legal !== null) return <LegalReader key={legal} id={legal} />;
  return isBankFilesHash(hash) ? <BankFilesPage /> : <SettingsCards />;
}

function SettingsCards() {
  const { status: google } = useGoogleState();
  const [version, setVersion] = useState(0);
  const banks = useBridgeQuery<BankAccountsSettings>(loadBanks, `b${String(version)}`).state;
  const business = useBridgeQuery<BusinessView | null>(loadBusiness, `s${String(version)}`).state;
  const backups = useBridgeQuery<BackupStatus>(loadBackups, `k${String(version)}`).state;
  const backupView = backups.status === 'ready' ? backups.value : null;
  const backupDays =
    backupView?.lastBackupAt == null ? null : daysSince(backupView.lastBackupAt, new Date());
  const backupProblem =
    backupView === null
      ? null
      : !backupView.daily || backupView.folderName === null
        ? 'backups are off'
        : backupDays !== null && backupDays > BACKUP_DAYS
          ? `the last backup was ${String(backupDays)} days ago`
          : null;
  const changed = useCallback(() => {
    setVersion((v) => v + 1);
  }, []);

  const googleProblem =
    google?.kind === 'not-connected'
      ? 'Google is not connected'
      : google?.kind === 'needs-sign-in'
        ? 'Google needs you to sign in again'
        : null;
  const bankView = banks.status === 'ready' ? banks.value : null;
  const bankProblem =
    bankView !== null && !bankView.accounts.some((a) => a.active)
      ? 'no bank accounts are set up'
      : null;
  const businessProblem =
    business.status === 'ready' && business.value === null ? 'the business is not set up' : null;

  const cards: { id: string; problem: string | null; node: ReactNode }[] = [
    {
      id: 'backups',
      problem: backupProblem,
      node: <BackupsCard status={backupView} onChanged={changed} />,
    },
    { id: 'google', problem: googleProblem, node: <GoogleCard /> },
    { id: 'business', problem: businessProblem, node: <BusinessCard /> },
    {
      id: 'banks',
      problem: bankProblem,
      node: <BankAccountsCard view={bankView} onChanged={changed} />,
    },
    { id: 'bank-files', problem: null, node: <BankFilesCard /> },
    { id: 'admin', problem: null, node: <AdminDashboardCard /> },
    { id: 'appearance', problem: null, node: <AppearanceCard /> },
    { id: 'about', problem: null, node: <AboutCard /> },
    { id: 'legal', problem: null, node: <LegalCard /> },
  ];
  const problems = cards.flatMap((c) => (c.problem === null ? [] : [c.problem]));
  // Problems first; otherwise the cards keep their order.
  const ordered = [
    ...cards.filter((c) => c.problem !== null),
    ...cards.filter((c) => c.problem === null),
  ];

  return (
    <>
      <PageToolbar title="Settings" />
      {problems.length > 0 && (
        <div className="page-surface settings-attention" role="status">
          <CircleAlert aria-hidden="true" className="settings-card__icon" />
          <p>
            <strong>
              {problems.length === 1 ? '1 thing needs' : `${String(problems.length)} things need`}{' '}
              attention:
            </strong>{' '}
            {attentionSentence(problems)}
          </p>
        </div>
      )}
      <div className="settings-cards">
        {ordered.map((c) => (
          <div
            key={c.id}
            className={
              c.problem === null ? 'settings-slot' : 'settings-slot settings-slot--attention'
            }
          >
            {c.node}
          </div>
        ))}
        <DeveloperCard />
      </div>
    </>
  );
}
