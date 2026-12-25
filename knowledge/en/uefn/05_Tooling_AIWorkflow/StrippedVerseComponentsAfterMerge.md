# Detecting and recovering from entities that arrive with all Verse components gone after sync or merge

> Summary: Not only saving during a failed build: right after another member's check-in or a sync, a version of an entity package can arrive with only the Verse components removed entirely. Detect it by file byte size and the number of `VerseCode-` occurrences, close UEFN, and restore from the previous revision. The symptom is "it works in the editor but only the private version does not work".
> Applies to: UEFN v43.12

## Problem / Background
- After another member's check-in or a sync, a version can arrive in which entity packages nobody changed directly have lost all their Verse components. Child entities remain; only components and references vanish. It was not an intended change.
- Symptoms: "many components report \"not found\" at startup", "a feature does not work because the component it refers to is missing".
- **The editor keeps running with the old version in memory**, so it works normally in an editor session. Uploading, on the other hand, uses the on-disk version (an upload temp folder), so only the private version does not work. Put it among the candidate causes for "works locally but only the published version does not".
- Saving an entity while the Verse classes cannot be read strips its components: right after a compile failure, or right after fetching a revision containing Verse with UEFN open (1 and 6 of [Safe procedures for Verse build, save and sync](VerseBuildAndSaveSafety.md)). After clicking "continue" in the Verse validation warning dialog, the entities named in the warning can also be saved by auto-backup and lose their components.

## Solution

### 1. Detection: compare byte size and the `VerseCode-` count across revisions
- Extract each revision's `.uasset` (section 14 of [Revision control (Lore) and cautions for AI work](RevisionControlLoreNotes.md)) and compare (a) byte size, (b) the number of occurrences of the string `VerseCode-`, (c) the difference in printable strings.
  - In a broken version, the byte size shrinks greatly and the number of `VerseCode-` occurrences goes to 0.
  - If the difference is "only strings that disappeared, with no strings added", it is not a version whose contents were changed on purpose.
- Other entities in the same check-in are often fine. Only the packages that were "saved" are broken.
- It happens right after a change that looks unrelated in the history (just a synced code fix). Right after a sync in which code changed, count the components per top-level entity through MCP (`FindEntities` -> `GetComponents`).

### 2. Recovery: close UEFN and extract from the revision before it broke
1. Close UEFN **without saving**. If left open, `lore` sync gives `Failed to sync file` and the editor's in-memory version overwrites it.
2. Extract the `.uasset` of the revision before it broke with `lore file write --revision <branch>@<number> --output <path>` and swap it in. **Passing a path inside the working folder to `--output` is rejected as an invalid path**, so write outside the folder first and then copy.
3. Open UEFN, count components through MCP and confirm they are back (back to the same count as before the breakage). Confirm by diff that other levels have no missing components.
- Keep the broken version as a copy (to investigate the cause and to avoid picking up the same version again).
- If the auto-backup (Autosaves) version is fine, you can also quit UEFN and swap it in. Do not touch assets made by others; swap them to the version before they broke and note it in the record (including how to restore).

### 3. Prevention
- Do not save while compile errors are showing during Verse fixes. Also do not save right after fetching a revision containing Verse with UEFN open, until the build passes.
- Before check-in, run a check that reads component counts of the main entities (`FindEntities` / `GetComponents`). For countable entities, write the expected count in the record.
- Make it a habit to count `VerseCode-` per package right after importing (after sync) (grep is enough).
- **A different route to breakage**: a corrupted asset can cause session start (cook) to fail. A broken mesh or an imported material failing validation gives "cannot play". Do not fix other people's assets; swap them to the version before they broke.

## Anti-patterns
- Calling it "normal" because it works in your local editor (the editor's memory holds the old version).
- Restoring with `lore` sync or reset while UEFN is open.
- Overwriting the broken version as is and "re-attaching" (the reference setting values are lost).
- Saving the level right after sync and before building.

## Related
- [Safe procedures for Verse build, save and sync](VerseBuildAndSaveSafety.md) (components dropping off when saving during a failed build; the primary page)
- [Revision control (Lore) and cautions for AI work](RevisionControlLoreNotes.md) (extracting old versions 14, sync conflicts 16)
