// The walkthrough box (spec 140m): dims the window, leaves a lit cut-out around the part of the
// screen a stop is about, and puts a box beside it with an arrow pointing at it. With no anchor,
// or when the anchor is not on screen, the box sits in the middle instead. Built from the app's
// own tokens and Button, with no tour library (019a, product-tour-onboarding-ui SOURCE.md).

import { ChevronLeft, ChevronRight, Check, OctagonAlert, ThumbsUp } from 'lucide-react';
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '../components/Button';
import type { TourAnchor } from './tour-anchors';
import './walkthrough.css';

export interface WalkthroughStop {
  /** What it points at. None: a box in the middle, such as the welcome. */
  readonly anchor?: TourAnchor;
  readonly title: string;
  readonly text: readonly string[];
  readonly doLine?: string;
  readonly dontLine?: string;
}

export interface WalkthroughBoxProps {
  readonly stop: WalkthroughStop;
  /** From 0. */
  readonly index: number;
  readonly total: number;
  readonly onBack: () => void;
  readonly onNext: () => void;
  readonly onSkip: () => void;
}

interface Placement {
  /** The lit cut-out, in window pixels. */
  readonly hole: { top: number; left: number; width: number; height: number };
  /** Where the box goes, and which side of the cut-out it is on (the arrow points the other way). */
  readonly side: 'right' | 'left' | 'below' | 'above';
  readonly box: { top: number; left: number };
}

/** The gap between the cut-out and its element, and between the cut-out and the box. */
const PAD = 8;
const GAP = 16;
/** How long to wait for a page to draw the element a stop points at. */
const FIND_FOR_MS = 1500;

const FOCUSABLE = 'button:not([disabled])';

/** Puts the box on the side of the element with the most room, inside the window. */
export function place(
  rect: { top: number; left: number; width: number; height: number },
  view: { width: number; height: number },
  boxSize: { width: number; height: number },
): Placement {
  const { width: boxWidth, height: boxHeight } = boxSize;
  const hole = {
    top: rect.top - PAD,
    left: rect.left - PAD,
    width: rect.width + PAD * 2,
    height: rect.height + PAD * 2,
  };
  const room = {
    right: view.width - (hole.left + hole.width),
    left: hole.left,
    below: view.height - (hole.top + hole.height),
    above: hole.top,
  };
  const fitsSide = (space: number) => space >= boxWidth + GAP * 2;
  const fitsTopBottom = (space: number) => space >= boxHeight + GAP * 2;
  const side =
    fitsSide(room.right) && room.right >= room.left
      ? 'right'
      : fitsSide(room.left)
        ? 'left'
        : fitsSide(room.right)
          ? 'right'
          : fitsTopBottom(room.below) && room.below >= room.above
            ? 'below'
            : 'above';
  const clampTop = (top: number) => Math.max(GAP, Math.min(top, view.height - boxHeight - GAP));
  const clampLeft = (left: number) => Math.max(GAP, Math.min(left, view.width - boxWidth - GAP));
  const middleTop = clampTop(hole.top + hole.height / 2 - boxHeight / 2);
  const middleLeft = clampLeft(hole.left + hole.width / 2 - boxWidth / 2);
  const box =
    side === 'right'
      ? { top: middleTop, left: hole.left + hole.width + GAP }
      : side === 'left'
        ? { top: middleTop, left: hole.left - GAP - boxWidth }
        : side === 'below'
          ? { top: hole.top + hole.height + GAP, left: middleLeft }
          : { top: Math.max(GAP, hole.top - GAP - boxHeight), left: middleLeft };
  return { hole, side, box };
}

function findAnchor(anchor: TourAnchor): HTMLElement | null {
  const found = document.querySelector<HTMLElement>(`[data-tour="${anchor}"]`);
  if (found === null) return null;
  const rect = found.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0 ? found : null;
}

export function WalkthroughBox({
  stop,
  index,
  total,
  onBack,
  onNext,
  onSkip,
}: WalkthroughBoxProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const textId = useId();
  const [placement, setPlacement] = useState<Placement | null>(null);
  const last = index === total - 1;

  // Finds the element (a page may still be drawing it), and places the box again on resize.
  useLayoutEffect(() => {
    const anchor = stop.anchor;
    setPlacement(null);
    if (anchor === undefined) return;
    let frame = 0;
    const started = performance.now();
    const measure = () => {
      const el = findAnchor(anchor);
      if (el === null) {
        if (performance.now() - started < FIND_FOR_MS) frame = requestAnimationFrame(measure);
        return;
      }
      el.scrollIntoView({ block: 'nearest' });
      const box = boxRef.current;
      setPlacement(
        place(
          el.getBoundingClientRect(),
          { width: window.innerWidth, height: window.innerHeight },
          { width: box?.offsetWidth ?? 0, height: box?.offsetHeight ?? 0 },
        ),
      );
    };
    measure();
    const onResize = () => {
      cancelAnimationFrame(frame);
      measure();
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
    };
  }, [stop]);

  // Focus moves into the box at each stop, onto Next, so Return goes on.
  useEffect(() => {
    const buttons = boxRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
    const next = [...(buttons ?? [])].at(-1);
    (next ?? boxRef.current)?.focus();
  }, [index]);

  // Gives focus back to what had it before the walkthrough started.
  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    return () => {
      opener?.focus();
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onSkip();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      onNext();
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      onBack();
    } else if (event.key === 'Tab') {
      const items = [...(boxRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])];
      const first = items[0];
      const end = items.at(-1);
      if (first === undefined || end === undefined) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        end.focus();
      } else if (!event.shiftKey && document.activeElement === end) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const centred = placement === null;
  return createPortal(
    <div className="walkthrough" data-centred={centred}>
      {centred ? (
        <div className="walkthrough__scrim" />
      ) : (
        <div
          className="walkthrough__hole"
          style={{
            transform: `translate(${String(placement.hole.left)}px, ${String(placement.hole.top)}px)`,
            width: placement.hole.width,
            height: placement.hole.height,
          }}
        />
      )}
      <div
        ref={boxRef}
        className={`walkthrough__box${centred ? ' walkthrough__box--centred' : ''}`}
        data-side={placement?.side}
        style={
          centred
            ? undefined
            : {
                transform: `translate(${String(placement.box.left)}px, ${String(placement.box.top)}px)`,
              }
        }
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={textId}
        tabIndex={-1}
        onKeyDown={onKeyDown}
      >
        {!centred && <span className="walkthrough__arrow" aria-hidden="true" />}
        <p className="walkthrough__count">
          {index + 1} of {total}
        </p>
        <h2 id={titleId} className="walkthrough__title">
          {stop.title}
        </h2>
        <div id={textId} className="walkthrough__text">
          {stop.text.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        {stop.doLine !== undefined && (
          <p className="walkthrough__line walkthrough__line--do">
            <ThumbsUp aria-hidden="true" className="walkthrough__line-icon" />
            <span>
              <strong>Do: </strong>
              {stop.doLine}
            </span>
          </p>
        )}
        {stop.dontLine !== undefined && (
          <p className="walkthrough__line walkthrough__line--dont">
            <OctagonAlert aria-hidden="true" className="walkthrough__line-icon" />
            <span>
              <strong>Watch out: </strong>
              {stop.dontLine}
            </span>
          </p>
        )}
        <div className="walkthrough__actions">
          <Button size="small" onClick={onSkip}>
            Skip walkthrough
          </Button>
          <span className="walkthrough__nav">
            {index > 0 && (
              <Button size="small" icon={ChevronLeft} onClick={onBack}>
                Back
              </Button>
            )}
            <Button
              size="small"
              variant="main"
              iconAfter={last ? Check : ChevronRight}
              onClick={onNext}
            >
              {last ? 'Finish' : 'Next'}
            </Button>
          </span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
