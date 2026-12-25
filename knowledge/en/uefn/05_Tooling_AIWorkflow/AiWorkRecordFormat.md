# Standard AI work records (per-request records, pending decisions, self-review, handover Todo)

> Summary: the format of the work record file kept per AI request, how to manage states and numbers, self-review and handover Todos. It keeps states straight across AI sessions.
> Applies to: UEFN v43.00

## Problem / Background
- AI sessions do not keep memory. Without a record of what changed, what is unverified and what to ask, the next session overwrites by guessing.
- A per-document `status: unverified` alone mixes approved, rejected, deleted and replaced, and drifts from reality.
- Parallel sessions collide on sequence numbers.

## Solution

### 1. One request = one record file
- Name it `{3-digit number}_{content}.md`. On a collision, shift only your own record back. Detect duplicates with a check script.
```markdown
---
name: 042_ShopCloseButton
description: Add a close button to the shop
date: YYYY-MM-DD
author: AI
status: unverified
ids: [SHOP-CLOSE-BUTTON-v1]
---
## Request
## Feature IDs (ID / purpose / target / what to verify)
## Changes and intent
## Expected wiring (Verse field / target / intent / how settled)
## Verification (build / placement / live session, separately)
## Editor work (for a person)
## Pending decisions
```
- For MCP changes state "unsaved / saved / read back", and list a remaining level save as human work.

### 2. What must go into "pending decisions"
- Why it differs from the request, side effects, unverified points, things done with unclear policy, remaining editor work, unsaved state.
- If it works but may not fit policy, also add a summary to the instruction document's pending section ([Structuring project documents for AI](AiKnowledgeDocsStructure.md)).

### 3. Track state per feature ID
- Each ID is unverified / approved / rejected / deleted / replaced (with the successor ID).
- Mark non-Verse changes (level or assets only) as "outside code markers".
- Completion condition: the unverified list matches between code search (markers) and record search.

### 4. Never delete past records
- When you revert an attempt, keep the record and add a "reverted" one.
- Mark records of withdrawn designs "do not use as a basis".
- Append the user's corrections (mix-ups, assumptions) and note the restored values.
- For retraction requests, record how far you interpreted it, and ask if the scope is vague.

### 5. Self-review
- Periodically compare records and marked code against conventions and policies, and record them as "matches / mismatch (fixed) / concerning but unchanged (pending)".
- Do not make fixes spanning verified code or other unverified IDs on your own.
- Keep user decisions in a dated table, including the outcome when you offered several options.

### 6. Handover Todo
- Keep the result of comparing the spec with current code and level as a Todo, stating "this file only lists items; nothing is implemented".
- Give each item a feature ID (reused as the AI marker ID), current state, need and acceptance criteria.
- Sections: "check before implementing (do not fix by guessing)", "recommended order", "caveats about old records", "notes for the implementer (do not restore deleted mechanisms automatically, etc.)".

### 7. Design log (changelog)
- Add `## number. title (date, state)` per change. Separate states such as "implemented, build errors 0, placed / not placed / not playtested".
- Content: what was wanted, the policy (when decided), what was added, how to place it, impact on other projects, dependency direction, causes of bugs and fixes.

## Anti-patterns
- Judging "nothing unverified remains" from record `status` alone.
- Deleting record files on revert.
- Ending with "implemented" without pending decisions.

## Related
- [Operating "unverified" markers for AI-generated code](AiCodeUnverifiedMarkers.md), [Structuring project documents for AI](AiKnowledgeDocsStructure.md), [Health audit of an AI-assisted project](AiProjectHealthAudit.md)
