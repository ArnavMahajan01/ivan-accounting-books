// "Match your bank's columns" (spec 139e; wireframe W14, from F03's brainstorm). A CSV file has
// no account number and no standard layout, so the client says which bank account it is for and,
// the first time, which column is which, on his own file's first rows. The usual preview updates
// below as he changes them; Import saves the columns for that account, so its next file goes
// straight to the preview.

import { useCallback, useEffect, useRef, useState } from 'react';
import type { ColumnMap, CsvStart } from '@shared/column-map';
import type { ImportPreview } from '@shared/views';
import { bridge } from '../bridge';
import { Button } from '../components/Button';
import { Sheet } from '../components/Sheet';
import { plural, refusalText } from './import-text';
import { mapOf, PROBLEM_WORDS, ROLES, ROLE_WORDS, rolesOf, type Role } from './column-roles';
import { PreviewBody } from './ImportSheet';
import './CsvSheet.css';

type View =
  | { readonly kind: 'choose' }
  | { readonly kind: 'loading' }
  | { readonly kind: 'preview'; readonly preview: ImportPreview; readonly saved: boolean }
  | { readonly kind: 'problem'; readonly text: string };

export function CsvSheet({
  csv,
  onClose,
  onConfirm,
}: {
  readonly csv: CsvStart;
  readonly onClose: () => void;
  readonly onConfirm: (preview: ImportPreview) => void;
}) {
  const width = Math.max(0, ...csv.rows.map((r) => r.length));
  // A CSV names no account, so he chooses it, unless he has only one: a guess once put a file into
  // the wrong account (spec 140f).
  const only = csv.accounts.length === 1 ? csv.accounts[0] : undefined;
  const [accountId, setAccountId] = useState(only?.id ?? '');
  const [editing, setEditing] = useState(false);
  const [roles, setRoles] = useState<Role[]>(rolesOf(csv.guess?.map ?? null, width));
  const [skipRows, setSkipRows] = useState(csv.guess?.map.skipRows ?? 0);
  const [dateOrder, setDateOrder] = useState<ColumnMap['dateOrder']>(
    csv.guess?.map.dateOrder ?? 'day-first',
  );
  const [dateOrderSure, setDateOrderSure] = useState(csv.guess?.dateOrderSure ?? false);
  const [changed, setChanged] = useState(false);
  const [view, setView] = useState<View>({ kind: only === undefined ? 'choose' : 'loading' });
  const latest = useRef(0);

  const ask = useCallback(
    (map: ColumnMap | null) => {
      if (accountId === '') return;
      latest.current += 1;
      const mine = latest.current;
      setView({ kind: 'loading' });
      const api = bridge();
      void api['bank.csvPreview']({ csvId: csv.csvId, bankAccountId: accountId, map }).then(
        (result) => {
          if (mine !== latest.current) return;
          if (!result.ok) {
            setView({ kind: 'problem', text: 'The file could not be read. Try again.' });
          } else if (result.value.kind === 'preview') {
            if (map === null) {
              // The account's saved columns fitted: show them, should he want to change them.
              setRoles(rolesOf(result.value.map, width));
              setSkipRows(result.value.map.skipRows);
              setDateOrder(result.value.map.dateOrder);
            }
            setView({ kind: 'preview', preview: result.value.preview, saved: map === null });
          } else if (result.value.kind === 'needs-map') {
            setEditing(true);
            setChanged(result.value.changed);
            if (result.value.map !== null) {
              setRoles(rolesOf(result.value.map, width));
              setSkipRows(result.value.map.skipRows);
              setDateOrder(result.value.map.dateOrder);
              setDateOrderSure(result.value.dateOrderSure);
              // Show what the guess reads, straight away.
              void Promise.resolve().then(() => {
                ask(result.value.kind === 'needs-map' ? result.value.map : null);
              });
            } else setView({ kind: 'problem', text: PROBLEM_WORDS['no-date'] });
          } else {
            setView({ kind: 'problem', text: refusalText(result.value.reason, null) });
          }
        },
      );
    },
    [accountId, csv.csvId, width],
  );

  // A new account: its saved columns, if any fit, or the guess.
  useEffect(() => {
    setEditing(false);
    ask(null);
  }, [ask]);

  const built = mapOf(roles, { skipRows, dateOrder });
  const change = (next: {
    roles?: Role[];
    skipRows?: number;
    dateOrder?: ColumnMap['dateOrder'];
  }) => {
    const r = next.roles ?? roles;
    const s = next.skipRows ?? skipRows;
    const d = next.dateOrder ?? dateOrder;
    if (next.roles !== undefined) setRoles(r);
    if (next.skipRows !== undefined) setSkipRows(s);
    if (next.dateOrder !== undefined) setDateOrder(d);
    const map = mapOf(r, { skipRows: s, dateOrder: d });
    if (map.ok) ask(map.map);
    else setView({ kind: 'problem', text: PROBLEM_WORDS[map.problem] });
  };

  const preview = view.kind === 'preview' ? view.preview : null;
  const count = preview?.counts.new ?? 0;

  if (csv.accounts.length === 0) {
    return (
      <Sheet
        title={csv.fileName}
        onClose={onClose}
        actions={
          <Button variant="main" onClick={onClose}>
            Close
          </Button>
        }
      >
        <p className="import-sheet__message">
          Add the bank account this file is for in Settings, Bank accounts, then import it again.
        </p>
      </Sheet>
    );
  }

  return (
    <Sheet
      title={csv.fileName}
      size="wide"
      description="A CSV file from your bank. Say which account it is for, and check the columns."
      onClose={onClose}
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button
            variant="main"
            disabled={preview === null || count === 0}
            onClick={() => {
              if (preview !== null) onConfirm(preview);
            }}
          >
            {count === 0 ? 'Nothing to import' : `Import ${plural(count, 'line', 'lines')}`}
          </Button>
        </>
      }
    >
      <div className="csv-sheet">
        <label className="csv-sheet__field">
          <span>This file is for</span>
          <select
            className="review-field"
            value={accountId}
            onChange={(e) => {
              setAccountId(e.target.value);
            }}
          >
            {accountId === '' && (
              <option value="" disabled>
                Choose the account
              </option>
            )}
            {csv.accounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
                {a.name.includes(a.lastFour) ? '' : ` ··${a.lastFour}`} · {a.bank}
              </option>
            ))}
          </select>
        </label>

        {!editing && view.kind === 'preview' && view.saved && (
          <p className="csv-sheet__note">
            Read with the columns saved for this account.{' '}
            <button
              type="button"
              className="review__link"
              onClick={() => {
                setEditing(true);
              }}
            >
              Change columns
            </button>
          </p>
        )}

        {editing && (
          <>
            <p className="csv-sheet__note">
              {changed
                ? "This file's columns are not the same as last time. Check which column is which."
                : 'Check which column is which. The app has made a first guess.'}{' '}
              Importing saves these columns for this account.
            </p>
            <div className="csv-sheet__options">
              <label className="csv-sheet__field">
                <span>Rows above the first transaction</span>
                <input
                  className="review-field csv-sheet__number"
                  type="number"
                  min={0}
                  max={20}
                  value={skipRows}
                  onChange={(e) => {
                    const n = Math.max(0, Math.min(20, Number(e.target.value) || 0));
                    change({ skipRows: n });
                  }}
                />
              </label>
              {!dateOrderSure && (
                <fieldset className="csv-sheet__field csv-sheet__order">
                  <legend>Dates are written</legend>
                  {(
                    [
                      ['day-first', 'Day first, as 03/04/2026 for 3 April'],
                      ['year-first', 'Year first, as 2026-04-03'],
                    ] as const
                  ).map(([value, label]) => (
                    <label key={value} className="settings-choice">
                      <input
                        type="radio"
                        name="date-order"
                        checked={dateOrder === value}
                        onChange={() => {
                          change({ dateOrder: value });
                        }}
                      />
                      {label}
                    </label>
                  ))}
                </fieldset>
              )}
            </div>
            <div className="csv-sheet__table-wrap">
              <table className="csv-sheet__table">
                <thead>
                  <tr>
                    {Array.from({ length: width }, (_, c) => (
                      <th key={c} scope="col">
                        <select
                          className="review-field"
                          aria-label={`Column ${String(c + 1)} is`}
                          value={roles[c] ?? 'ignore'}
                          onChange={(e) => {
                            const next = [...roles];
                            next[c] = e.target.value as Role;
                            change({ roles: next });
                          }}
                        >
                          {ROLES.map((r) => (
                            <option key={r} value={r}>
                              {ROLE_WORDS[r]}
                            </option>
                          ))}
                        </select>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {csv.rows.map((row, i) => (
                    <tr key={i} className={i < skipRows ? 'csv-sheet__skipped' : undefined}>
                      {Array.from({ length: width }, (_, c) => (
                        <td key={c}>{row[c] ?? ''}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {!built.ok && (
              <p className="split__problem" role="alert">
                {PROBLEM_WORDS[built.problem]}
              </p>
            )}
          </>
        )}

        {view.kind === 'choose' && (
          <p className="csv-sheet__note">
            Choose which of your bank accounts this file is for. A CSV file does not say.
          </p>
        )}
        {view.kind === 'loading' && <p aria-busy="true">Reading the file…</p>}
        {view.kind === 'problem' && built.ok && (
          <p className="split__problem" role="alert">
            {view.text}
          </p>
        )}
        {preview !== null && <PreviewBody preview={preview} />}
      </div>
    </Sheet>
  );
}
