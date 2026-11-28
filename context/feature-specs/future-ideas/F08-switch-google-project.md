# F08: Switching Google Project Keeps The Sheets Up To Date

> Status: future idea, not scheduled. Do not implement until moved into a numbered phase.

The author may one day ship the app with his own Google client id built in (spec 140j). A client who made his own project and then switches would find that his earlier workbooks can no longer be updated, because `drive.file` access belongs to the project that made each file. This idea makes that switch plain and easy.

## What It Would Add

- After a switch: "3 sheets were made with your previous Google project. Publish them again to keep them up to date." with **Publish again as new** for each, and the old workbook left in his Drive, still his.
- The accountant's share copied to the new workbook, after **Check before sharing** (spec 114).

## Rough Shape

1. Compare each link's `project` (spec 140q) with the project in use.
2. Offer to publish each as new, then share it with the same people at the same role.
3. Mark the old link as replaced, so the read-back stops checking it.

## What It Touches

- Publishing, sharing and the read-back services; the Shared sheets page. No ledger change.

## Decide Before Scheduling

- Whether the author ships his own id at all (`decisions/google-project-owner.md`).
- Whether Google's file picker could give the new project access to the old workbooks instead of republishing. Not checked.
- What happens to accountant edits still waiting on an old workbook.
