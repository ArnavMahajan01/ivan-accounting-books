# 019a: Skill: Product Tour And Motion Design

Spec: [019a](../feature-specs/01-agent-skills/019a-skill-tour-and-motion.md)
Status: Done
Date: 2026-11-29
Branch: feature/11a-walkthrough-and-google-setup

## What was done

- `.claude/skills/product-tour-onboarding-ui/`: legioncodeinc `vibe-coding-tools` commit `d9652ef`, the stinger's 17 files unchanged, plus the plugin's `LICENSE.md` (AGPL-3.0-or-later) and a `SOURCE.md` with the project's rules (guidance only, no tour library, no analytics).
- `.claude/skills/motion-design/`: LottieFiles `motion-design-skill` commit `d77a9fc`, 18 files unchanged, plus `LICENSE` (MIT) and a `SOURCE.md` (Corporate personality, motion tokens only, never the Creator MCP server, nothing moves by itself).
- Rows in `.claude/skills/README.md`; the order of authority in it and in `react-renderer/SKILL.md`.
- Where the spec said a decision note, the records went into each `SOURCE.md`, the convention already in `.claude/skills/README.md`. The spec says so.

## Verified

- Each downloaded into its own empty scratch folder with `git clone --depth 1`, every file read in full, then copied. `diff -r` against the download: only `LICENSE`/`LICENSE.md` and `SOURCE.md` differ.
- No scripts, hooks or network calls in either (file list: Markdown and one JSON template).
- Both appear in this session's skills list after copying (`motion-design`, `product-tour-onboarding-ui`).

## Notes

- Not added, and why, is in the spec: GSAP skills, iart-ai motion skills and the article's video skills.
