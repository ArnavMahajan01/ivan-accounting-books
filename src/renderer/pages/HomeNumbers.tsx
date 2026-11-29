import type { ReactNode } from 'react';
import { formatDateAU } from '@shared/dates';
import type { HomeSummary } from '@shared/views';
import { CountUpAmount, CountUpNumber } from '../motion/CountUp';
import { routeHref, type RouteId } from '../routes';
import './HomePage.css';
import { tourAnchor } from '../walkthrough/tour-anchors';

interface NumberItem {
  readonly key: string;
  readonly label: string;
  readonly figure: ReactNode;
  readonly note: string;
  readonly route: RouteId;
}

// Each number counts to its value (spec 140v), and opens the page that shows what it is made of. The BAS worksheet and Reports do not
// exist yet, so GST owing and Profit open Accounts, where the same balances are.
function items(summary: HomeSummary): NumberItem[] {
  const accounts = summary.bank.accountCount;
  const { count, oldest } = summary.linesToReview;
  return [
    {
      key: 'bank',
      label: 'Bank balance',
      figure: <CountUpAmount cents={summary.bank.balance} rememberAs="home-bank" />,
      note: `${String(accounts)} ${accounts === 1 ? 'account' : 'accounts'}`,
      route: 'bank',
    },
    {
      key: 'review',
      label: 'Lines to review',
      figure: <CountUpNumber value={count} rememberAs="home-review" />,
      note: oldest === null ? 'none waiting' : `oldest ${formatDateAU(oldest)}`,
      route: 'to-review',
    },
    {
      key: 'gst',
      label: `GST owing, ${summary.gst.periodLabel}`,
      figure: <CountUpAmount cents={summary.gst.owing} rememberAs="home-gst" />,
      note: 'so far this period',
      route: 'accounts',
    },
    {
      key: 'profit',
      label: `Profit, ${summary.profit.yearLabel}`,
      figure: <CountUpAmount cents={summary.profit.amount} rememberAs="home-profit" />,
      note: `since ${formatDateAU(summary.profit.from)}`,
      route: 'accounts',
    },
  ];
}

export function HomeNumbers({ summary }: { readonly summary: HomeSummary }) {
  return (
    <ul className="home-numbers__list" {...tourAnchor('home-numbers')}>
      {items(summary).map((item) => (
        <li key={item.key}>
          <a href={routeHref(item.route)} className="home-number">
            <span className="home-number__label">{item.label}</span>
            <span className="home-number__figure">{item.figure}</span>
            <span className="home-number__note">{item.note}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
