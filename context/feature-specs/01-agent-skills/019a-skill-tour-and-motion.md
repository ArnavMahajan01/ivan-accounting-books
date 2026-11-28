# 019a: Skill: Product Tour And Motion Design

The author asked on 2026-11-29 for outside skills to help build the walkthrough (specs 140m to 140n) and make the app look better. Two are added, after being read in full: one on in-app tours, one on UI motion.

**Client sees:** nothing. Internal.

## Depends On

- 015, `decisions/ui-and-wireframe-skills.md` (how outside skills are checked)

## Implementation

1. **Product tour:** `product-tour-onboarding-ui-stinger` from `github.com/legioncodeinc/vibe-coding-tools` (`plugins/web-development-tools/skills/product-tour-onboarding-ui-stinger`, 20 Markdown and JSON files, no scripts, read via its listing on 2026-11-29). Download into a new empty folder outside the project, read every file, then copy into `.claude/skills/product-tour-onboarding-ui/`. Its licence is AGPL-3.0-or-later: it is used as guidance only, and no text or code from it is copied into `src/`.
2. **Motion:** `motion-design` from `github.com/LottieFiles/motion-design-skill` (MIT, `SKILL.md` plus 16 reference files, no scripts). The same: read in full, then copy into `.claude/skills/motion-design/`. Its optional Creator MCP server is not installed (it is a network service).
3. Record the commit, date, licence and files read in each skill's `SOURCE.md` (the convention in `.claude/skills/README.md`; corrected 2026-11-29 from a separate decision note), and the order of authority: the author, then `ui-context.md`, then Impeccable, then these two, then UI UX Pro Max.
4. Add both to the skills list in `context/feature-specs/README.md` and the `react-renderer` skill's "where the look comes from".

## Rules And Edge Cases

- Not added: GSAP skills (they lead to adding the GSAP library to the app, and the app's motion is short CSS); iart-ai motion skills (mostly video output, with a paid optional server); the other video skills in the UX Planet article (they make MP4 videos, not app screens).
- If a file runs a script, calls the network or asks for a hook, stop and ask the author.

## Check When Done

- Both skills are in `.claude/skills/` and appear in the skills list of a new Claude Code session.
- Each `SOURCE.md` names its commit and every file kept.
- The checks in `README.md` ("Every Spec") pass.
