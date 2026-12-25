# Turning markers and pending decisions into a review UI with a VS Code extension (design)

> Summary: a design for listing, diffing and approving or rejecting AI "unverified" markers and pending decisions in a VS Code extension, with human changes in the same review queue. State lives in the code so the process works without the extension.
> Applies to: UEFN v43.00

## Problem / Background
- As markers grow, grep alone makes tracking open IDs and reviewing per-block diffs tedious.
- Human changes go unreviewed while only AI code is reviewed.
- Pending decisions get buried in documents and stay unanswered.

## Solution

### 1. Make the extension optional and keep state in code
- All state is in source markers ([Operating "unverified" markers for AI-generated code](AiCodeUnverifiedMarkers.md)). Without the extension, deleting two lines equals approval. Do not make the extension mandatory.

### 2. Marker review screen
- Show open IDs as a tree.
- Clicking a block shows a diff against "a version with that block blanked out (keeping line count so line numbers match)".
- From a right-click "evaluate": approve (delete the two marker lines), reject (write the reason into the marker, normalizing newlines and `===`), or approve after manual fix.
- Clicking alone changes nothing; changes go only through explicit menu items.
- The parser tolerates variations in full-width / half-width parentheses and spaces, and handles nesting with a per-ID stack.

### 3. Human changes in the same queue with "owner review" markers
```
# ===Owner Begin (unreviewed: OWNER-<REV> | history: <SRC>..<TGT>)===
```
- Use the revision control (Lore) `lore file history` and `lore diff --source --target -U 0` to get runs of added lines, and insert markers **only when they match uniquely** in the current file. Otherwise write nothing and ask.
- Make the helper script dry-run by default, writing with `--apply`. Mark diffs against the working tree as `WORKTREE`.
- Do not delete or replace existing AI markers.

### 4. Screen for answering pending decisions
- List each item of the "pending decisions" section of the AI instruction document.
- Require the user's answer, append "status: confirmed" and "user answer: …" under the item, and remove it from the list.
- Operate it together with the AI-side rule "return ambiguities to the user".

## Anti-patterns
- Keeping review state only in the extension's database or settings (lost without the extension).
- Inserting markers mechanically from history and writing where the match is ambiguous.

## Related
- [Operating "unverified" markers for AI-generated code](AiCodeUnverifiedMarkers.md), [Structuring project documents for AI](AiKnowledgeDocsStructure.md), [Revision control (Lore) and cautions for AI work](RevisionControlLoreNotes.md)
