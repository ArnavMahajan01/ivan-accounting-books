// Adds one of his bank accounts or credit cards, linked to the ledger account that holds its
// balance: an asset for a bank account, a liability for a card (spec 140g). Renaming and
// deactivating are in manage-bank-accounts.ts.

import type { BankAccount } from '@domain/bank-accounts';
import { getAccountById, listAccounts } from '@data/account-repository';
import { accountForRole } from '@data/account-role-repository';
import { getTaxCodeByShortCode } from '@data/tax-code-repository';
import { ACCOUNT_ROLES } from '@shared/kinds';
import {
  getBankAccountById,
  getBankAccountByLedgerAccount,
  insertBankAccount,
} from '@data/bank-account-repository';
import { newId } from '@shared/ids';
import { err, ok, type Result } from '@shared/result';
import { recordAudit } from './audit';
import type { ServiceContext } from './context';
import { addAccount } from './manage-accounts';

export interface NewBankAccount {
  readonly name: string;
  readonly bank: string;
  /** Exactly four digits. The rest of the account number is never stored. */
  readonly lastFour: string;
  readonly ledgerAccountId: string;
  /** Another of his bank accounts that this one sits under (client question 4). */
  readonly parentId?: string;
}

export type AddBankAccountError =
  | 'empty-name'
  | 'empty-bank'
  | 'bad-last-four'
  | 'account-not-found'
  | 'not-a-bank-account'
  | 'no-free-code'
  | 'already-linked'
  | 'parent-not-found'
  | 'parent-is-a-sub-account';

export function addBankAccount(
  ctx: ServiceContext,
  input: NewBankAccount,
): Result<BankAccount, AddBankAccountError> {
  const name = input.name.trim();
  const bank = input.bank.trim();
  if (name === '') return err('empty-name');
  if (bank === '') return err('empty-bank');
  if (!/^\d{4}$/.test(input.lastFour)) return err('bad-last-four');
  return ctx.db.transaction((): Result<BankAccount, AddBankAccountError> => {
    const ledger = getAccountById(ctx.db, input.ledgerAccountId);
    if (ledger === null) return err('account-not-found');
    if (!canHoldABankAccount(ctx, ledger.id, ledger.type)) return err('not-a-bank-account');
    if (getBankAccountByLedgerAccount(ctx.db, ledger.id) !== null) return err('already-linked');
    const parent = input.parentId === undefined ? null : getBankAccountById(ctx.db, input.parentId);
    if (input.parentId !== undefined) {
      if (parent === null) return err('parent-not-found');
      // One level only: a sub-account of a sub-account is not something his accounts have.
      if (parent.parentId !== null) return err('parent-is-a-sub-account');
    }
    const now = ctx.clock.now();
    const account: BankAccount = {
      id: newId('bnk', ctx.random),
      name,
      bank,
      lastFour: input.lastFour,
      ledgerAccountId: ledger.id,
      parentId: parent?.id ?? null,
      active: true,
      createdAt: now,
      updatedAt: now,
    };
    insertBankAccount(ctx.db, account);
    recordAudit(ctx, {
      kind: 'bank-account.add',
      table: 'bank_account',
      rowId: account.id,
      before: null,
      after: account,
    });
    return ok(account);
  })();
}

/**
 * Whether an account can hold a bank account's or card's balance: an asset or a liability with no
 * job of its own (the GST, transfers, receivables or sales account, found by role, never by code).
 */
export function canHoldABankAccount(ctx: ServiceContext, id: string, type: string): boolean {
  if (type !== 'asset' && type !== 'liability') return false;
  return ACCOUNT_ROLES.every((role) => accountForRole(ctx.db, role) !== id);
}

/**
 * The code for a new ledger account for a bank account or card: the first unused one counting up in
 * tens from where the default chart keeps them (1000 for bank accounts, 2000 for cards). Null when
 * all ten are taken; he can then make one in Accounts and choose it.
 */
export function nextBankLedgerCode(
  used: ReadonlySet<string>,
  type: 'asset' | 'liability',
): string | null {
  const start = type === 'asset' ? 1000 : 2000;
  for (let code = start; code < start + 100; code += 10) {
    if (!used.has(String(code))) return String(code);
  }
  return null;
}

/** Adds a bank account or card with a new ledger account of its own, named after it, in one go. */
export function addBankAccountWithNewLedger(
  ctx: ServiceContext,
  input: Omit<NewBankAccount, 'ledgerAccountId'>,
  type: 'asset' | 'liability',
): Result<BankAccount, AddBankAccountError> {
  const name = input.name.trim();
  if (name === '') return err('empty-name');
  if (input.bank.trim() === '') return err('empty-bank');
  if (!/^\d{4}$/.test(input.lastFour)) return err('bad-last-four');
  const run = ctx.db.transaction((): Result<BankAccount, AddBankAccountError> => {
    const code = nextBankLedgerCode(new Set(listAccounts(ctx.db).map((a) => a.code)), type);
    if (code === null) return err('no-free-code');
    const ledger = addAccount(ctx, {
      code,
      name,
      type,
      // Money moving through a bank account or card has no GST of its own.
      defaultTaxCodeId: getTaxCodeByShortCode(ctx.db, 'N-T')?.id ?? null,
    });
    if (!ledger.ok) return err('no-free-code');
    const added = addBankAccount(ctx, { ...input, ledgerAccountId: ledger.value.id });
    // A refusal here undoes the new ledger account too.
    if (!added.ok) throw new RefusedInside(added.error);
    return added;
  });
  try {
    return run();
  } catch (error) {
    if (error instanceof RefusedInside) return err(error.reason);
    throw error;
  }
}

/** Carries a refusal out of a transaction so the transaction rolls back. */
class RefusedInside extends Error {
  constructor(readonly reason: AddBankAccountError) {
    super(reason);
  }
}
