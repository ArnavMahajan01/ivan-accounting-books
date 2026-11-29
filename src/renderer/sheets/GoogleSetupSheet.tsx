// Set up Google, step by step (spec 140k): one step at a time, with Back and Next, what to do and
// what not to do, and a button that opens the console page. Step 7 takes the client id and secret
// into masked fields; they go to the main process once, and the fields are emptied. The app never
// shows them again.

import { ChevronLeft, ChevronRight, Copy, ExternalLink, OctagonAlert } from 'lucide-react';
import { useId, useState } from 'react';
import type { GoogleSetupPage } from '@shared/google-setup-pages';
import { bridge } from '../bridge';
import { Button } from '../components/Button';
import { ErrorMessage } from '../components/ErrorMessage';
import { Sheet } from '../components/Sheet';
import { GOOGLE_SETUP_STEPS, SHEETS_API_PAGE } from './google-setup-steps';

/** The step he reached, kept while the app is open so closing and opening comes back to it. */
let reached = 0;

const SAVE_PROBLEMS = {
  'bad-id':
    'That Client ID does not look right. It ends with “.apps.googleusercontent.com”. Copy it again from Google’s window.',
  'bad-secret':
    'That Client secret does not look right. Copy it again from Google’s window, with nothing before or after it.',
  'no-keychain': 'Your Mac’s Keychain could not keep it, so nothing was saved.',
  failed: 'It could not be saved. Try again.',
} as const;

export interface GoogleSetupSheetProps {
  readonly onClose: () => void;
  /** After the last step: connect now. */
  readonly onConnect: () => void;
  /** Start here instead of where he left off, such as the paste step for Change. */
  readonly startAt?: number;
}

/** For tests: start the next sheet at the first step again. */
export function forgetSetupStep(): void {
  reached = 0;
}

export function GoogleSetupSheet({ onClose, onConnect, startAt }: GoogleSetupSheetProps) {
  const [index, setIndex] = useState(startAt ?? reached);
  const [clientId, setClientId] = useState('');
  const [clientSecret, setClientSecret] = useState('');
  const [saving, setSaving] = useState(false);
  const [problem, setProblem] = useState<keyof typeof SAVE_PROBLEMS | null>(null);
  const [copied, setCopied] = useState(false);
  const idField = useId();
  const secretField = useId();
  const last = GOOGLE_SETUP_STEPS.length - 1;
  const step = GOOGLE_SETUP_STEPS[Math.min(index, last)] ?? GOOGLE_SETUP_STEPS[0];
  if (step === undefined) return null;

  const go = (next: number) => {
    const to = Math.max(0, Math.min(next, last));
    setIndex(to);
    reached = to;
    setProblem(null);
    setCopied(false);
  };

  const open = (page: GoogleSetupPage) => {
    void bridge()['google.openSetupPage']({ page });
  };

  const copy = async (text: string) => {
    const result = await bridge()['app.copyText']({ text });
    setCopied(result.ok && result.value.copied);
  };

  const save = async () => {
    setSaving(true);
    setProblem(null);
    try {
      const result = await bridge()['google.saveClient']({ clientId, clientSecret });
      if (!result.ok) setProblem('failed');
      else if (result.value.kind === 'refused') setProblem(result.value.reason);
      else {
        setClientId('');
        setClientSecret('');
        go(index + 1);
      }
    } finally {
      setSaving(false);
    }
  };

  const close = () => {
    setClientId('');
    setClientSecret('');
    onClose();
  };

  const actions = (
    <>
      <Button onClick={close}>Close</Button>
      {index > 0 && (
        <Button
          icon={ChevronLeft}
          onClick={() => {
            go(index - 1);
          }}
        >
          Back
        </Button>
      )}
      {step.kind === 'paste' && (
        <Button
          variant="main"
          disabled={saving || clientId.trim() === '' || clientSecret.trim() === ''}
          onClick={() => void save()}
        >
          {saving ? 'Saving…' : 'Save'}
        </Button>
      )}
      {step.kind === 'done' && (
        <Button
          variant="main"
          onClick={() => {
            reached = 0;
            onConnect();
          }}
        >
          Connect Google
        </Button>
      )}
      {step.kind === undefined && (
        <Button
          variant="main"
          iconAfter={ChevronRight}
          onClick={() => {
            go(index + 1);
          }}
        >
          Next
        </Button>
      )}
    </>
  );

  return (
    <Sheet title={`Set up Google: ${step.title}`} onClose={close} actions={actions}>
      <div className="google-setup">
        <p className="google-setup__count">
          Step {index + 1} of {GOOGLE_SETUP_STEPS.length}
        </p>
        <ol className="google-setup__todo">
          {step.todo.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
        {step.dont !== undefined && (
          <p className="google-setup__dont">
            <OctagonAlert aria-hidden="true" className="google-setup__dont-icon" />
            <span>
              <strong className="google-setup__dont-label">Watch out. </strong>
              {step.dont}
            </span>
          </p>
        )}
        {(step.page !== undefined || step.copy !== undefined) && (
          <div className="google-setup__tools">
            {step.page !== undefined && (
              <Button
                icon={ExternalLink}
                onClick={() => {
                  if (step.page !== undefined) open(step.page.name);
                }}
              >
                {step.page.name === 'drive-api' ? 'Open Drive API' : 'Open in browser'}
              </Button>
            )}
            {step.page?.name === 'drive-api' && (
              <Button
                icon={ExternalLink}
                onClick={() => {
                  open(SHEETS_API_PAGE.name);
                }}
              >
                Open Sheets API
              </Button>
            )}
            {step.copy !== undefined && (
              <span className="google-setup__copy">
                <code className="google-setup__copy-text">{step.copy.text}</code>
                <Button
                  icon={Copy}
                  onClick={() => {
                    if (step.copy !== undefined) void copy(step.copy.text);
                  }}
                >
                  Copy
                </Button>
              </span>
            )}
          </div>
        )}
        {copied && (
          <p className="google-setup__status" role="status">
            Copied. Paste it into Google’s page.
          </p>
        )}
        {step.kind === 'paste' && (
          <div className="google-setup__fields">
            <label className="google-setup__field" htmlFor={idField}>
              <span>Client ID</span>
              <input
                id={idField}
                className="review-field"
                type="password"
                autoComplete="off"
                spellCheck={false}
                value={clientId}
                onChange={(e) => {
                  setClientId(e.target.value);
                }}
              />
            </label>
            <label className="google-setup__field" htmlFor={secretField}>
              <span>Client secret</span>
              <input
                id={secretField}
                className="review-field"
                type="password"
                autoComplete="off"
                spellCheck={false}
                value={clientSecret}
                onChange={(e) => {
                  setClientSecret(e.target.value);
                }}
              />
            </label>
            <p className="google-setup__note">
              Both stay hidden as you paste. After Save they are kept encrypted on this Mac, and
              they are sent only to Google, when you connect.
            </p>
          </div>
        )}
        {problem !== null && <ErrorMessage message={SAVE_PROBLEMS[problem]} />}
      </div>
    </Sheet>
  );
}
