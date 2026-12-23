# Why a check-in stops (someone else's checkout, World Partition validation, unregistered files)

> Summary: A stopped check-in (submit) is not always a "validation failure". Separate in order: another user's checkout, World Partition validation of the level (umap), and new files not registered in Lore. The trap is that the level enters the changelist by chain from a changed entity.
> Applies to: UEFN v43.12 | Confidence: Partially verified (section 6 is from the official documentation only)

## Problem / Background
- The red banner "Other users' checkouts must be cleared" prevents check-in.
- The same check-in shows World Partition data validation failures (sometimes many). Other failures that had been showing for a long time were not blocking the submit (what blocked it was the red banner).
- Saving newly created textures, external actors or Outliner folders gives "cannot check out".

## Solution

### 1. The red banner has two causes (Partially verified (v43.12))
1. Files AI rewrote **without checking them out** (documents, Verse, scripts). md and py files are also subject to Lore locks yet can be written locally.
2. An entity package checked out by another user was also changed on our side (saved while it said "cannot check out").
- When AI writes a file directly, check it out first. Or confirm CLEAN with the equivalent of `lore_check` (item 10 of [RevisionControlLoreNotes](RevisionControlLoreNotes.md)) before writing.
- A lock in your own name (`LOCKED by <you>`) is the normal state right after editing and saving through MCP. Read it separately from other people's locks.

### 2. World Partition validation (`WorldPartitionChangelistValidator`) validates the whole level
- Changing one entity puts **the level (umap) into the changelist**, and the whole level is validated. Existing problems unrelated to your change also appear.
- Three types seen in a real check-in (Partially verified (v43.12)):
  | Type | Cause | Fix |
  |---|---|---|
  | The level references something inside a data layer | The level references an actor (such as a Prop Manipulator) that was put into a data layer | Rework how the referencing side is placed. It appears when the level references an actor that was put into a data layer |
  | Verse references something with spatial loading ON | The target has `Is Spatially Loaded` | Turn `Is Spatially Loaded` off for things Verse references |
  | A quality-switching mechanism and the lights it references are in different data layers | The data layers of the mechanism and the lights differ | Align them to the same data layer |
- The umap cannot be included while someone else has it checked out. Removing the umap from the check-in list makes the remaining validation disappear (Unverified (v43.12): whether it really passes).
- How to treat actors with spatial loading ON also matters for things that sequences show and hide.

### 3. New external actors and folders are not registered in Lore
- New textures, external actors and Outliner folders are not registered in Lore, and saving shows "cannot check out". You need to "add" them after saving. Include them in the check-in and hand it over to a human.
- Before working, check CLEAN with `lore lock query -P` and a check for uncommitted changes. Do not touch things other people have locked.

### 4. What not to mix into a check-in, and what to include together
- Do not mix in: values changed for testing, entities made for checking, a `.uasset` that was resaved only because a Verse field was added, packages locked by others that were auto-saved by a `StartSession` launched for checking.
- Include together: settings that break unless paired with the Verse fix (such as the default state of a data layer), and localization translation data (PO) goes into the same check-in as the assets (if only one side goes in, it is not used).
- When there are parallel sessions, before building confirm that "the only `.verse` files that changed since your previous build are your own" (errors from other people's half-finished edits get mixed in).

### 5. If a level is rewritten by a bridge script while connected to Lore, Lore checks it out and saves automatically
- Disconnect Lore before running a script that rewrites things. What is saved while disconnected does not appear in `lore status`, so confirm with the change record or `lore status --scan`.
- `lore reset --dry-run` **actually writes files back** even in dry-run (Partially verified (operation record on v43.00). Unverified on other versions). Do not use it for checking.
- `StartSession` auto-saves every dirty package. Before launching, check `lore status` and the list of unsaved packages (end of [McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)).
- While the build does not pass, do not save levels, entities or prefabs. After saving, check whether the component class names remain inside the `.uasset` ([VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)).

### 6. UEFN validation and Fix-Up (Official docs)
- Validation runs twice: before upload and on Epic's servers. If it fails you can neither start a session nor publish, and what it checks changes between versions. It looks at: target platforms (mobile has less memory than consoles), allowed types and assets, total texture size and usage, properties (changing properties that UEFN cannot edit is not allowed), references (Fortnite content only through public stable APIs), compatibility with Fortnite's implementation (for example, lighting is dynamic so baking is not allowed), cooking and memory.
- Changes to non-editable properties come in from old Epic objects and from objects copied and pasted from UE. Referencing a static mesh directly, for example, can also create a disallowed reference.
- Fix-Up repairs two kinds of problem: invalid property overrides and invalid property values (references). It resets the invalid items to default and reports what, why and the previous value. The change can be undone and stays in memory until you save.
- Entry points: project Fix-Up (offered when validation errors are found before upload), an asset (Content Browser > Asset Actions > Fix Validation Issues), an actor (Outliner right-click > Fix Validation Issues), a single property (Reset Property to Default under the warning; manual).
- Some validation errors remain after Fix-Up. Static mesh and texture validation need other steps (mesh simplification, texture resizing).
- Textures with MipGenSettings set to No Mipmaps used to slip through publishing validation but now fail it. Streaming enabled and mip generation are required.
- Sources: https://dev.epicgames.com/documentation/fortnite/validation-and-fixup-tool-in-unreal-editor-for-fortnite / https://dev.epicgames.com/documentation/fortnite/memory-management-in-unreal-editor-for-fortnite

## Anti-patterns
- Reading the red banner as "validation failure" and trying to reduce the validation count (the cause is different).
- Continuing to save a package someone else has locked while it cannot be checked out.
- Creating an entity only for checking (creating it dirties the umap through auto-save; deleting it changes the level).

## Related
- [RevisionControlLoreNotes](RevisionControlLoreNotes.md) (lock check 10, concentration into external files 15, conflicts 16)
- [StrippedVerseComponentsAfterMerge](StrippedVerseComponentsAfterMerge.md)
