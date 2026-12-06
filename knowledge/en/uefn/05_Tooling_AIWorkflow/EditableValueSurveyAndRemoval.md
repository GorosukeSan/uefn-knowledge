# Survey the real values of `@editable` fields placed in the level and remove unused settings and features

> Summary: "Off everywhere" or "safe to delete" can be claimed only when three directions agree: the real values in the level (MCP), the saved files (`.uasset` scan), and the routes that write values from outside (CSV / Python). Comparing placed values with the code defaults also finds leftover test values. When removing, first detach the component from the level, save, and only then delete the class.
> Applies to: UEFN v43.12 | Confidence: Partially verified

## Problem / Background
- Feature toggles (`logic`) and setting values in `@editable` fields keep growing without anyone knowing whether they are used or whether the placed value differs from the default.
- The `__verse_0x<hash>_<name>` that appears in a `.uasset` is **only the fields changed from their default value**. An `@editable` with no override is not lost even if you delete it or rename it.
- A placed value may be checked in as a hand-entered test value (a count field went 20 → 300 → 2 and was checked in as 2).

## Solution

### 1. Confirm from three directions (one alone is not enough)
1. **Read the current values in the level through MCP**: `FindEntities` (recursive) → `GetComponents` → `GetComponentProperty`. List every entity that has a component with the target field.
2. **Scan `.uasset` / `.umap`**: fields equal to their default are not saved, so the saved fields are the "changes from the default". An MCP scan misses Verse instances placed nested inside an `@editable` (such as array elements of input keys). Switch to scanning every object with editor Python (item 5 of [AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md)).
3. **Check the routes that write values from outside**: fields written by CSV / JSON / Python may not appear in the `.uasset` for a while, or may appear only in the CSV / JSON. Also confirm they are not switched on there ([CsvToLevelDataPipeline](CsvToLevelDataPipeline.md)).
- Placed Verse classes can be listed by grepping `.uasset` / `.umap` for the string `VerseCode-<Module>-<class>` (useful for finding classes that are not placed; the count changes if you widen the target to all classes).
- Also check whether the same component is attached to prefabs spawned at runtime (prefabs outside the level).
- Classify the results as A (whole component is off), B (part of the feature is off), B' (switching between approaches), C (for debugging).

### 2. Compare placed values with the code defaults
- Comparing the numeric fields of every placed Verse part with the code defaults produced many differences. Once classified, leftover test values were a small minority, and the count field was returned to its original value.
- Likewise, list every empty reference field. Only a few were forgotten settings; the rest were optional settings where empty = default behavior.
- Among empty-reference `option` fields, change the type only for those where "unset = self / default". Use "an option is used only when unset = off, and unset is reported with `Print`" (from v43.00, references of concrete option types can also be written through MCP. Keep device references non-option. [McpEditableTypeMatrix](McpEditableTypeMatrix.md)).

### 3. Order of removal: level → save → class
- Deleting only the class of a component that is attached to an entity with `Enabled = false` breaks the placement. First remove the component from the level's entity through MCP, save, and then delete the class.
- Before removing, make a table of (a) the paths of the entities it is attached to, (b) disable flags in code, (c) references from other Verse, (d) whether removal would cause trouble, (e) how to remove it (whole entity / only the component / whether to keep child devices). Remove in the order "ones with 0 Verse references → ones with some references".
- For leftovers of an old design where opinions are split, do not delete them; ask the user. For assets to delete, check referrers one by one in the order `mesh → anim → material → texture`, check out → delete, and confirm that nothing deleted remains among the dependencies of the whole project. Keep a backup.
- Do not move assets embedded inside a prefab (such as `Assets_animation_sequence_0`) to another component through MCP, because they may be lost.
- **When a past decision and the current instruction disagree**, prefer the new instruction and narrow the scope of the old rule when writing it down ("keep unused" → "keep only features that are on but not used"). Make the disagreement explicit to the user.

### 4. When a value has two places, first check which one is used
- The same definition exists in two systems (an array of Verse classes and a component on a child entity), and the reader uses only one of them. Fixing the first changed nothing on screen, and work that later rewrote only the second turned out to be on the unused side. In a design that keeps both, write "which side takes priority" in code comments and the README, and make confirmation in the level (reading through MCP) part of the procedure.
- There is an example where a value like size silently moved from an asset (the Scale of an NPC definition) to a Verse multiplier. Cross-check from four directions: code, CSV, assets and prefabs, plus past work records. The history of the change is often missing from the records.
- In a change that removes a settings column, add to the conversion script a compatibility guard that stops with an error telling you to "remove the column" when it reads the old format. Confirm with grep that no leftovers remain in explanation rows, samples, the README and the index.

### 5. Do not pile settings onto the consumer; split them into another component
- Do not pile the settings of a feature onto the component that uses them. Split them into a separate component (like a component that holds only movement settings), and use defaults / feature off when it is not attached. You can choose the feature by attaching or not attaching it.
- There is also a case where the base class was dropped in favor of one class + an `enum` (state).

## Anti-patterns
- Judging "off everywhere" from MCP current values alone (without looking at saved values in `.uasset` or CSV / Python).
- Deleting only the class while the component is still attached.
- Trusting setting values written in past records (there are cases where the actual level differed).

## Related
- [McpFriendlyEditableDesign](McpFriendlyEditableDesign.md)
- [AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md)
- [ExperimentalApiRemovalProcedure](ExperimentalApiRemovalProcedure.md)
