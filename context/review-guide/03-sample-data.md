# 03: The Sample Data, and Every Invented File

## What the sample book is

An invented joinery business, **Harbour Lane Joinery Pty Ltd**, built by code
(`src/services/sample/build-sample-books.ts`, data in `sample-data.ts`). It is deterministic: the
same day always gives the same books. It was solved so the figures match the signed-off wireframes
exactly **on 23 November 2026**. On later days the books "run on to today", so some numbers move a
little. Never read numbers out to the client from this guide; read them off the screen.

It lives in its own file (`sample/books.db` in the data folder), never mixed with his own books.
While it is open, **"Sample data"** shows beside every page title and the sidebar shows the sample
business name.

### What is in it

| Thing | What |
|---|---|
| Business | Harbour Lane Joinery Pty Ltd, an invented ABN, GST registered, cash basis, quarterly BAS |
| Chart of accounts | The default chart, 40 accounts (`src/domain/chart-template.ts`), including 1090 Transfers in transit |
| Bank accounts | **Business One ··4821** (account 1000) and **Business Cash Reserve ··7730** (account 1010), both "Westpac" |
| Entries | About 94 posted journal entries from 1 July 2026 (the count on 23 November) |
| One changed entry | The Bunnings $342.15 purchase: Posted, then Changed ("Account changed from Tools and small equipment to Materials and supplies"), to show history |
| Contacts | 8 customers (Smith Renovations, Harbourview Developments, Ng & Sons Constructions, Ellis Bathrooms, Lakeside Home Builders, Foster Fitouts, Marlow Building Co, Pacific Hotel Fitouts (Fiji)) and 17 suppliers (Timberlink, Northern Plywood Co, Bunnings, Corner Hardware Supplies, Ampol, A. Nguyen Electrical, Hollis Painting, Marsh Property Group, SkyLink Mobile, Sunstate Energy, Coverwise Insurance, Cloudcut Design Software, Toolmart, Staples & Co, Lowe & Partners Accounting, Westpac, Australian Taxation Office) |
| Rules | Three: Timberlink is always materials; Westpac account fee; Phone and internet split 70% and 30%. None posts by itself |
| Statement lines | **None.** A fresh sample has nothing imported and nothing in To review |
| Invoices | None. They come from the invoice files below |
| Locked periods | None |

### The figures to expect

On 23 November 2026 (they drift a little on later days):

| Where | Figure |
|---|---|
| Home, Bank balance | $43,642.35 across 2 accounts |
| Home, Lines to review | 0 |
| Home, GST owing for the quarter | $3,184.20 |
| Home, Profit for the financial year | $42,453.50 |
| Business One, sample balance on 20 November | $18,642.35 (matches the 9 to 20 November file's closing balance) |
| **BAS worksheet, July to September 2026, GST to pay (1A less 1B)** | **$785.16. This one does not move.** |

### Loading, clearing and refreshing

- **First launch** (no books yet): click **Start with sample data**.
- **Any time after:** Settings, **Developer** card, **Load sample data**. To go back to his own
  books: **Clear sample data**. The confirmation says his own books are not touched, and that is
  true: it deletes only the `sample/` folder.
- **Fresh sample books before a demo or a test:** Clear, then Load. A demo that locks a quarter,
  merges contacts or reconciles changes the sample books, so refresh them before the next run.
- **The Developer card and the first-launch choice disappear** when `SAMPLE_DATA_SWITCH` in
  `src/main/build-flags.ts` is set to `false` (spec 150, the go-live build). Today it is `true`.

### How to check the sample data is right

1. Load fresh sample books.
2. Home: four numbers, each in money format, with a minus sign where negative.
3. Accounts: 40 accounts in groups, bank accounts first. GST shows with a minus sign (money owed).
4. Reports, Trial balance: **"Balanced: debits equal credits."**
5. Reports, Balance sheet: **"Assets equal liabilities plus equity."**
6. Reports, BAS worksheet, Jul to Sep 2026: GST to pay **$785.16**.
7. Transactions: search `342.15`, one Bunnings row; its panel's History shows Posted, then Changed.
8. From the terminal, the books check works on a copy of the sample file:
   ```sh
   cp "$HOME/Library/Application Support/Accounting Books Dev/sample/books.db" /tmp/sample-copy.db
   npm run ledger -- check --file /tmp/sample-copy.db
   npm run ledger -- trial-balance --file /tmp/sample-copy.db
   ```
   Expected: `Books check: ok (...)` and `Balanced: yes`. (The tool refuses the app's own data
   folder, so copy the file out first. Quit the app before copying so the file is complete.)

## The invented bank files (`tests/fixtures/westpac/`)

Built from the sample books' own November movements, so they fit together. Importing a file only
puts lines in To review; it never posts anything by itself (unless a rule is set to).

| File | Lines | Closing balance | Use it to test |
|---|---|---|---|
| `business-one-2-13-nov-2026.ofx` | 11 | $14,917.45 | The first clean import. "First file for this account" |
| `business-one-2-13-nov-2026-xml.ofx` | the same 11, XML form | same | That the XML form of OFX reads the same |
| `business-one-9-20-nov-2026.ofx` | 13 (6 overlap, 7 new) | $18,642.35 | Duplicates skipped, "Closing balance matches" |
| `business-one-16-23-nov-2026-bad-date.ofx` | 5 already in, 3 new, 1 with `20261131` | $20,898.35 | One line refused with its reason; a $100.00 difference explained |
| `cash-reserve-jul-nov-2026.ofx` | 3 transfers in | $25,000.00 | A second account found by its last four digits |
| `business-one-21-23-nov-2026-demo-4.ofx` | 12 new | $21,233.20 | Demo 4: posting, payees (TOTAL TOOLS MASCOT x3), split (OFFICEWORKS), transfer ($1,500 to Cash Reserve), suggestions. Also the deposits for INV-1061 and INV-1062 (Demo 8) |
| `cash-reserve-21-23-nov-2026-demo-4.ofx` | 1 ($1,500 in) | $26,500.00 | The other side of the transfer |
| `business-one-24-26-nov-2026-demo-5.ofx` | 5 (two BUNNINGS, one TIMBERLINK, a deposit, the fee) | $22,373.35 | Demo 5: rules that post by themselves. Its deposit half pays INV-1063 (Demo 8) |
| `other-account-16-nov-2026.ofx` | account ending 9999 | n/a | "Not one of your bank accounts", refused |
| `business-one-no-transactions.ofx` | 0 | n/a | A statement with nothing in it |
| `empty.ofx` | zero bytes | n/a | An empty file |

**Order matters.** For Demo 4 and later, do **not** import the bad-date file first, or Business
One's closing balance shows a difference afterwards. The order for each demo is in its file
(07 to 13 in this folder).

## The invented files from other banks (`tests/fixtures/banks/`, specs 139b and 139c)

Written from the OFX standard and banks' public help pages. None is from a real file.

| File | What is unusual about it |
|---|---|
| `sgml-crlf.ofx` | Old text layout, Windows line endings, dates with times and zones, a `+` amount, an amount with one decimal |
| `xml-header.qfx` | XML layout with `<?xml?>` and `<?OFX?>` headers, an account number with dashes, `&amp;` |
| `one-line.qbo` | QBO (Intuit's tags), all on one line, a savings account, a payee in a `PAYEE` block |
| `credit-card-lower-case.ofx` | A credit card statement in lower-case tags, a byte order mark, a masked card number, descriptions in `MEMO` only, an accented letter, no `FITID` |
| `two-accounts.ofx` | Two accounts in one file: refused, "export one account at a time" |
| `no-header-signed.csv` | No header row; date, signed amount with `+`, description, balance; CRLF |
| `headers-day-month-name.csv` | A header row, dates like `03 Nov 26`, a quoted description with a comma and `&`, extra columns |
| `split-debit-credit.csv` | Separate debit and credit columns, `$1,250.00` amounts, a quote inside a quote, a transaction id column |
| `year-first-cr-dr.csv` | Dates as `2026-11-02`, amounts written `59.00 DR` and `12.40 CR` |
| `bad-rows.csv` | An impossible day, a word for a date, both columns filled, a zero, and one good row |
| `ambiguous-dates.csv` | Dates that could be read either way round, so the screen asks day first or year first |

**Important:** these files have their own invented account numbers. To import them into the sample
books, an OFX file's last four digits must match a bank account in the books, or it is refused as
"not one of your bank accounts". A CSV has no account number, so the sheet asks **This file is for**
and you pick the account. To try the OFX ones, first add a bank account in Settings with the same
last four digits as the file (open the file in a text editor and look at `ACCTID`).

## The invented invoice files (`tests/fixtures/invoices/`)

As the Admin Dashboard would write them (spec 125, versioned JSON).

| File | What is in it |
|---|---|
| `admin-dashboard-invoices-2026-11-22.json` | INV-1061 and INV-1062 (paid by the deposits in the Demo 4 bank file), INV-1063 (half paid by the deposit in the Demo 5 file), INV-1064 (overdue, for a new customer, Coastal Body Corporate), and a quote, which is left out |
| `admin-dashboard-invoices-2026-11-25.json` | INV-1061 again (already in the books, skipped), INV-1064 version 2 (replaces version 1), and credit note CN-0012 for INV-1062 |

For the PDF button, put any small invented PDF named `INV-1061.pdf` beside the file in the
linked folder.

## Where real files may go, if ever

`tests/private/` is ignored by git (as are `*.db`, `.env` and `/references/`). Even so: never put a
real file into a test that `npm test` runs, never paste its contents to Claude, and never take a
guide screenshot of it. File 15 covers testing with your own files.
