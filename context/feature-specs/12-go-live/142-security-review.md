# 142: Security Review of the Whole App

A full review against `security-context.md` and the risk register before real data goes in.

**Client sees:** nothing.

## Depends On

- 141

## Implementation

1. Run the security checklist from `security-context.md`, the dependency audit, and a search for secrets and real data in the repository.
2. Update every risk in `security-risks.md` with its status and spec.

## Check When Done

- No open High risk without an accepted reason from the author.
