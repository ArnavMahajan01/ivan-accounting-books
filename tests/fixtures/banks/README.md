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
