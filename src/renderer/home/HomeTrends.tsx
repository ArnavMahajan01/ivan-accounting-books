// Home's charts (spec 140v): money in the bank at the end of each month of the financial year so
// far, and each month's profit. One series each, so no legend: the title says what is drawn. They
// draw themselves in when Home opens, a crosshair or a bar answers the pointer with its month and
// figure, and a table of the same figures is there for screen readers. Built to the dataviz skill:
// 2px line with a 10% wash, columns at most 24px with 4px rounded ends square at the baseline,
// hairline gridlines, labels in text colours, and the chart colour checked in light and dark.

import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { formatCents, type Cents } from '@shared/money';
import type { HomeTrendMonth, HomeTrends as Trends } from '@shared/views';
import { bridge } from '../bridge';
import { useBridge } from '../pages/use-bridge';
import { axisMoney, niceTicks, scaleY } from './chart-scale';
import './HomeTrends.css';

const loadTrends = () => bridge()['home.getTrends']({});

const HEIGHT = 168;
const PAD = { top: 20, right: 16, bottom: 26, left: 52 } as const;
const BAR_MAX = 24;
const RADIUS = 4;

/**
 * The width the chart has, measured before the first paint (so it never draws wider than its
 * column for a frame), and kept current as the window changes. Nothing is drawn until then.
 */
function useWidth(): [RefObject<HTMLDivElement | null>, number] {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (el === null) return;
    const measure = (w: number) => {
      setWidth(Math.max(240, Math.floor(w)));
    };
    measure(el.clientWidth);
    if (typeof ResizeObserver !== 'function') return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry !== undefined) measure(entry.contentRect.width);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);
  return [ref, width];
}

interface Plot {
  readonly width: number;
  readonly ticks: readonly number[];
  readonly band: number;
  readonly x: (i: number) => number;
  readonly y: (value: number) => number;
}

function plotFor(width: number, values: readonly number[]): Plot {
  const ticks = niceTicks(Math.min(...values), Math.max(...values));
  const inner = width - PAD.left - PAD.right;
  const band = inner / Math.max(1, values.length);
  return {
    width,
    ticks,
    band,
    x: (i) => PAD.left + band * (i + 0.5),
    y: (value) => PAD.top + scaleY(value, ticks, HEIGHT),
  };
}

/** Gridlines with their labels, and the month names along the bottom. */
function Axes({
  plot,
  months,
}: {
  readonly plot: Plot;
  readonly months: readonly HomeTrendMonth[];
}) {
  return (
    <g>
      {plot.ticks.map((t) => (
        <g key={t}>
          <line
            className={t === 0 ? 'trend__zero' : 'trend__grid'}
            x1={PAD.left}
            x2={plot.width - PAD.right}
            y1={plot.y(t)}
            y2={plot.y(t)}
          />
          <text className="trend__tick" x={PAD.left - 8} y={plot.y(t)} dy="0.32em" textAnchor="end">
            {axisMoney(t)}
          </text>
        </g>
      ))}
      {months.map((m, i) => (
        <text
          key={m.label}
          className="trend__tick"
          x={plot.x(i)}
          y={PAD.top + HEIGHT + 18}
          textAnchor="middle"
        >
          {m.label.slice(0, 3)}
        </text>
      ))}
    </g>
  );
}

/** The month and figure under the pointer. Text in text colours, never the chart's. */
function Tooltip({
  x,
  y,
  width,
  title,
  value,
}: {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly title: string;
  readonly value: string;
}) {
  const left = Math.min(Math.max(x, 70), width - 70);
  return (
    <div className="trend__tooltip" style={{ left, top: y }} aria-hidden="true">
      <span className="trend__tooltip-title">{title}</span>
      <span className="trend__tooltip-value amount">{value}</span>
    </div>
  );
}

/** Invisible columns, wider than the marks, that tell which month the pointer is over. */
function HitBands({
  plot,
  count,
  onHover,
}: {
  readonly plot: Plot;
  readonly count: number;
  readonly onHover: (i: number | null) => void;
}) {
  return (
    <g
      onMouseLeave={() => {
        onHover(null);
      }}
    >
      {Array.from({ length: count }, (_, i) => (
        <rect
          key={i}
          className="trend__hit"
          x={plot.x(i) - plot.band / 2}
          y={PAD.top}
          width={plot.band}
          height={HEIGHT}
          onMouseEnter={() => {
            onHover(i);
          }}
        />
      ))}
    </g>
  );
}

function Figure({
  id,
  title,
  note,
  months,
  value,
  children,
}: {
  readonly id: string;
  readonly title: string;
  readonly note: string;
  readonly months: readonly HomeTrendMonth[];
  readonly value: (m: HomeTrendMonth) => Cents;
  readonly children: (width: number) => ReactNode;
}) {
  const [ref, width] = useWidth();
  return (
    <figure className="trend" aria-labelledby={`${id}-title`}>
      <figcaption className="trend__caption">
        <span id={`${id}-title`} className="trend__title">
          {title}
        </span>
        <span className="trend__note">{note}</span>
      </figcaption>
      <div ref={ref} className="trend__plot">
        {width > 0 && children(width)}
      </div>
      <table className="visually-hidden">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Amount</th>
          </tr>
        </thead>
        <tbody>
          {months.map((m) => (
            <tr key={m.label}>
              <th scope="row">{m.label}</th>
              <td>{formatCents(value(m))}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

function BalanceChart({
  months,
  width,
}: {
  readonly months: readonly HomeTrendMonth[];
  readonly width: number;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const values = months.map((m) => m.bankBalance as number);
  const plot = plotFor(width, values);
  const points = values.map((v, i) => [plot.x(i), plot.y(v)] as const);
  const line = points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ');
  const base = plot.y(Math.max(0, plot.ticks[0] ?? 0));
  const first = points[0];
  const last = points.at(-1);
  const area =
    first === undefined || last === undefined
      ? ''
      : `${line} L${last[0].toFixed(1)},${base.toFixed(1)} L${first[0].toFixed(1)},${base.toFixed(1)} Z`;
  const shown = hover === null ? null : months[hover];
  const at = hover === null ? null : points[hover];
  return (
    <>
      <svg
        width={width}
        height={HEIGHT + PAD.top + PAD.bottom}
        aria-hidden="true"
        focusable="false"
      >
        <Axes plot={plot} months={months} />
        <path className="trend__area" d={area} />
        <path className="trend__line" d={line} pathLength={1} />
        {at !== null && at !== undefined && (
          <line
            className="trend__crosshair"
            x1={at[0]}
            x2={at[0]}
            y1={PAD.top}
            y2={PAD.top + HEIGHT}
          />
        )}
        {last !== undefined && (
          <>
            <circle className="trend__dot" cx={last[0]} cy={last[1]} r={4} />
            <text className="trend__label" x={last[0]} y={last[1] - 12} textAnchor="end">
              {axisMoney(months.at(-1)?.bankBalance ?? 0)}
            </text>
          </>
        )}
        {at !== null && at !== undefined && hover !== months.length - 1 && (
          <circle className="trend__dot trend__dot--hover" cx={at[0]} cy={at[1]} r={4} />
        )}
        <HitBands plot={plot} count={months.length} onHover={setHover} />
      </svg>
      {shown !== null && shown !== undefined && at !== null && at !== undefined && (
        <Tooltip
          x={at[0]}
          y={at[1]}
          width={width}
          title={`End of ${shown.label}`}
          value={formatCents(shown.bankBalance)}
        />
      )}
    </>
  );
}

/** A column from the baseline to its value: 4px rounded at the value's end, square at the base. */
function barPath(x: number, base: number, end: number, w: number): string {
  const r = Math.min(RADIUS, Math.abs(end - base), w / 2);
  const n = (v: number) => v.toFixed(1);
  const [left, right] = [x - w / 2, x + w / 2];
  // Rounded at the value's end: above the baseline for a profit, below it for a loss.
  const corner = end <= base ? end + r : end - r;
  return [
    `M${n(left)},${n(base)}`,
    `L${n(left)},${n(corner)}`,
    `Q${n(left)},${n(end)} ${n(left + r)},${n(end)}`,
    `L${n(right - r)},${n(end)}`,
    `Q${n(right)},${n(end)} ${n(right)},${n(corner)}`,
    `L${n(right)},${n(base)} Z`,
  ].join(' ');
}

function ProfitChart({
  months,
  width,
}: {
  readonly months: readonly HomeTrendMonth[];
  readonly width: number;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const values = months.map((m) => m.profit as number);
  const plot = plotFor(width, values);
  const base = plot.y(0);
  // Columns never fill their slot: the rest is air between them.
  const w = Math.min(BAR_MAX, plot.band * 0.6);
  const lastIndex = months.length - 1;
  const shown = hover === null ? null : months[hover];
  return (
    <>
      <svg
        width={width}
        height={HEIGHT + PAD.top + PAD.bottom}
        aria-hidden="true"
        focusable="false"
      >
        <Axes plot={plot} months={months} />
        {values.map((v, i) => {
          const end = plot.y(v);
          return (
            <path
              key={months[i]?.label ?? i}
              className={`trend__bar ${v < 0 ? 'trend__bar--down' : 'trend__bar--up'}${hover === i ? ' trend__bar--hover' : ''}`}
              style={{ animationDelay: `calc(var(--motion-duration) * ${String(i * 0.35)})` }}
              d={barPath(plot.x(i), base, end, w)}
            />
          );
        })}
        {lastIndex >= 0 && (
          <text
            className="trend__label"
            x={plot.x(lastIndex)}
            y={
              (values[lastIndex] ?? 0) < 0
                ? plot.y(values[lastIndex] ?? 0) + 16
                : plot.y(values[lastIndex] ?? 0) - 8
            }
            textAnchor="middle"
          >
            {axisMoney(values[lastIndex] ?? 0)}
          </text>
        )}
        <HitBands plot={plot} count={months.length} onHover={setHover} />
      </svg>
      {shown !== null && shown !== undefined && hover !== null && (
        <Tooltip
          x={plot.x(hover)}
          y={Math.min(plot.y(shown.profit), base)}
          width={width}
          title={shown.label}
          value={formatCents(shown.profit)}
        />
      )}
    </>
  );
}

export function HomeTrends() {
  const trends = useBridge<Trends>(loadTrends);
  if (trends.status === 'loading') {
    return (
      <section
        className="page-surface home-trends home-trends--loading"
        aria-busy="true"
        aria-label="Loading the charts"
      />
    );
  }
  if (trends.status === 'failed') {
    return (
      <section className="page-surface home-trends">
        <p className="home-trends__problem">
          The charts could not be drawn. Your figures above are not affected.
        </p>
      </section>
    );
  }
  const { months, yearLabel } = trends.value;
  if (months.length === 0) return null;
  return (
    <section className="page-surface home-trends" aria-labelledby="home-trends-title">
      <h2 id="home-trends-title" className="home-section__title">
        {yearLabel}, month by month
      </h2>
      <div className="home-trends__charts">
        <Figure
          id="trend-bank"
          title="Money in the bank"
          note="At the end of each month"
          months={months}
          value={(m) => m.bankBalance}
        >
          {(width) => <BalanceChart months={months} width={width} />}
        </Figure>
        <Figure
          id="trend-profit"
          title="Profit by month"
          note="Income less expenses"
          months={months}
          value={(m) => m.profit}
        >
          {(width) => <ProfitChart months={months} width={width} />}
        </Figure>
      </div>
    </section>
  );
}
