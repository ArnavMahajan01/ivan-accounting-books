# 140i: Terms and Conditions in Settings

The author asked on 2026-11-29 for detailed terms and conditions beside the privacy policy (140h), written fresh for this app from the pattern of his Admin Dashboard drafts (that project's spec 154e) and the reference terms he supplied.

**Client sees:** **Terms and conditions** in the Settings card **Privacy and terms**, on its own page, the same way as the privacy policy.

## Depends On

- 140h (the profile, the reader and the Settings card)

## Implementation

1. `src/renderer/legal/legal-documents.ts`: the terms as plain structured text. Parties and how agreement is recorded; the licence; ownership of his books; what the app is and is not (a bookkeeping tool, not tax, accounting or legal advice, no ATO lodgement, no bank connection); his records and review duties; bank files; Google and sharing; Admin Dashboard invoices; backups and the recovery key; his Mac's security; acceptable use; fees, support and updates under the written agreement; changes; the Australian Consumer Law; faults and responsibility; confidentiality and support access; ending use and removing data; disputes and governing law; general terms; contact.
2. The same reader, route (`#/settings/terms`), review copy and file snapshot as 140h.

## Rules And Edge Cases

- Australian Consumer Law rights are kept in full. The terms have no blanket no-refunds rule, fixed dollar cap, broad indemnity, one-sided change rule, foreign or exclusive venue, arbitration or class-action waiver (ACCC unfair contract terms guidance, as in the Admin Dashboard drafts).
- A negotiated written agreement with the client wins over a general term, and the law wins over both.
- No fee, subscription, support period or ownership assignment is invented. They belong in the written agreement.

## Scope Limits

- No acceptance checkbox, onboarding step or stored acceptance. The author and client agree the version through their written process.
- Not legal advice. An Australian lawyer's review is recommended.

## Check When Done

- Settings, Terms and conditions opens the page with its sections, links to the privacy policy, and Back to Settings.
- The review copy matches the app's text.
- The checks in `README.md` ("Every Spec") pass.
