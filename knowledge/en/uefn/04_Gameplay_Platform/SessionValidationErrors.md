# Validation errors at session start and save, and asset corruption

> Summary: The kinds of errors that do not appear in compilation or BuildAll but first fail in the validation (Validation / Cook) at save or session start, how to fix them, and how to prevent the problem where saving a level removes Verse components. Read it when "the build passes but the session will not start".
> Applies to: UEFN v44.10 | Confidence: Partially verified. Only sections 1.1 and 1.2 and the log tool name are v44.10; the rest is up to v43

## Problem / Background
- Even when `CompileWidgetBlueprint` is true and BuildAll shows 0 diagnostics, it fails in the validation at save / session start (`FlowStep_RunLocalValidation(): validation failed`).
- Validation also covers **test levels that the main level does not reference**.
- Forbidden classes and forbidden references say nothing when you place them (the MCP placement API can place even forbidden classes).

## Solution

### 1. Kinds of errors and how to fix them
| Validator / symptom | Example causes | Fix |
|---|---|---|
| `ValkyrieValidator_Properties` (invalid property override) | ActionWidget `DesignTimeKey` / `InputActions`, UniformGridPanel `MinDesiredSlotWidth/Height`, a button height override, StaticMesh BodySetup `WalkableSlopeOverride`, ScrollBox `AllowOverscroll` = False (default True; Partially verified (v43.10, editor)) | Return to the default with `reset_properties` etc. Get sizes from SizeBox, padding and Canvas slots (padding is not caught by validation) |
| `AssetValidator_AssetReferenceRestrictions` / `FortValidator_FortExposedAssets` (Disallowed reference) | UI input actions (confirm, back), `GenericInputActionDataTable`, `/Script/Engine.TargetPoint` | Remove the reference. Replace marker actors with a plain `Actor`. A UI closed with the pad's B cannot be made (use Esc / the view button) |
| Same as above (test level) | An actor in an unused test level hard-references a deleted or moved asset | Re-saving the actor sets the reference to null and resolves it (mesh references etc. are also dropped). Delete test levels you do not need |
| Same as above (a Verse device references a deleted device) | A device that had been assigned to a Verse device's `@editable` was deleted from the level. The Verse device's package still hard-references the deleted actor | Call `modify()` on the Verse device's actor, re-save its package, and save the level too. The reference becomes empty (Partially verified (v44.00, editor and session start)) |
| Leftovers after widget replacement | Class-specific properties from before the replacement (sound effects, etc.) remain | Reset to defaults after replacing, and check through post-save validation |
| `cook_failure` (Failed import for entity) | Another package still references a deleted entity | Remove the reference and save again. grep the `.uasset` for the deleted name |
| `invalid class export ... BlueprintGeneratedClass` | An `EP_*` (Fort Exposed Asset) prefab was duplicated or moved with generic AssetTools | Do not duplicate EP prefabs with generic tools. For 3D UMG, use the `*_entity` class generated from the Widget BP directly |
| "This is an experimental feature. Remove it before publishing" | An experimental feature such as a Scene Graph camera | Replace it with a camera device (→ [CameraDevicesForPublishing](CameraDevicesForPublishing.md)) |
- After saving, check `LogValkyrieValidation: Error` in the output log, and make it a practice to grep the `.uasset` for the offending reference string.
- If PushChanges stops with "validation failed", searching the editor log (`<UEFN Saved>/Logs/UnrealEditorFortnite.log`) for `UEFNValidation: Error` immediately shows which property of which widget (Partially verified (v43.10, editor)).
  ```bash
  tail -n 3000 "$LOG" | grep -a "UEFNValidation: Error\|failed to update\|UploadEnd" | tail -5
  ```
- A session cook failure (cook_failure) can be found by filtering `LogsToolset.GetLogEntries` (`Engine.LogSubsystem.GetLogEntries` in v44.10) with `LogValkyrieSummary: (Server Summary|Failed)|cook_failure|Script error|Session -> Fail`. Success is "Successfully activated content on all platforms" (Partially verified (v43.10, live session)). For an example where the editor's BuildAll passes but only the cook gives 3506, see item 10 of [03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md).
- MapCheck warnings such as "world references a spatially loaded actor" and missing LOD do not stop publishing. However, the World Partition validation at check-in (references outside the data layer, spatially loaded references) is a separate thing that stops the check-in → [WorldPartitionAndDataLayers](WorldPartitionAndDataLayers.md).

### 1.1 "Unset" and "empty reference" in placed settings (Verified (v44.10 editor and live session))
| State | How the editor looks | What happens | Fix |
|---|---|---|---|
| A required `@editable` (no default) has no value | A number looks like 0 (MCP also reads 0) | Validation reports an uninitialized property and the session does not start. BuildAll passes | Enter it once even if 0 is fine. Writing 0 over 0 did not remain in the saved data, so enter another value and then set it back to 0 |
| The class pointed to by a type reference (such as `castable_concrete_subtype`) was deleted | It becomes empty. **Both validation and build pass** | When that type is instantiated in game you get `Attempted to instantiate a null class` and all of the island's Verse stops | Enter the value again or remove the part. Before deleting a class, find the placements that use it |
| A component with required fields was added in the editor while the game is running | It can be added | The empty state before values are entered reaches the running game and Verse stops with `Attempt to read a NULL value` (observed once) | Stop the game before adding (`StopGame` via MCP) |

- The first two can be seen by reading the `.uasset`: an unset field is absent from the saved data including its name, and an empty reference has the name with a content of 0. You can check mechanically after saving.

### 1.2 The session does not start with "must be saved to revision control" (Partially verified (v44.10 editor))
- Symptom: nothing is unsaved, yet both start and push stop at `Save Packages To Revision Control`. The log says `SourceControl: Error: Failed to stage path …/Saved/Canvas/Lore/…, path is a nested repository`.
- Cause: `.loreignore` does not exclude `Saved`. If you add a `.loreignore` of a few lines to a project that had only the old `.urcignore`, the exclusions of `.urcignore` stop being used entirely.
- Fix: copy the contents of `.urcignore` into `.loreignore`, then write the lines you want to add at the end.

### 2. Do not save in a state where Verse classes cannot be read (key points; details in items 1 and 4 of [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md))
- If you save a level in a state where the build does not pass (before the rebuild right after a sync, a merge conflict, a BuildAll that includes a package another user has locked), a version with all of an entity's Verse components detached is saved. After saving, check that the component name strings remain in the `.uasset`.
- In a shared project, do not save locally after a failed checkout (conflict resolution makes one side's entity / component disappear).
- For recovery steps, data restoration (Unverified (may have changed since v43)) and handling parallel work, see the page above.

### 3. When replacing an image that has localized versions
- Deleting the source asset also deletes the localized version at the same path under `L10N/<language>/`. Replace by re-importing over the same asset (overwrite), and check that the localized side remains.

### 4. Asset changes are not applied by a Verse-only Push
- After creating or changing an asset, you need a Push Changes that includes assets, where `Validating asset` / `Cooking` appears in the log (same as item 3 of [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)).

### 5. The Verse build passed but the session will not start (Partially verified (v43.10, editor))
- Zero BuildAll errors does not guarantee startup. The following failed in the validation at start:
  - After deleting an entity, **a stale reference not shown in the Details panel** remained on another entity and was saved. Reopening the referencing source named in the error message and saving removed it.
  - Another person's asset that came in through sync (a material's `CollectionParameter has invalid parameter None`). Do not fix another person's asset; tell the owner and have them fix it and sync.
  - A static mesh whose latest checked-in version was broken (0 LODs). An old revision was extracted and swapped in locally (item 14 of [05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md)).
- A change on the asset side can also become a Verse build error (deleting a Niagara user parameter removes a field of the generated class).
- When you cannot tell the cause of a cook error, look through the Verse devices' `@editable` references. There is a report that some references that had been filled in had become empty (Unverified).
- When validation fails, the editor stops with a dialog and MCP becomes "unavailable". A person closes it (safety rule 7 of [05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md)).

### 6. A check-in from elsewhere brings an entity whose Verse components have all disappeared (Partially verified (v43.10–v43.12, live session); the reason they disappear is an inference)
- Symptoms: at startup many components report "the component for X was not found", the store feature cannot fetch products or the icons are empty, and rewards, input and player management do not work. It can enter through a check-in from another user (where just one Content entity changed), a build right after a sync, or an automatic backup after pressing "Continue" in a validation-warning dialog.
- **How to recognize it** (compare revision by revision): the `.uasset` byte count roughly halves, the count of strings containing `VerseCode-` becomes 0, and the difference in printable strings is "only vanished strings, with nothing added". It is not an intended change. Child entities remain; only the components and references differ.
- **The editor keeps running with the old version held in memory, while the upload uses the on-disk version (the temporary upload folder).** The symptom is that it works in an editor session but only the private version does not.
- Presumed cause: the entity was saved in a state where Verse classes could not be read (right after a compile failure, or right after fetching a revision that contains Verse while it was open). A separate session running in the background was not the cause (isolated using history). Unverified.
- Recovery: extract the `.uasset` of the revision before it broke and swap it in while UEFN is closed (it fails if open; for recovery steps → [05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md)). Keep a copy of the broken version. Passing a path inside the working folder to `--output` is refused, so write outside the folder once and then copy. After recovery, confirm over MCP that the component count has returned.
- Prevention: right after a sync changes code, count the Verse components of top-level entities with MCP and check for omissions. Before check-in, run a check that reads the component counts of the main entities (`FindEntities` then `GetComponents`). Do not save right after fetching a revision containing Verse while it was open.

### 7. Unsaved state after rebuilding Verse, and MCP stopping at the `BuildAll` save dialog (Unverified: an operational workaround)
- After rebuilding Verse, the saved parts of a locked entity may be left unsaved with a warning about "an instance of an old class that no longer exists". If you call `BuildAll` while unsaved, MCP stops at the save dialog. Before `BuildAll`, check that the unsaved list is empty, and if it stops, restart UEFN without saving (the startup compile auto-saves unsaved items in this practice). If "Rollback failed" appears in the log, do not pile on `BuildAll`; restart.
- After editing a large number of prefabs and assets via MCP, `BuildAll` broke with many 3580 errors (about 20,000) from the digest of auto-generated assets. If the same error reproduces three times, do not repeat; look at the log and restart. A restart resolved it (Partially verified (v43.10, live session)).

## Anti-patterns
- Judging it publishable from "BuildAll 0 errors".
- Leaving unused test levels in place.
- Saving while there are build errors.

## Related
- [WorldPartitionAndDataLayers](WorldPartitionAndDataLayers.md)
- [CameraDevicesForPublishing](CameraDevicesForPublishing.md)
- [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
- [05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md)
- [05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md)
