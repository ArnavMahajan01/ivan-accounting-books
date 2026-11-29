// Settings, Bank statement files (spec 140t): opens the bank-by-bank page.

import { FileDown, Landmark } from 'lucide-react';
import { Button } from '../components/Button';
import { BANK_FILES, bankFilesHref } from './bank-files';
import '../pages/SettingsPage.css';

export function BankFilesCard() {
  return (
    <section className="page-surface settings-card" aria-labelledby="settings-bank-files">
      <h2 id="settings-bank-files" className="settings-card__title">
        <FileDown aria-hidden="true" className="settings-card__icon" />
        Bank statement files
      </h2>
      <p className="settings-card__line">
        How to download a file the app reads from your bank, and what to do and not do with it.
      </p>
      <p className="settings-card__line settings-card__line--secondary">
        {BANK_FILES.map((b) => b.name).join(', ')}, and any other bank.
      </p>
      <div className="settings-card__actions">
        <Button
          icon={Landmark}
          onClick={() => {
            window.location.hash = bankFilesHref();
          }}
        >
          Show how, bank by bank
        </Button>
      </div>
    </section>
  );
}
