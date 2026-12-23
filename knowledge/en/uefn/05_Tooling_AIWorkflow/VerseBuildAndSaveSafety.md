# Safe procedures for Verse build, save and sync

> Summary: How to read the result of `SolarisEditor.VerseSourceEditorSubsystem.BuildAll` (v44.00), and procedures to prevent entities losing their Verse components when saved while the build fails, crashes after Rollback failed, and loss through conflicts in parallel work. Use it when an AI changes Verse, builds and saves. This page is the primary page for component loss, levels of success, and handling parallel work.
> Applies to: UEFN v44.00 | Confidence: Partially verified (0 was checked by MCP execution on v44.00; the incidents in 1, 2, 4 and 6-8 are observations on devices on v43.00-v43.10; each section carries its own marker; the Data Recovery section is from the official documentation only)

## Problem / Background
- If you save a level or entity package while Verse classes cannot be read (during a failed build, right after sync and before rebuilding, or when conflict resolution leaves the build broken), a version in which the entity has lost all its Verse components is saved (the package shrinks sharply).
- There is also a case where BuildAll with a package locked by someone else caused class regeneration and a version with components dropped to be saved.
- If you run BuildAll again after `Rollback failed. Continuing to work in editor may result in data loss.` appeared in the log, UEFN crashes (CDO did not load / ClassDefaultObject != nullptr).
- BuildAll once timed out and UEFN went down as it was.
- "0 BuildAll errors" does not prove it works correctly in-game.

## Solution

### 0. Reading BuildAll and diagnostics (v44.00)
- The build is `SolarisEditor.VerseSourceEditorSubsystem.BuildAll` (Partially verified (v44.00 MCP)). The return value is an array of diagnostics; each item has `severity` (Error / Warning / Information / Hint), `code` (a number such as 3588, or 0 if none), `message`, `filePath` (a Verse virtual path) and `span` (start and end lines and characters). **If there is no Error item, it succeeded.**
- The diagnostics of the last build, whoever started it, can be read with `GetLastBuildDiagnostics` (empty before the first build). Use it to check after a human built in the editor.
- Description: the build starts on the next tick and does not wait for dialogs. When calling from Python, `await` the result (busy-waiting stops the tick the build runs on).
- The same toolset has file operations (ReadFile / WriteFile / Replace / Delete / Move / Copy / ListFiles / FileTree / SearchFiles / CreateDirectory / GetProjectInfo / GetWorkspaceFolders). Paths are Verse virtual paths (`/<project>/Sub/Foo.verse`, with `""` for the root). Dependency packages are listed read-only at the location from `GetWorkspaceFolders`.
- `Delete` can delete a .verse file, or "a folder containing only .verse files" (Partially verified (v44.00 MCP); a folder copied for verification was deleted after the build and the next build returned to 0 errors). When tidying a trial folder with the editor open, use this instead of deleting from disk (8). On v43.x the build was `VerseToolset.VerseToolset.BuildAll`, and `Delete` required `bRecursive` and rejected folders containing anything other than .verse.

### 1. Never save in a state where the build does not pass
- After sync (fetching from Lore, resolving conflicts), first build Verse and save only after it succeeds.
- After saving, check that the component-name strings remain in the entity package's `.uasset` (grep) and that the size has not suddenly shrunk.
- Recovery: close UEFN, restore the Autosaves version by copying, and re-enter later settings through MCP (the JSON dump in [AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md) helps).
- On v43.00, if the build right after opening the project fails, entities that use those Verse classes are loaded with a placeholder type. Position, rotation and scale then all look shifted. **Do not save in this state.** Reopening without saving and getting a passing build restored the original transform (Partially verified (v43.00 live session)).
- The release notes say that in v43.00's "Data Recovery" (Tools > Data Recovery), saving now stops in the placeholder state. But on a v43.10 device, an **autosave** during a build error saved a level in which Verse components had come off (6). Do not assume saving stops (Partially verified (v43.10 live session)).

### 2. Do not rebuild once Rollback failed appears
- When `Rollback failed` appears in the log, do not run BuildAll again; ask the user to restart UEFN. After the restart, the automatic compile passes.

### 3. Report the levels of success separately
| Level | Meaning |
|---|---|
| BuildAll errors 0 | Compilation passed. If existing warnings remain, write that "diagnostics is an empty array" has not been reached |
| Diagnostics is an empty array | No warnings either |
| Placed in the level | entities / components / references are placed and saved |
| Verified on a device | Behaviour was seen in a session |
| Reviewed by a human | A human checked the content |
- To check that a new .verse file is part of the build, run a build with a deliberate error.
- When assets are newly created or changed, a Verse-only reflection (`bVerseOnly`) is not enough. You need a Push Changes that includes assets, where the log shows `Validating asset` / `Cooking`.
- With v43.00's MCP, `SessionToolset.PushChanges(bVerseOnly=true)` during a session was unusable ("Refresh command is not currently available"). `bVerseOnly=false` worked and the game resumed automatically (Partially verified (v43.00 live session) -> [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)).
- However, calling `PushChanges(bVerseOnly=false)` while a match was in progress failed with "Timed out attempting to stop game before pushing!", the round resumed with the **old code as is**, and then the session dropped (Partially verified (v43.00 live session)). The execution result then is not from the new code. Do not treat "pushed" as "ran with the new code"; check whether the output has a line only the new code emits (such as a version marker). Rebuild with `StopSession` -> `StartSession`.

### 4. Conflicts in parallel work
- If you change the same package in parallel with other work, the server version is adopted at sync conflict resolution, and the entities/components you added vanish.
- The trigger is "saving locally with a failed checkout (the log says 'cannot check out')". When you see a failed checkout, stop saving and tell a human.
- Adding a child entity rewrites the parent entity's package. If someone else has the parent locked, you cannot place the child -> place it provisionally directly under the level and note it.
- If it vanished, reapply the same changes to the latest version and check in the version containing both right away.

### 5. Passing an external type checker is a first check; the final decision is UEFN's BuildAll (confirmed on v43.10 and v44.00)
- A Verse type checker that runs outside UEFN is fast, but the following produced errors only in UEFN's BuildAll (Build-verified (v43.10)):
  - A shared helper that "takes a function as an argument and passes it to `Subscribe`" -> 3502 in UEFN. Write subscriptions directly on the caller side.
  - Overriding a message default in a `description_component` derivative, and collisions of newly added field names (section 7 of [01_VerseLanguage/InheritanceAndOverride](../01_VerseLanguage/InheritanceAndOverride.md)).
- **The two v44.00 collisions cannot be detected by a type checker that only reads the digests** (Build-verified (v44.00); they are errors in UEFN's BuildAll):
  - In a file that references your own `UI` module (folder) and also has `using { /Verse.org/SceneGraph }`, 3588 (ambiguity with the empty `UI` module of `/Verse.org/SceneGraph`; being empty, it is not in the digest).
  - Using both `/UnrealEngine.com/Temporary/UI` and `/UnrealEngine.com/Temporary/SpatialMath` in one file and using vector2 functions or operators gives 3518.
  - For the fixes see the pages under [01_VerseLanguage](../01_VerseLanguage/). After moving to a new version, run BuildAll in UEFN regardless of whether the external checker passes.
- **When the project path contained non-ASCII characters such as Japanese, one external checker returned "OK" without reading a single .verse file.** The passes in that period are meaningless. Copy to an ASCII-only path before checking, and look at the "number of files read" together with the result.
- Errors that first appeared in UEFN's build during that period (calling a `<suspends>` function in an `if (...)` condition or inside `option{...}` (3512), missing `using`, a function whose body became empty, another person's file brought in by sync using a deleted constant) were due to the checker reading nothing, so they cannot be called limits of the checker. Also use a full-text grep when deleting a symbol.

```verse
# NG: calls a suspends function (AwaitConfirm is <suspends>) in an if condition
if (Confirmed := AwaitConfirm(Agent)):
    Proceed(Agent)
```

Fixed example: call it outside the condition and test only the result (type-checked, v44.00). It sits inside a class derived from `creative_device`, and `OnBegin` calls `HandleAgent` for each player.

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

confirm_example_device := class(creative_device):

    AwaitConfirm(Agent:agent)<suspends>:logic =
        Sleep(1.0)
        true

    Proceed(Agent:agent):void =
        Print("Proceed")

    HandleAgent(Agent:agent)<suspends>:void =
        Confirmed := AwaitConfirm(Agent)
        if (Confirmed?):
            Proceed(Agent)

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            HandleAgent(Player)
```

### 6. Autosave while the build is broken drops placed Verse components (Partially verified (v43.10 live session))
- When UEFN's autosave ran during a Verse build error (the class did not exist), the level file was saved with that class's components removed from entities.
- After a period when the build was broken, check through MCP whether the placed components remain, and re-attach them if they came off. Also suspect other level files saved at the same time.
- In the middle of heavy parallel editing, if the editor's Verse build runs (by a human or automatically), classes disappear temporarily. Ask people to hold off manual builds until the edits are done, and afterwards run BuildAll and check the classes of the placements.

### 7. Do not press the trash can on the "Data Recovery" screen (Partially verified (v43.10 live session))
- If a build runs during editing and classes vanish temporarily, a list of components with "class not found" (with reference counts) appears on the Data Recovery screen. The trash can is a "delete the reference" action and removes the placed components. Do not press it.
- If the BuildAll right after passes, the classes come back. Check through MCP that the placement classes are right and there are no unsaved changes. Restore (the circular arrow) is harmless but unnecessary.

### 8. Do not delete a Verse folder and put it back with the editor open (Partially verified (v43.10 live session))
- To delete a folder, use the editor's `VerseSourceEditorSubsystem.Delete` (for folders with only .verse) (0).
- Deleting the whole Verse folder to redo edits and restoring it from a copy made the editor lose some modules and BuildAll failed. It was recovered by recreating files one by one (also checking the number of placed components).
- When restoring, do not delete the whole folder; overwrite file by file. Keep the copy (snapshot) for checking differences.

### How Data Recovery works (Official docs)
- When a Verse class cannot be found (renamed, moved, deleted or not compiling), UEFN does not discard the object; it keeps it as a **placeholder** with its saved values. This covers the Verse part of devices, Scene Graph entities and components, objects held in `@editable` fields of Verse classes, Verse behaviours of NPCs, and prefabs whose asset is gone.
- When it happens: opening a level or prefab after renaming or deleting a class; building Verse and finding a class in use is gone; choosing **Skip Rebuild** when opening a project with Verse build errors (everything using classes from files without errors also becomes a placeholder); deleting a prefab that others use.
- The official explanation: a level or prefab containing placeholders cannot be saved, so the file keeps the original data. Autosave stops while Verse has errors ("Autosave disabled due to Verse build errors"). Launch Session and Push Changes save before uploading, so they stop if saving is impossible ("All assets must be saved before upload.").
- Disputed: "autosave stops" conflicts with the v43.10 on-device observation in section 6 (a level was saved with components dropped). Do not assume saving is blocked.
- How to spot it: red warnings in the Outliner (parent entities grey with a count), red icons in Details, "Failed to load the Verse class for this device" on devices. Tools > Data Recovery lists them per missing class (Navigate / Replace / Delete).
- How to fix:
  1. For a mistake or compile error, restore the code, build, then save (the placeholders come back. If asked to save while saving is still impossible, Cancel and just get the build through). Restore a deleted prefab from Lore or similar.
  2. For an intended rename use **Replace** (candidates are the closest existing parent class of the missing one and its subclasses. Only values of properties common to old and new remain; the rest is lost on save).
  3. If not needed use **Delete** (for the Verse part of a device the device is deleted too, and references to it become None). Replace and Delete apply to every instance of the same class and cannot be undone once saved.
- If you chose Skip Rebuild, do not Replace or Delete. Fix the errors and build, and the original objects come back. If "Data Loss Warning" appears, use Fix Errors First to return to the build error dialog.
- Source: https://dev.epicgames.com/documentation/fortnite/data-recovery-system-in-unreal-editor-for-fortnite

## Anti-patterns
- Saving the level right after sync and before building.
- When entities look shifted because the build failed right after opening, fixing the positions and saving (this saves the placeholder state).
- Continuing to change the level through MCP and saving while BuildAll is failing.
- Ignoring `Rollback failed` and repeating BuildAll.
- Reporting "the build passed" as "it works".
- Treating the execution result right after PushChanges failed or timed out as the result of the new code.
- Reporting "the build passed" from an external type checker's 0 results alone (run UEFN's BuildAll).
- Pressing the trash can on the Data Recovery screen.
- Running rm -rf on a Verse folder with the editor open and restoring from a copy.

## Related
- [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md), [RevisionControlLoreNotes](RevisionControlLoreNotes.md), [StrippedVerseComponentsAfterMerge](StrippedVerseComponentsAfterMerge.md), [AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md)
- [04_Gameplay_Platform/SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md), [04_Gameplay_Platform/PlaytestVerificationAndLogging](../04_Gameplay_Platform/PlaytestVerificationAndLogging.md) (key points and references only)
