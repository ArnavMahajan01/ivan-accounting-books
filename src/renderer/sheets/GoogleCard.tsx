// The Google card in Settings (specs 107, 108, 140k; wireframe/2111-settings, Option 3): connected
// or not, in one line, with the one button that changes it. Connecting opens his web browser. With
// no Google project yet, Set up Google… walks him through making his own.

import { Link2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import type { ConnectProblem } from '@shared/sheets';
import { bridge } from '../bridge';
import { Button } from '../components/Button';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { ErrorMessage } from '../components/ErrorMessage';
import { useGoogleState } from './google-state';
import { GoogleSetupSheet } from './GoogleSetupSheet';
import { GOOGLE_SETUP_STEPS } from './google-setup-steps';
import './sheets.css';

/** Change… opens the steps at the one where he pastes the key. */
const PASTE_STEP = GOOGLE_SETUP_STEPS.findIndex((s) => s.kind === 'paste');

type ClientSource = 'saved' | 'built-in' | 'none';

const PROBLEMS: Record<ConnectProblem, string> = {
  'not-set-up': 'Google is not set up yet. Set up Google first.',
  cancelled: 'Signing in was not finished, and nothing changed. Try again when you are ready.',
  offline: 'Could not reach Google. Check the internet connection, then try again.',
  'scope-refused':
    'Google was not allowed to let the app see the files it makes, so sheets cannot be published. Try again and leave that box ticked.',
  'no-keychain': "Your Mac's Keychain could not keep the sign-in, so nothing was saved.",
  busy: 'A Google sign-in is already open in your web browser. Finish it there.',
  failed: 'Google did not accept the sign-in. Try again.',
};

export function GoogleCard() {
  const { status, refresh } = useGoogleState();
  const [waiting, setWaiting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [panelOn, setPanelOn] = useState<boolean | null>(null);
  const [source, setSource] = useState<ClientSource | null>(null);
  const [setup, setSetup] = useState<{ startAt?: number } | null>(null);
  const [removing, setRemoving] = useState(false);

  const loadSource = useCallback(() => {
    const api = bridge();
    void api['google.getClient']({}).then((result) => {
      if (result.ok) setSource(result.value.source);
    });
  }, []);

  useEffect(() => {
    const api = bridge();
    void api['sheetPanel.getSetting']({}).then((result) => {
      if (result.ok) setPanelOn(result.value.on);
    });
    loadSource();
  }, [loadSource]);

  // Ticked at once; put back if it could not be saved.
  const choosePanel = async (on: boolean) => {
    setPanelOn(on);
    const result = await bridge()['sheetPanel.setSetting']({ on });
    setPanelOn(result.ok ? result.value.on : !on);
  };

  const connect = async () => {
    setWaiting(true);
    setMessage(null);
    try {
      const result = await bridge()['google.connect']({});
      if (!result.ok) setMessage(PROBLEMS.failed);
      else if (result.value.kind === 'connected') refresh(result.value.status);
      else setMessage(PROBLEMS[result.value.reason]);
    } finally {
      setWaiting(false);
    }
  };

  const remove = async () => {
    setRemoving(false);
    const result = await bridge()['google.clearClient']({});
    loadSource();
    refresh();
    setMessage(result.ok ? null : 'Your Google project could not be removed. Try again.');
  };

  const disconnect = async () => {
    setConfirming(false);
    const result = await bridge()['google.disconnect']({});
    refresh();
    setMessage(
      result.ok && result.value.outcome === 'not-revoked'
        ? "Disconnected on this Mac. Google could not be reached to remove the app's access: you can remove it in your Google account's security settings."
        : null,
    );
  };

  return (
    <section className="page-surface settings-card" aria-labelledby="settings-google">
      <h2 id="settings-google" className="settings-card__title">
        <Link2 aria-hidden="true" className="settings-card__icon" />
        Google
      </h2>
      {status === null && <p aria-busy="true">Checking…</p>}
      {status?.kind === 'not-set-up' && (
        <>
          <p className="settings-card__line">Not set up</p>
          <p className="settings-card__line settings-card__line--secondary">
            To publish and share sheets, you make your own free Google project once. The app shows
            you how, step by step. Everything else works without it.
          </p>
        </>
      )}
      {status?.kind === 'not-connected' && (
        <>
          <p className="settings-card__line">Not connected</p>
          <p className="settings-card__line settings-card__line--secondary">
            Connect opens your web browser to sign in to Google. Only needed to publish and share
            sheets. Everything else works without it.
          </p>
        </>
      )}
      {status?.kind === 'connected' && (
        <>
          <p className="settings-card__line" data-testid="google-status">
            {status.email === null ? 'Connected' : `Connected as ${status.email}`}
          </p>
          <p className="settings-card__line settings-card__line--secondary">
            Published sheets go in the &quot;Accounting Books&quot; folder in your Google Drive. The
            app can see only the files it created.
          </p>
        </>
      )}
      {status?.kind === 'needs-sign-in' && (
        <p className="settings-card__line" role="status">
          Google needs you to sign in again
          {status.email === null ? '' : ` as ${status.email}`}.
        </p>
      )}
      {waiting && (
        <p className="settings-card__line settings-card__line--secondary" role="status">
          Finish signing in in your web browser…
        </p>
      )}
      {message !== null && <ErrorMessage message={message} />}
      {source === 'saved' && status?.kind !== 'not-set-up' && (
        <p className="settings-card__line settings-card__line--secondary">
          Uses your own Google project. Its key is kept encrypted on this Mac.
        </p>
      )}
      <div className="settings-card__actions">
        {status?.kind === 'not-set-up' && (
          <Button
            variant="main"
            onClick={() => {
              setSetup({});
            }}
          >
            Set up Google…
          </Button>
        )}
        {status?.kind === 'not-connected' && (
          <Button variant="main" disabled={waiting} onClick={() => void connect()}>
            Connect Google
          </Button>
        )}
        {status?.kind === 'needs-sign-in' && (
          <Button variant="main" disabled={waiting} onClick={() => void connect()}>
            Sign in again
          </Button>
        )}
        {(status?.kind === 'connected' || status?.kind === 'needs-sign-in') && (
          <Button
            onClick={() => {
              setConfirming(true);
            }}
          >
            Disconnect
          </Button>
        )}
        {source === 'saved' && status?.kind !== 'not-set-up' && (
          <>
            <Button
              onClick={() => {
                setSetup({ startAt: PASTE_STEP });
              }}
            >
              Change…
            </Button>
            <Button
              onClick={() => {
                setRemoving(true);
              }}
            >
              Remove…
            </Button>
          </>
        )}
      </div>
      {panelOn !== null && status?.kind !== 'not-set-up' && (
        <label className="settings-card__check">
          <input
            type="checkbox"
            checked={panelOn}
            onChange={(e) => void choosePanel(e.target.checked)}
          />
          <span>
            Open sheets inside the app. If Google does not allow it there, the app says so and opens
            Chrome instead.
          </span>
        </label>
      )}
      {setup !== null && (
        <GoogleSetupSheet
          {...setup}
          onClose={() => {
            setSetup(null);
            loadSource();
            refresh();
          }}
          onConnect={() => {
            setSetup(null);
            loadSource();
            refresh();
            void connect();
          }}
        />
      )}
      {removing && (
        <ConfirmDialog
          title="Remove your Google project?"
          change="The app disconnects from Google and forgets your project's key. Your published sheets stay in your Google Drive. To publish again, you set up Google again."
          confirmLabel="Remove"
          destructive
          onConfirm={() => void remove()}
          onCancel={() => {
            setRemoving(false);
          }}
        />
      )}
      {confirming && (
        <ConfirmDialog
          title="Disconnect Google?"
          change="Your published sheets stay in your Google Drive, and the people you shared them with keep their access. The app stops publishing and checking for your accountant's changes until you connect again."
          confirmLabel="Disconnect"
          destructive
          onConfirm={() => void disconnect()}
          onCancel={() => {
            setConfirming(false);
          }}
        />
      )}
    </section>
  );
}
