// A report's figures (specs 090 to 095): headings, accounts and totals, with every account figure
// a button that opens the lines behind it (spec 093). His notes columns are typed into here.

import { formatCents } from '@shared/money';
import type { Drill, ReportRequest, ReportView } from '@shared/reports';
import { percentText } from '@shared/percent';
import { CountUpAmount } from '../motion/CountUp';
import { growFrom } from '../motion/view-transition';

export function ReportTable({
  view,
  request,
  onDrill,
  onNote,
}: {
  readonly view: ReportView;
  readonly request: ReportRequest;
  readonly onDrill: (drill: Drill, label: string) => void;
  /** A note typed into one of his notes columns: which column, which row, what. */
  readonly onNote?: (column: number, rowKey: string, text: string) => void;
}) {
  const ownStart = view.columns.length - request.ownColumns.length;
  return (
    <div className="report__scroll">
      <table className="report" aria-label={view.title}>
        <thead>
          <tr>
            <th scope="col">{view.rowHeading}</th>
            {view.columns.map((c) => (
              <th key={c.key} scope="col" className="report__n">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {view.rows.map((row) => {
            // A click anywhere on a row opens its first figure's lines (spec 140u). The figure
            // itself stays the button, for the keyboard and screen readers.
            const firstDrill = row.cells.find((c) => c.kind === 'money' && c.drill !== null);
            const drill = firstDrill?.kind === 'money' ? firstDrill.drill : null;
            return (
              <tr
                key={row.key}
                className={`report__row report__row--${row.kind}${drill === null ? '' : ' report__row--drill'}`}
                onClick={
                  drill === null
                    ? undefined
                    : (event) => {
                        if ((event.target as HTMLElement).closest('button, input, a') !== null)
                          return;
                        growFrom(event.currentTarget.querySelector('.report__figure'), () => {
                          onDrill(drill, row.label);
                        });
                      }
                }
              >
                <th scope="row">
                  {row.code !== null && <span className="report__code">{row.code} </span>}
                  {row.label}
                </th>
                {row.cells.map((cell, i) => {
                  const column = view.columns[i];
                  const own = i >= ownStart ? request.ownColumns[i - ownStart] : undefined;
                  if (own?.kind === 'notes' && row.kind === 'account' && onNote !== undefined) {
                    return (
                      <td key={column?.key ?? i}>
                        <input
                          className="review-field report__note"
                          aria-label={`${own.name} for ${row.label}`}
                          value={own.notes[row.key] ?? ''}
                          onChange={(e) => {
                            onNote(i - ownStart, row.key, e.target.value);
                          }}
                        />
                      </td>
                    );
                  }
                  switch (cell.kind) {
                    case 'money':
                      return (
                        <td key={column?.key ?? i} className="report__n">
                          {cell.drill === null ? (
                            row.kind === 'total' || row.kind === 'grand' ? (
                              // Totals count to a new period's figure (spec 140v).
                              <CountUpAmount cents={cell.cents} />
                            ) : (
                              <span className="amount">{formatCents(cell.cents)}</span>
                            )
                          ) : (
                            <button
                              type="button"
                              className="report__figure amount"
                              aria-label={`${formatCents(cell.cents)}, ${row.label}, ${column?.label ?? ''}: see the lines`}
                              onClick={(event) => {
                                const { drill } = cell;
                                // The figure grows into its lines (spec 140v).
                                if (drill !== null) {
                                  growFrom(event.currentTarget, () => {
                                    onDrill(drill, row.label);
                                  });
                                }
                              }}
                            >
                              {formatCents(cell.cents)}
                            </button>
                          )}
                        </td>
                      );
                    case 'percent':
                      return (
                        <td key={column?.key ?? i} className="report__n">
                          {percentText(cell.bp)}
                        </td>
                      );
                    case 'text':
                      return <td key={column?.key ?? i}>{cell.text}</td>;
                    case 'flag':
                      return <td key={column?.key ?? i}>{cell.on ? 'Over' : ''}</td>;
                    case 'empty':
                      return <td key={column?.key ?? i} />;
                  }
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
