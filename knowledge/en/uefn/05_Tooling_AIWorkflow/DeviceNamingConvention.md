# Naming convention for mechanisms and entities referenced from Verse

> Summary: A rule that puts "how it is referenced" into the name of devices (mechanisms) referenced from Verse, plus entity naming that accounts for MCP's naming quirks. Use it for tidying levels, finding unneeded devices, and placement by AI.
> Applies to: UEFN v43.00

## Problem / Background
- Looking at the Outliner, you cannot tell which devices are used from Verse, or whether a reference is by tag or by @editable. Removing only one of the references breaks things.
- On v43.00, MCP's `CreateEntity` strips trailing digits from names.

## Solution

### 1. Put the reference method in the name: `<prefix>_<kind>_<type>_<purpose>`
| Kind | Meaning |
|---|---|
| `T` | Fetched by tag, one (if two devices have the same tag, which one is undefined) |
| `TG` | Fetches the whole group by tag |
| `E` | Referenced by `@editable` (including bindings and inside arrays) |
| `TE` | Both tag and @editable (removing one breaks the other) |
| `V` | A Verse-made device itself |
| `N` | No direct reference but works as a pair with a Verse mechanism (also a candidate for cleanup) |
- Example: `DEV_E_Teleporter_Exit` (the prefix is an arbitrary fixed string that shows the device is referenced from Verse).
- Put them in any Outliner folder.
- When the reference method changes, change the name too. Do not apply this to actors that are not devices.
- Check other people's locks before renaming ([Revision control (Lore) and cautions for AI work](RevisionControlLoreNotes.md)).
- Changing a label does not break @editable references or tags, but settings of scripts that search by label need updating.

### 2. Mechanical detection of the reference method
- Tag reference: look at the actor's `VerseTagMarkup`.
- @editable reference: grep whether the package of the referencing side (an entity / device with a Verse component) contains the target actor's external actor package path as a string.

### 3. Names of entities created through MCP
- Trailing digits are stripped → put digits first or end the name with a letter (`A_Item`, `01_Item`). Renaming later with `RenameEntity` changes the entity's object path, so it is best to decide the name from the start.

## Anti-patterns
- A purpose-only name (`Teleporter3`) that does not show the reference method.
- Removing only one side of a device that is referenced by both tag and @editable.

## Related
- [Quirks of MCP entity / actor / asset operations](McpEntityAndActorQuirks.md)
- [Revision control (Lore) and cautions for AI work](RevisionControlLoreNotes.md)
