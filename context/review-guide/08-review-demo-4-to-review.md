# 08: Folder 06, Demo 4: To Review (specs 068 to 077)

## What was built

| Spec | What |
|---|---|
| 068 | The To review screen (migration 0010) |
| 069 | Post one line with an account and GST code |
| 069a | **New:** match a line to an entry already in the books (same amount, same bank account, within five days) |
| 070 | Post many: ticked, or every suggested one |
| 071 | Payees (From/To), saved straight away with Undo |
| 072 | Split a line across accounts |
| 073 | Transfers between his accounts (through 1090 Transfers in transit) |
| 074 | Suggestions: "same as last time" and "best guess" |
| 075 | Undo the last post (or batch) |
| 076 | Guides: Review and post bank lines, Split a line, Mark a transfer |
| 077 | The demo: prepared, **not held** |

## Before you start

1. Fresh sample books.
2. On the Desktop: `business-one-2-13-nov-2026.ofx`, `business-one-9-20-nov-2026.ofx`,
   `business-one-21-23-nov-2026-demo-4.ofx`, `cash-reserve-21-23-nov-2026-demo-4.ofx`.
3. **Do not import the bad-date file** this time.

## The walk (about 15 minutes)

1. **Match.** Import `business-one-2-13-nov-2026.ofx`. **To review** (Command-2): every line says
   **Match**, "same amount in your books". The sample already holds these movements; matching links
   the bank line to the existing entry, so nothing counts twice. **Post all suggested (11)**: "11
   posted". The sidebar count goes to 0. **Undo** in the message.
2. Import `business-one-9-20-nov-2026.ofx`, **Post all suggested (7)**.
3. **New lines.** Import both `demo-4` files. To review: 13 lines. Columns: date; the bank's
   description with **From/To** under it; **Spent** and **Received**; **Match or account** with the
   GST code under it; **Post**.
4. **Suggestions.** BUNNINGS, AMPOL, SKYLINK show an account and GST code with "same as last time".
   Nothing posts without you.
5. **Keyboard posting.** Click the first row. **Return** posts it; the next row is ready. For a line
   with no suggestion, type `6010` (or `bank fees`), then **Return**. The keys are shown along the
   bottom.
6. **A payee.** First TOTAL TOOLS MASCOT line: type `Total Tools` in From/To, Return: "Saved Total
   Tools as a supplier. 2 more lines now show it." Then type `6110` in its account box, Return. The
   other two now say "same as last time".
7. **Post a group.** Tick three (click, or **Space**). **Post 3 selected**, or **Command-Return**.
   Then tick one with no account: "1 needs an account." The others still post.
8. **Split.** Select OFFICEWORKS 0412, press **S** (or **Split…**). Office supplies $86.45, Tools
   and small equipment $150.00. **Left to split $0.00 ✓**. **Save split**. Try a split that does
   not add up: Save stays unavailable.
9. **Transfer.** TRANSFER TO CASH RESERVE 7730 says **Pair**. **Transfer to Business Cash
   Reserve…**: "Matches a line in Business Cash Reserve on 23/11/2026. Both lines will be marked as
   this transfer." **Save transfer**: "2 posted". No GST, not income or expense.
10. **Undo.** Post a purchase to `Sales` on purpose. **Command-Z** or **Undo**: "Undone. 1 line is
    back in To review."
11. **Transactions** (Command-4): the posted lines with their GST. **Home**: bank balance, GST
    owing and profit have moved.
12. **Help:** the three To review guides.

## What to check

- [ ] Every post makes a balanced entry (open a few in Transactions; "What it did to the books").
- [ ] GST on a GST-inclusive purchase is one eleventh, rounded on the line (e.g. $110.00 has $10.00 GST).
- [ ] Match never creates a second entry; it links.
- [ ] A split saves only when it adds up to the line exactly.
- [ ] A transfer posts both sides together, through 1090, with no GST.
- [ ] Undo reverses the last post or batch completely, and the line comes back.
- [ ] One bad line in a batch does not stop the rest (but see the P2 below).
- [ ] Return, Command-Return, Space, S, Command-Z all work, with focus where you expect after each.
- [ ] At 1100 wide every column fits (rows go to two or three lines; known).

## Things that look unfinished, on purpose (for Demo 4)

- Rules and "Do this every time?" are Demo 5 (built, on this branch).
- Matching a deposit to an invoice is Demo 8 (built).
- Fixing a posted line from Transactions is Demo 5 (built).
- To review shows the oldest 200 lines at a time.

## Open items and decisions for you (folder 06's choices)

1. New spec 069a (Match) and its five-day window.
2. A new account 1090 Transfers in transit in the default chart (40 accounts now), and
   `account_role` naming it and the GST account.
3. From/To saved straight away with Undo (client question 26).
4. A payee match is the line's letter words, and later lines starting with them.
5. Suggestions: "same as last time" (same words) and "best guess" (same first word of 4+ letters),
   money in and out kept apart.
6. GST and From/To stacked in two-line rows so all columns fit at 1100.
7. At most 200 lines listed, oldest first.
8. Undo removes a posted entry through `removeEntry`, which rests on the spec 040 decision.

Also open (P2): lines that fail in a batch are not marked in the table (only counted in the
message); rows are tall at 1100. Then Impeccable `polish` on To review.

Ask the client: questions 18 (rules by themselves?), 19 (splits, how often?), 26 (save a payee
straight away?), "Match" as a word, anything missing compared with QuickBooks' For review tab.
