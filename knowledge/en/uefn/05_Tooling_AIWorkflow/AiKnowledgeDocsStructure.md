# Structuring project documents for AI (three-layer instructions, priority, level tree, class header comments)

> Summary: how to structure the project documents an AI reads every time (SKILL.md / CLAUDE.md and so on) so tokens are saved and misunderstandings drop. Separate human decisions from AI guesses, document the level tree and dependency direction, and avoid conflicts on shared lists.
> Applies to: UEFN v43.00 | Confidence: Partially verified (experience from one project)

## Problem / Background
- If human decisions and AI guesses share one document, the AI treats its own guesses as rules.
- Making the AI read full analysis reports every time wastes tokens.
- When the level (entity tree) breaks or disappears, nobody knows what was placed how.
- Scene Graph components do not work unless placement, parent/child and required siblings are fixed, and both AI and people get them wrong.

## Solution

### 1. Split the instructions into three layers
| Layer | Writer | Content |
|---|---|---|
| Human summary (authoritative) | People only; the AI does not edit | Highest-priority policies and conventions |
| AI summary (findings) | AI appends | "Found in a record", "policy the user decided", with why and how to apply, traceable to sources |
| AI pending decisions | AI appends, people answer | Unclear policy, remaining editor work, unsaved state |

- Opening rules: "if ambiguous, ask the user first" and "if an error does not resolve, cancel and ask".
- Instead of making it read everything, provide an index table into per-chapter analysis reports.
- **Separate files per layer, and keep the entry file read every time under 500 lines.** Stacking all three in one file grows to thousands of lines in months; splitting cuts what is read each time sharply. When moving human rules and pending items, diff to confirm nothing changed.
- **Do not copy general UEFN / Verse knowledge into project documents.** It gets maintained twice and only one side is updated. Put a one-line pointer to the knowledge base (skill) and keep only "this project's decisions". Refer to it by skill name, not absolute path (so it does not break on others' machines).
- **Operate pending decisions together with a way to answer.** Only piling them up gets no answers. (a) Needs a human decision → a decision sheet, one question per line with an answer field. (b) Time-limited handovers (settings temporarily disabled for testing, for example) → a separate table with how and when to restore. (c) Explanations of changes → they are in the work records, not in pending decisions.

### 2. Frontmatter and priority
- Give each md `name` / `description` / `generated` / `generated_by` / `source_of_truth` / `status`.
- State that "the human summary always wins; reports are measured facts, not rules".
- Snapshot analysis reports into dated folders. Distinguish conventions derived from frequency ("de facto norm") from observations ("do not mistake for spec; check before touching").

### 3. Document the level tree
- Write entity names, components and main values as an indented tree, and update it on change. If lost it can be rebuilt with MCP.
- Include MCP information: the entity class path (`/EntityFramework/_Verse/VNI/Entity.entity`), Verse component class paths (`/<module ID>/_Verse.<class name with path segments>`), and the suffix UEFN appends to names.
- Mark outdated values as such.

### 4. A list of dependency directions
- List dependencies per system, such as `<spawning> -> <activation>, <grid>, <player>`, and extend it on every addition. Stack one way from foundation to higher features to prevent cycles.

### 5. A standard comment above each class
```verse
# fragment
# Role: when the condition is met, advance to the Target node (end the flow if Target is empty)
# Placement: attach to an entity in the editor
# Parent: directly under the node_component entity
# Children: one entity with a condition directly below (advance immediately if none)
# Same entity: none
# Requires: one player_manager_component in the world
# Notifies: SendUp node_finished_event to the parent on completion
node_transition_component<public> := class<final_super>(component):
```
- This reduces placement mistakes both when the AI builds the level tree and when people place by hand.

### 6. README template per system
Highlights / component list (component, role, where to attach, main `@editable` fields) / event flow (pseudocode) / location in the level / things to try. It serves as the spec when the AI writes and reviews code.

### 7. An index to find existing implementations cheaply
- So you can check "does this already exist" before building, auto-generate an index per System listing components, events, public functions, entry points, constants and one-line descriptions (handwritten synonym columns survive regeneration), and search only the index with one command.
- Put a table in the README saying which component to add logic to. Descriptions come from code comments, so rebuild the index after fixing comments.

### 8. Separate document locations and comment roles
- Keep only the README directly under a System; put changelogs, unconfirmed lists and indexes in a documentation subfolder. When moving, fix references (script outputs, rule documents, AI instructions) at the same time.
- Use code comments to describe functions, classes and arguments. Move dates, record numbers and "it used to be" to the changelog and keep only the rephrased "why". If numbers in the kept comment and the moved history disagree, ask a person instead of guessing.

### 9. Split documents into rules / notes / generated
If **everyone appends to shared lists** of pending decisions, handovers and lock waits on every request, revision-control conflicts roll changes back. One record file per request rarely conflicts, so write into records.

| Kind | Content | Editing existing files |
|---|---|---|
| Rules | Conventions, decisions, procedures (entry SKILL.md, rule docs, README, policy docs) | Only when the user says so. Check locks and unchecked-in changes first ([RevisionControlLoreNotes](RevisionControlLoreNotes.md)) |
| Notes | Records, pending decisions, handovers, requests, inspection memos | **Only files created in this session.** Do not rewrite past records or shared lists; write in a section of your own record. Move into shared lists during periodic cleanup |
| Generated | Indexes, lint results, dependency lists, toolset schemas | Never edit by hand; regenerate with scripts |

- If you cannot tell whether you created it this session (summarized conversation, continuation on another day), treat it as a past file.
- Overwriting generated files per session is itself a conflict source, so output outside the project by default and write into the project only when asked.

### 10. Where to put requests to the person in charge
- Work the AI could only partly do, that a person does faster, that needs a person's OK, or needs a lock held by someone else goes into a file separate from pending decisions, one item at a time. Readers are often not engineers, so write "what / why / what you need to do" in one or two lines each.
- Three kinds: **automatic** (the AI starts it at the next session once conditions are met; people only write when they want to stop it), **approval** (the AI does not touch it until a person writes OK or reject), and **request** (actions only a person can take: deleting in the editor, releasing locks, live checks).
- Fix in the skill's must-do list when the AI reads it (start of work, before check-in, before launching a session). Move finished items to "done" instead of deleting them.

## Anti-patterns
- The AI rewriting the human section.
- Treating guesses or measured reports as rules.
- Not documenting the level tree and rebuilding from memory when it breaks.
- Mixing change explanations or temporarily disabled settings into pending decisions so real questions get buried.

## Related
- [AiWorkRecordFormat](AiWorkRecordFormat.md), [AiCodeUnverifiedMarkers](AiCodeUnverifiedMarkers.md), [AiProjectHealthAudit](AiProjectHealthAudit.md)
