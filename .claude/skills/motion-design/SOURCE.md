# Source: motion-design

- **Repository:** https://github.com/LottieFiles/motion-design-skill, folder `skills/motion-design/`
- **Commit:** `d77a9fc` (2026-11-19)
- **Copied:** 2026-11-29, for spec 019a, at the author's request
- **Licence:** MIT (the repository's `LICENSE`, copied unchanged beside it)
- **Files kept:** every file in that folder (`SKILL.md`, `director/` 8, `patterns/` 4, `reference/` 5), plus `LICENSE`.
- **Changes:** none. `diff -r` against the commit matched, apart from `LICENSE` and this file (2026-11-29).
- **Checked:** Markdown only. No scripts, hooks or network calls. Every file was read in full on 2026-11-29. `reference/export-and-render.md` suggests adding LottieFiles' hosted Creator MCP server.

## Role In This Project

Timing, easing and choreography for the app's small motions: the walkthrough box, sheets opening, a row posted (specs 140m and 140p).

## Project Rules For Using It

1. **Never** add the Creator MCP server or any other service it suggests (hard rule 2 and 5). Ignore `reference/export-and-render.md`.
2. Personality: **Corporate** (its "Financial" and "Dashboard" rows). Durations come from the app's motion tokens in `src/renderer/styles/tokens.css`, never raw values in components.
3. `ui-context.md` and `CLAUDE.md` section 7 outrank it: motion is short and responds to an action. **Ignore** its "always three motion layers", ambient loops, particles, confetti and parallax: nothing in this app moves by itself.
4. Reduced motion: no movement at all (`CLAUDE.md` section 7), stricter than the skill's "keep opacity".
5. No animation library. CSS transitions and keyframes only.
6. **Updating:** read any newer commit's changes in full before copying, then record it here.
