// The words for each job on Home, from the facts the main process sends. Plain language, in the
// same words as the buttons and pages (guide-writing-rules.md).

import { formatDateAU } from '@shared/dates';
import { assertNever } from '@shared/kinds';
import { formatCents } from '@shared/money';
import type { FolderCheck } from '@shared/invoices';
import type { GoogleStatus } from '@shared/sheets';
import type { NextStep } from '@shared/views';
import type { RouteId } from '../routes';

export interface StepText {
  readonly title: string;
  readonly detail: string;
  /** The one button on the row, and the page it opens. Null for a job that is done. */
  readonly action: { readonly label: string; readonly route: RouteId } | null;
}

function plural(count: number, one: string, many: string): string {
  return `${String(count)} ${count === 1 ? one : many}`;
}

export function describeStep(step: NextStep): StepText {
  switch (step.id) {
    case 'review-lines':
      return step.state === 'done'
        ? { title: 'Bank lines reviewed', detail: 'No bank lines are waiting.', action: null }
        : {
            title: `Review ${plural(step.count, 'bank line', 'bank lines')}`,
            detail:
              step.oldest === null
                ? 'They are waiting for an account.'
                : `The oldest is from ${formatDateAU(step.oldest)}.`,
            action: { label: 'Review', route: 'to-review' },
          };
    case 'reconcile':
      return {
        title: `Reconcile ${step.accountName}`,
        detail: `Statement closing balance on ${formatDateAU(step.statementDate)}: ${formatCents(step.statementBalance)}`,
        action: { label: 'Reconcile', route: 'bank' },
      };
    case 'back-up':
      return step.state === 'done'
        ? { title: 'Books backed up', detail: 'Your last backup is recent.', action: null }
        : {
            title: 'Back up your books',
            detail:
              step.daysSince === null
                ? 'There is no backup yet.'
                : `Your last backup was ${plural(step.daysSince, 'day', 'days')} ago.`,
            action: { label: 'Back up now', route: 'settings' },
          };
    case 'bas-due': {
      const when =
        step.daysToDue < 0
          ? `${plural(-step.daysToDue, 'day', 'days')} overdue`
          : `in ${plural(step.daysToDue, 'day', 'days')}`;
      return {
        title: `BAS for ${step.periodLabel}`,
        detail: `Due ${formatDateAU(step.dueDate)}, ${when}.${step.ready ? '' : ' Not ready until the period ends.'}`,
        action: { label: 'Open worksheet', route: 'reports' },
      };
    }
    case 'accountant-changes':
      return step.state === 'done'
        ? { title: 'Accountant’s changes', detail: 'None are waiting.', action: null }
        : {
            title: `${plural(step.count, 'change', 'changes')} from your accountant`,
            detail: 'They wait for you to accept or reject them.',
            action: { label: 'Review changes', route: 'accountant-changes' },
          };
    case 'invoices-overdue':
      return {
        title: `${plural(step.count, 'invoice', 'invoices')} overdue`,
        detail: `${formatCents(step.cents)} is past its due date and not paid yet.`,
        action: { label: 'See invoices', route: 'invoices' },
      };
    default:
      return assertNever(step);
  }
}

/** Google asking him to sign in again (spec 140a). Not connected at all is not a job. */
export function googleStep(status: GoogleStatus): StepText | null {
  if (status.kind !== 'needs-sign-in') return null;
  return {
    title: 'Sign in to Google again',
    detail:
      'Your shared sheets cannot be updated, or your accountant’s changes read, until you do.',
    action: { label: 'Open Settings', route: 'settings' },
  };
}

/**
 * Google not set up, after he chose Skip for now at the end of the walkthrough (spec 140n): a
 * reminder until it is set up. Without that choice, not being set up is not a job.
 */
export function setUpGoogleStep(status: GoogleStatus, skipped: boolean): StepText | null {
  if (!skipped || status.kind !== 'not-set-up') return null;
  return {
    title: 'Set up Google',
    detail: 'To publish reports and share them with your accountant. Set up Google… shows you how.',
    action: { label: 'Open Settings', route: 'settings' },
  };
}

/** New invoices from the Admin Dashboard waiting in the linked folder, or the folder gone (spec 140a). */
export function invoiceFolderStep(check: FolderCheck): StepText | null {
  switch (check.kind) {
    case 'waiting': {
      const count = check.preview.added.length + check.preview.replaced.length;
      return {
        title:
          count > 0
            ? `${plural(count, 'document', 'documents')} to add to your books`
            : 'New documents to add to your books',
        detail: `They arrived in ${check.folderName} from the Admin Dashboard.`,
        action: { label: 'See invoices', route: 'invoices' },
      };
    }
    case 'unreadable':
      return {
        title: 'The invoices folder cannot be read',
        detail: `${check.folderName} was moved, renamed or removed.`,
        action: { label: 'Open Settings', route: 'settings' },
      };
    case 'not-linked':
    case 'nothing-new':
      return null;
    default:
      return assertNever(check);
  }
}
