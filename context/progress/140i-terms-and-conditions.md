# 140i: Terms and Conditions in Settings

Spec: [140i](../feature-specs/11-demo-9-settings-help-backup/140i-terms-and-conditions.md)
Status: Built, wording is a draft for the author's approval
Date: 2026-11-29
Branch: feature/11-demo-9-settings-help-backup

## What was done

- The terms in 21 sections in `src/renderer/legal/legal-documents.ts`, shown at `#/settings/terms` by the 140h reader, with a review copy in `context/legal/terms-and-conditions.md`.
- Australian Consumer Law kept in full; no fixed cap, broad indemnity, no-refunds rule, one-sided changes, arbitration or exclusive venue. The written agreement comes before these terms, and the law before both.

## Verified

- As 140h: `npm run check`, `format:check`, `test:layout` pass; the Settings test opens the terms from the card and from the policy.

**Not checked:** a lawyer's review; the client's agreement (recorded through the written process, not in the app).
