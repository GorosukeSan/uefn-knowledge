# Health audit of an AI-assisted project (metrics, how to count, how to read)

> Summary: metrics to measure with just grep and wc whether a project where AI writes code is actually working, how to read the values and what to do for each. Run this first when asked to refactor or take stock. Make lint fail only on increases over a baseline.
> Applies to: UEFN v43.00

## Problem / Background
- Marker, work-record and pending-decision conventions assume people run them; without metrics, problems only surface months later as "many small bugs".
- The formats can be correct (zero Begin / End mismatches) while the review path has never run (zero approvals and rejections).

## Solution

### 1. Metrics (all from grep / wc / `using` aggregation)
| Area | Metric | How to count | Healthy | What worsening shows |
|---|---|---|---|---|
| Review | Unverified marker blocks, share of files containing them | `grep -rho "===AI Begin (unverified" --include=*.verse \| wc -l`, `grep -rl` | share falls over time | approval does not run |
| Review | Rejected markers | `grep -rho "===AI Begin (rejected"` | not 0 | nobody is looking |
| Review | `status` distribution of work records | `grep -h "^status:" <records>/*.md \| sort \| uniq -c` | "verified" grows | records written and forgotten |
| Pending | Item count and answered count | count item headings and answered items | unanswered does not keep growing | no way to answer |
| Records | Duplicate sequence numbers | `ls \| sed 's/_.*//' \| sort \| uniq -d` | 0 | parallel numbering collisions |
| Records | Feature IDs in code vs IDs in records | `grep -rhoE "unverified: [A-Z0-9-]+" \| sort -u \| wc -l` and record totals | match | gaps from replacement or verbal approval |
| Docs | Instruction doc line count and share per layer | heading line numbers | entry file under 500 lines | general knowledge, history and pending items leaking in |
| Structure | Cycles between Systems, bidirectional dependency pairs | build System edges from `grep -rh "^using {" --include=*.verse` | foundation does not depend upward | UI in Managers, notification events in the wrong place |
| Structure | Files over 500 lines and their marker blocks | `wc -l`, Begin count per file | a few dozen at most | several responsibilities in one file; block review impossible |
| Structure | Adoption vs bypass of shared entry points | grep the shared function name and the raw API it replaces | bypasses do not grow | convention not documented, or without a reason |
| Bugs | Count per mandatory-check type | turn [Verse coding conventions](../01_VerseLanguage/CodingConventions.md) items into grep (discarded `Subscribe` results, side effects inside `if(not ...[])`, `Sleep` without a generation check, `[player]` maps and leave handling, option `@editable`) | no increase from baseline | the AI is drifting toward generic Verse style |

### 2. How to read
- **Look at ratios and trends.** Absolute numbers depend on size. If the share of files with markers or the growth of unanswered items does not fall, the process is not running.
- **Following the format and achieving the purpose are different things.**
- **Identify the human-written foundation first.** Files without markers are the reliable footing for later refactoring.
- **Write conventions down together with the reason.** For heavily bypassed conventions, first add the reason to the documents.
- **"Write the rule and it will be followed" does not hold.** When many people write code and verification cannot keep up, either (a) make it a mechanical gate before check-in (lint increase 0, build 0, reverse dependencies 0 in one script; no check-in otherwise), or (b) limit who writes Verse. Adding reasons only works when bypasses are few.
- **Use ratios per period.** If "marker increase over N days ÷ approvals in the same period" stays at approval 0, unverified code will not shrink however you tidy rules. Re-measure with the same commands in the same table.

### 3. Remedies
| Worsening metric | First step |
|---|---|
| Zero approvals and rejections | Draw a baseline, propose per-System bulk approval, then review only increments ([Operating "unverified" markers for AI-generated code](AiCodeUnverifiedMarkers.md)) |
| Unanswered items grow | Sort into "needs a decision / time-limited handover / change explanation" and add answer fields to a decision sheet |
| Instruction docs bloat | Split files per layer and replace general knowledge with pointers ([Structuring project documents for AI](AiKnowledgeDocsStructure.md)) |
| Cyclic dependencies | Move global notification events to a shared layer, pull UI out of Managers. Proceed in an order that does not break placement: split within a folder → rewire dependencies without changing classes or folders → change placements ([System / Kit folder and module convention](../02_SceneGraphDesign/SystemKitFolderConvention.md), [Safety principles for migration, deletion and rollback](AiSafeChangeAndDeletion.md)) |
| Mandatory checks grow | Make them a read-only lint that fails only on increases ([Safety rules for building automation tools and GUIs](AutomationToolSecurity.md), [A pattern for Python scripts that change a level](PythonEditScriptPattern.md)) |

### 4. Running the audit
- Read only; do not change code. Split results into "problems (with measurements)", "proposals (with impact)" and "where to resume", stored outside the project.
- Structural aggregation and bug-pattern scanning are independent and can run in parallel. Open the actual lines before writing important findings.
- Rate impact on three axes: level placement (class paths), effect on others (locks) and how to revert. Order: documents only → code within a folder → placement changes.

### 5. Lint that fails only on increases
- Side effects in failure contexts, missing generation checks after `Sleep`, discarded `Subscribe` results and lowercase locals can be found by grep. Take the first result as baseline and exit 1 only on increases, so existing findings need not all be fixed at once. Label low-precision items "candidates". Only a person approves baseline updates.
- When lint rules lag behind convention changes, judge only the increase from the current change and report instead of fixing to match.
- Regenerating indexes or other generated files can rewrite many files. When others are editing in parallel, revert diffs outside your area or report them.
- Causes of "all Verse stops" can be swept mechanically: (1) `loop` without `Sleep` / `Await` or `break` / `return`, (2) `loop` that only spins through early exits, (3) `loop` whose suspending call is in only one `if` branch, (4) function self-recursion, (5) cycles of receiving and resending `scene_event`, (6) immediate calls from `Subscribe`. Record unbounded loops as future risks.

## Anti-patterns
- Reading matching marker Begin / End as "review works".
- Fixing symptoms without measuring.
- Starting to change code in the middle of an audit.

## Related
- [Operating "unverified" markers for AI-generated code](AiCodeUnverifiedMarkers.md), [Structuring project documents for AI](AiKnowledgeDocsStructure.md), [Standard AI work records](AiWorkRecordFormat.md)
