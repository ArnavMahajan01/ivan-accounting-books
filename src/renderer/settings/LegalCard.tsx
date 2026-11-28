// Settings, Privacy and terms (specs 140h, 140i): opens each document on its own page.

import { FileText, Scale, ShieldCheck } from 'lucide-react';
import { Button } from '../components/Button';
import { LEGAL_PROFILE, legalHref, type LegalId } from '../legal/legal-documents';
import '../pages/SettingsPage.css';

function open(id: LegalId) {
  window.location.hash = legalHref(id);
}

export function LegalCard() {
  return (
    <section className="page-surface settings-card" aria-labelledby="settings-legal">
      <h2 id="settings-legal" className="settings-card__title">
        <Scale aria-hidden="true" className="settings-card__icon" />
        Privacy and terms
      </h2>
      <p className="settings-card__line">
        What the app keeps, what leaves this Mac and when, and the terms for using it.
      </p>
      <p className="settings-card__line settings-card__line--secondary">
        Version {LEGAL_PROFILE.version}
        {LEGAL_PROFILE.status === 'draft' ? ', a draft for review' : ''}. From{' '}
        {LEGAL_PROFILE.developerName}, independent developer, {LEGAL_PROFILE.country}.
      </p>
      <div className="settings-card__actions">
        <Button
          icon={ShieldCheck}
          onClick={() => {
            open('privacy');
          }}
        >
          Privacy policy
        </Button>
        <Button
          icon={FileText}
          onClick={() => {
            open('terms');
          }}
        >
          Terms and conditions
        </Button>
      </div>
    </section>
  );
}
