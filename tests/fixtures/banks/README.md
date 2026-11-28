# Invented statement files in other banks' styles (spec 139b)

Written from the OFX standard and banks' public help pages, never from a real file. Every name,
number and amount is invented (CLAUDE.md hard rule 3).

- `sgml-crlf.ofx`: the SGML layout with Windows line endings, times and zones on dates, a `+` amount
  and an amount with one decimal.
- `xml-header.qfx`: the XML layout with `<?xml?>` and `<?OFX?>` headers, an account number with
  dashes, and `&amp;`.
- `one-line.qbo`: a QBO file with Intuit's own tags, all on one line, a savings account, and a payee
  in a `PAYEE` block.
- `credit-card-lower-case.ofx`: a credit card statement in lower-case tags, with a byte order mark,
  a masked card number, descriptions in `MEMO` only, an accented letter, and no `FITID`.
- `two-accounts.ofx`: two accounts in one file, which is refused ("export one account at a time").

CSV files (spec 139c), each in a different layout, all invented:

- `no-header-signed.csv`: no header row; date, a signed amount with `+`, description, balance; CRLF.
- `headers-day-month-name.csv`: a header row, dates like `03 Nov 26`, a quoted description with a
  comma and `&`, and extra columns.
- `split-debit-credit.csv`: separate debit and credit columns, `$1,250.00` amounts, a quote inside a
  quoted description, and a transaction id column.
- `year-first-cr-dr.csv`: dates as `2026-11-02`, and amounts written `59.00 DR` and `12.40 CR`.
- `bad-rows.csv`: an impossible day, a word for a date, both columns filled, a zero, and one good row.
- `ambiguous-dates.csv`: dates that could be read either way round, so the guess is not sure.
