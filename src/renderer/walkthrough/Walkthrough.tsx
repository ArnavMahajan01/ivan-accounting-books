// The first-launch walkthrough (spec 140n), and playing it again (140o). It starts by itself once,
// after the start choice, when walkthrough.json says it has not been seen. Skip asks first. After
// the last stop, or after Skip, it offers to set up Google when no Google project is set up, and
// warns before he leaves that for later. Quitting part way leaves it unseen, so it starts again.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { pageHash } from '@shared/pages';
import { bridge } from '../bridge';
import { useBooksState } from '../books-state';
import { Button } from '../components/Button';
import { Sheet } from '../components/Sheet';
import { GoogleSetupSheet } from '../sheets/GoogleSetupSheet';
import { useGoogleState } from '../sheets/google-state';
import { WalkthroughBox } from './WalkthroughBox';
import { SAMPLE_NOTE, WALKTHROUGH_STOPS } from './walkthrough-stops';

type Phase =
  | { readonly kind: 'off' }
  | { readonly kind: 'tour'; readonly index: number }
  | { readonly kind: 'confirm-skip'; readonly index: number }
  | { readonly kind: 'google' }
  | { readonly kind: 'google-warning' }
  | { readonly kind: 'google-setup' };

export interface WalkthroughControls {
  /** Plays it again from the first stop (spec 140o). */
  readonly start: () => void;
}

const WalkthroughContext = createContext<WalkthroughControls>({ start: () => undefined });

export function useWalkthrough(): WalkthroughControls {
  return useContext(WalkthroughContext);
}

function open(index: number): void {
  const stop = WALKTHROUGH_STOPS[index];
  if (stop !== undefined) window.location.hash = pageHash(stop.page);
}

export function WalkthroughProvider({ children }: { readonly children: ReactNode }) {
  const { state: books } = useBooksState();
  const { status: google, refresh } = useGoogleState();
  const [phase, setPhase] = useState<Phase>({ kind: 'off' });
  const [googleSkipped, setGoogleSkipped] = useState(false);

  // The first launch: once the books are open, if it has never been finished or skipped.
  useEffect(() => {
    let live = true;
    const api = bridge();
    void api['walkthrough.get']({}).then((result) => {
      if (!live || !result.ok) return;
      setGoogleSkipped(result.value.googleStepsSkipped);
      if (result.value.state === 'not-seen') {
        open(0);
        setPhase({ kind: 'tour', index: 0 });
      }
    });
    return () => {
      live = false;
    };
  }, []);

  const start = useCallback(() => {
    open(0);
    setPhase({ kind: 'tour', index: 0 });
  }, []);

  const end = useCallback(
    async (state: 'finished' | 'skipped') => {
      await bridge()['walkthrough.set']({ state, googleStepsSkipped: googleSkipped });
      // Back to where he starts each day.
      window.location.hash = pageHash('home');
      setPhase(google?.kind === 'not-set-up' ? { kind: 'google' } : { kind: 'off' });
    },
    [google, googleSkipped],
  );

  const skipGoogle = async () => {
    const saved = await bridge()['walkthrough.get']({});
    const state = saved.ok && saved.value.state !== 'not-seen' ? saved.value.state : 'skipped';
    await bridge()['walkthrough.set']({ state, googleStepsSkipped: true });
    setGoogleSkipped(true);
    setPhase({ kind: 'off' });
  };

  const connect = async () => {
    setPhase({ kind: 'off' });
    const result = await bridge()['google.connect']({});
    if (result.ok && result.value.kind === 'connected') refresh(result.value.status);
    else refresh();
  };

  const controls = useMemo(() => ({ start }), [start]);
  const go = (index: number) => {
    open(index);
    setPhase({ kind: 'tour', index });
  };

  const stopAt = (index: number) => {
    const stop = WALKTHROUGH_STOPS[index];
    if (stop === undefined || index !== 0 || books?.mode !== 'sample') return stop;
    return { ...stop, text: [...stop.text, SAMPLE_NOTE] };
  };

  const current = phase.kind === 'tour' ? stopAt(phase.index) : undefined;

  return (
    <WalkthroughContext.Provider value={controls}>
      {children}
      {phase.kind === 'tour' && current !== undefined && (
        <WalkthroughBox
          stop={current}
          index={phase.index}
          total={WALKTHROUGH_STOPS.length}
          onBack={() => {
            go(Math.max(0, phase.index - 1));
          }}
          onNext={() => {
            if (phase.index === WALKTHROUGH_STOPS.length - 1) void end('finished');
            else go(phase.index + 1);
          }}
          onSkip={() => {
            setPhase({ kind: 'confirm-skip', index: phase.index });
          }}
        />
      )}
      {phase.kind === 'confirm-skip' && (
        <Sheet
          title="Skip the walkthrough?"
          description="You can play it again any time, from Settings or Help."
          role="alertdialog"
          onClose={() => {
            go(phase.index);
          }}
          actions={
            <>
              <Button
                onClick={() => {
                  go(phase.index);
                }}
              >
                Keep going
              </Button>
              <Button variant="main" onClick={() => void end('skipped')}>
                Skip
              </Button>
            </>
          }
        />
      )}
      {phase.kind === 'google' && (
        <Sheet
          title="Last step: set up Google"
          description="To publish reports and share them with your accountant, you make your own free Google project once. The app shows you how, step by step. It takes about 30 minutes."
          onClose={() => {
            setPhase({ kind: 'google-warning' });
          }}
          actions={
            <>
              <Button
                onClick={() => {
                  setPhase({ kind: 'google-warning' });
                }}
              >
                Not now
              </Button>
              <Button
                variant="main"
                onClick={() => {
                  setPhase({ kind: 'google-setup' });
                }}
              >
                Set up Google now
              </Button>
            </>
          }
        />
      )}
      {phase.kind === 'google-warning' && (
        <Sheet
          title="Leave Google for later?"
          description="Without Google, you cannot publish reports or share them with your accountant. Everything else works. You can set it up later in Settings, Google, and Home reminds you."
          role="alertdialog"
          onClose={() => {
            setPhase({ kind: 'google' });
          }}
          actions={
            <>
              <Button
                onClick={() => {
                  setPhase({ kind: 'google' });
                }}
              >
                Go back
              </Button>
              <Button variant="main" onClick={() => void skipGoogle()}>
                Skip for now
              </Button>
            </>
          }
        />
      )}
      {phase.kind === 'google-setup' && (
        <GoogleSetupSheet
          onClose={() => {
            setPhase({ kind: 'off' });
            refresh();
          }}
          onConnect={() => void connect()}
        />
      )}
    </WalkthroughContext.Provider>
  );
}
