# Operating "unverified" markers for AI-generated code (feature IDs, versions, rejection, approval)

> Summary: keep AI-written or AI-changed code apart with block-level "unverified" markers and feature IDs, then have a person review and approve or reject it. If the approval path does not run, unverified blocks pile up, so this also covers how to recover or drop the scheme.
> Applies to: UEFN v43.00

## Problem / Background
- When AI code mixes with human code, you cannot tell what is unreviewed.
- Wrapping a whole file in one pair makes review too coarse to approve.
- Tracking state only in documents drifts from the code (approved, replaced).
- If the path for people to approve or reject does not run, unverified blocks remain in most files after a short while (zero rejections), and the marker means "AI touched this" instead of "unverified". The format (matching Begin / End) holds while the purpose is not met ([Health audit of an AI-assisted project](AiProjectHealthAudit.md)).

## Solution

### 1. Marker format
```verse
# ===AI Begin (unverified: SHOP-GRANT-ITEM-v1)===
GrantItem(Agent:agent):void =
    ...
# ===AI End (unverified: SHOP-GRANT-ITEM-v1)===
```
- Wrap only the blocks the AI wrote or changed, never a whole file. Use declaration or function units, do not cross functions, and put Begin / End at the same indentation.
- Feature IDs are upper kebab case, per feature. Share the ID across files. New ones are `-v1`, +1 per revision.
- Nesting is allowed (approving the outer one leaves the inner one).

### 2. The markers in code are the source of truth
| State | Representation |
|---|---|
| Unverified | `(unverified: ID-vN)` |
| Rejected | rewrite Begin to `(rejected: ID-vN \| reason: one line)` |
| Approved | a person deletes the Begin and End lines (no marker = approved) |

- **The AI never removes markers or marks anything approved.**
- Searching for `unverified:` gives the full unverified set.

### 3. Handling rejections (AI side)
1. At the start of work and when responding to review, find them with `rg -n -C 6 '===AI Begin \(rejected:'`.
2. Treat the reason as the spec and fix only inside that marker.
3. Bump the version and restore `unverified: ID-v2`, leaving `# v1 rejection: <point> addressed. <what changed>` just above the block.
4. Give the same new version to all blocks touched by the fix.
5. Build and confirm zero diagnostics (with MCP, `VerseToolset.BuildAll`) and write a work record.

### 4. Consistency audit
- Mechanically check, next to the build, that Begin and End counts match and nesting is valid.
- Make "the unverified list matches between code search and work record search" a completion condition ([Standard AI work records](AiWorkRecordFormat.md)).
- Treat "replaced" (marker gone because code was replaced) and verbal "approval" as per-ID states in the records.
- Do not delete coarse existing markers before a person has checked them; split them when you modify the feature. Also mark AI-generated files produced by scripts.

### 5. Recovering when the process has stalled
- Approving a large number of blocks one by one is unrealistic. Offer the person three choices.
  - (a) **Bulk approval per System**: after static checks, a person approves Systems that have run in playtests for some time, removing their markers; keep only recent ones. Recommended.
  - (b) Accept "unverified" as the default and switch review to revision-control diffs ([Turning markers and pending decisions into a review UI with a VS Code extension](AiReviewVsCodeExtension.md)).
  - (c) Keep things as they are.
- In every case **only a person removes markers**. The AI stops at producing an approval candidate list (System, block count, static check result, last change date).
- At the same time make the mandatory checks ([Verse coding conventions](../01_VerseLanguage/CodingConventions.md)) a read-only lint, take the first result as baseline, and fail only on increases. Forcing all findings to be fixed means a mass change that breaks placements and review.
- Block-level diffs cannot be read in deeply nested files. Raise the approval unit to file or System, or first split the file within the same folder (class paths do not change, [System / Kit folder and module convention](../02_SceneGraphDesign/SystemKitFolderConvention.md)).

### 6. Dropping markers
- When markers have lost their meaning, delete them all, move feature IDs and verification status (live session or type check) into a per-System changelog, and record commented-out code with reasons in a separate document. Make lint warn on leftovers and stop generator scripts from writing markers.
- Keep a copy of all code first and skip files locked by others. Removing only marker lines in files someone is working on conflicts on the same lines at every sync. Remove them in one go without touching code lines, and agree on the process first.

## Anti-patterns
- Wrapping a whole file in one marker pair.
- The AI removing a marker because it judged the code reviewed.
- Using a rejection reason as a trigger for out-of-scope changes (fixing other unverified IDs or verified code on your own).
- Reading matching Begin / End as "review works". Look at approval and rejection counts.

## Related
- [Standard AI work records](AiWorkRecordFormat.md), [Health audit of an AI-assisted project](AiProjectHealthAudit.md), [Safety principles for migration, deletion and rollback](AiSafeChangeAndDeletion.md)
