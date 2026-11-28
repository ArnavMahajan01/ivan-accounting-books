# Source: product-tour-onboarding-ui

- **Repository:** https://github.com/legioncodeinc/vibe-coding-tools, folder `plugins/web-development-tools/skills/product-tour-onboarding-ui-stinger/`
- **Commit:** `d9652ef` (2026-11-26)
- **Copied:** 2026-11-29, for spec 019a, at the author's request
- **Licence:** AGPL-3.0-or-later (the plugin's `LICENSE.md`, copied unchanged beside it)
- **Files kept:** every file in that folder (17: `SKILL.md`, `README.md`, `guides/` 00 to 06, `examples/` 2, `templates/` 2, `reports/README.md`, `research/research-summary.md`), plus `LICENSE.md`. The folder was renamed from `...-stinger` to `product-tour-onboarding-ui`.
- **Changes:** none. `diff -r` against the commit matched, apart from `LICENSE.md` and this file (2026-11-29).
- **Checked:** Markdown and one JSON template only. No scripts, hooks or network calls. Every file was read in full on 2026-11-29.

## Role In This Project

Guidance for the first-launch walkthrough (specs 140m to 140o): stable `data-tour` anchors, the accessibility baseline for a tour box, and treating tour upkeep as code upkeep (a list of anchors and a test that each exists).

## Project Rules For Using It

1. **Guidance only.** Its licence is AGPL, so no text or code from it is copied into `src/`. The walkthrough is written for this project.
2. **No tour library and no paid tool.** The skill's own check (one user, a codebase we control, stable anchors) points to building it ourselves, and hard rule 5 rules out paid services.
3. **Ignore** analytics, feature flags, segments, A/B tests, MAU pricing and checklist gamification: hard rule 2 (no telemetry) and one user. "Seen" is kept in `walkthrough.json` (spec 140l), not `localStorage`.
4. `ui-context.md`, Impeccable and `react-renderer` outrank it for the look.
5. **Updating:** read any newer commit's changes in full before copying, then record it here.
