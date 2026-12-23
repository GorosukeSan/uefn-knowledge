# Safety principles for migration, deletion and rollback

> Summary: Principles for keeping features from being lost and keeping things revertible when you move, delete or temporarily remove a feature. Use them when asked to refactor or remove something.
> Applies to: UEFN v43.00 (sections 5, 6, 8 and 11 rest on v43.10-v43.12, section 12: v44.10) | Confidence: Partially verified (some parts checked in the editor on v43.10-v43.12)

## Problem / Background
- The old call was deleted and placing the replacement component was left as human work, so the feature itself (restoring spawns when a round switches) was lost until the placement happened.
- The code was implemented but there was no entity in the level, so nothing happened (the component that receives the event was not placed either).
- A test actor referenced by a trigger was deleted and had to be brought back with Ctrl+Z.

## Solution

### 1. Either finish the migration "through placement" or keep the old path
- When moving logic to a new component, finish the placement through MCP as well. If placement becomes human work, keep the old path until the placement is done.

### 2. Suspect "implemented but not placed"
- When investigating a defect, first grep the `.uasset` files (including `__ExternalActors__`) to see whether the component is placed.
- If a required setting is missing, report it with Print at startup.

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Placement: attach to an entity in the editor. It does nothing unless Targets is set
targets_component<public> := class<final_super>(component):
    @editable
    Targets<public>:[]entity = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Targets.Length = 0):
            Print("Targets is not set (this component does nothing)")
```
(type-checked, v44.00)

### 3. Prefer "hide / move / disable" over deleting
- Move placed objects whose purpose is unknown instead of deleting them. Hide old assets instead of deleting them. For sequences, turn the section OFF without deleting keys.
- Check what references an object before deleting it (`get_referencers`, `.uasset` grep).

### 4. When you really must delete or temporarily remove
1. Move the Verse files, entity packages and external actors to a folder outside the project.
2. Dump every Transform, component value and device reference to JSON.
3. Record how to restore (revert from version control / rebuild through MCP from the JSON) and the sequence keys that must be re-entered.
- In a project that is not under version control, do not delete files without a backup.
- For a rollback request, record how far you interpreted the scope of the rollback, and ask if the scope is ambiguous.

### 5. When judging "unused", count nested Verse instances too (Partially verified (v43.10 editor))
- Components were judged unused by looking only at "components attached to an entity" and deleted; the Verse classes that had been placed as elements of an array field of an input component disappeared, causing reference errors in the level (recovered by restoring the files).
- Count the classes of all objects with editor Python ([UefnPythonBasics](UefnPythonBasics.md)) and compare before and after the deletion. You are done when the number of placed Verse classes dropped only by the intended amount and there are 0 missing components.

### 6. Procedure to replace a component that holds values with a different class (Partially verified (v43.10 editor))
1. Read all the values of every placement in the level and prefabs through MCP first (losing them breaks the placement).
2. Add the new class and build (the base is still in a placeable state).
3. Check version-control locks per entity package (even if the level itself is checked out by someone else, the entity package is separate).
4. `EntityToolset.RemoveComponent` (entity and componentClass) → `AddComponent` → `SetComponentProperty` to put the values back. For a prefab, do it on the entity of `Default__<Prefab>_C` and commit it with `PrefabToolset.ApplyPrefabEdits`.
5. Confirm that the old class has 0 placements.
6. Make the base `<abstract>`, remove the `@editable` fields that are no longer needed, and build.
7. Save and confirm that there are 0 unsaved packages.
- Deleting or moving an `@editable`, or making a class `<abstract>`, comes only after confirming through MCP that the placed values equal the defaults and that there are 0 bare placements.

### 7. Keep verification-only changes and the fixes you keep as separate sets
- If "code for verification that is all rolled back at the end" and "the real fixes you keep" are mixed in the same working tree, the rollback also erases the fixes. Split them into three: backup (original) / verification / fix, and apply them with a 3-way merge. The applying tool stops when it finds an unexpected change, and the rollback goes back to the backup.
- Before rolling back, confirm by comparing all .verse files that 0 files changed outside the set. For production, make a separate version in which only the fixes that are needed are applied to the original code.
- Before check-in, point out whether the combination of the changes that remain for verification and the changes that get rolled back could break production (example: Verse is reverted but the level setting stays).

### 8. Order for moving a device's event connections (bindings) to Verse (Partially verified (v43.12))
- The order is "list → decide where to move → user confirmation → write Verse → build → remove the connections". First all connections were grouped by sender, and placement was decided by referring to existing components of the same kind. Remove them only after the build passes.
- Also check the settings of each moved device (trigger limits, team conditions, enabled at start, HUD target). Misses such as "show per area" and "show during the game" were found later. For connections that were only removed because there was no place to move them, leave a record that the intent was confirmed.
- Dead connections whose sender does not exist or whose event name is `None` cannot be removed with `RemoveEventBinding` (item 4 of [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)).

### 9. When the same value or definition exists in two places
- Check first which one is used, and do not fix only one side and end up with "it has no effect" (item 4 of [EditableValueSurveyAndRemoval](EditableValueSurveyAndRemoval.md)).

### 10. Related procedures
- The procedure for removing experimental or deprecated APIs (keep the class and `@editable`, back up assets outside Content) is [ExperimentalApiRemovalProcedure](ExperimentalApiRemovalProcedure.md).
- The inventory before removing unused settings or features is [EditableValueSurveyAndRemoval](EditableValueSurveyAndRemoval.md).

### 11. How to verify a mass deletion (debug features, unused mechanisms) (Partially verified (v43.10 editor and build))
- **Do not decide "for testing" by name.** A component with Test in its name can still be essential in production. If it is deleted by a bulk instruction such as "delete all debug features", the level-side entity settings (enabled, start number, device connections) also have to be rebuilt. Before deleting, take a backup (section 4) and cross-check past work records (does it affect production?) and the actual values in the level.
- **Look for what references a mechanism in the level by external package name, not by actor name.** Entities referenced devices by the file name (leaf name) under `__ExternalActors__`. Scan the level and all `.uasset` files to build a table of referrers, and judge the Verse side by tag usage. Sequences hold their bind targets as `*_UAID_*` names, so grepping the `.uasset` files for the deleted device name shows broken references. Checking the reverse direction too (the sequence references it but the level does not have it) lets you say the deletion was not the cause. Even with many candidates, examine all of them, confirm with the user, and delete only the ones that are certain.
- **Delete tagged devices in the order device → save → tag definition.** After saving, confirm that the external actor file on disk is gone before deleting the tag definition (if the tag is deleted first, a broken tag remains on the device).
- **After deleting, follow "newly orphaned things" by diff.** Functions, `using` lines and comments that only leave a definition behind appear in a chain, so use a script that compares the list of "definitions called from nowhere" between the backup and now, and look only at what is newly added. Public entry points that were called only from MCP (documentation errors were also found, such as a "confirmation screen" in the README that does not exist) are made private / internal or deleted.

### 12. Do not delete and restore a Verse folder while UEFN is open (Build-verified (v44.10))
- If you delete a whole folder and copy it back while the editor is open, the folder's module drops out of the build even though the files are identical, and other files report hundreds of "Unknown identifier `<folder name>`". Updating file timestamps (touch) does not bring it back.
- Fix: with the Move of MCP's Verse source editing, move the folder to another name and back to the original name, then BuildAll.
- When handing work to an AI, always write "do not delete or recreate folders; restore file by file" in the instructions (a worker running in parallel can restore a folder from a backup and cause this). Related: section 8 of [VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md).

## Anti-patterns
- Deciding something does not affect production by name alone (Test, Debug, etc.) and deleting it.
- Saying "replaced with the new mechanism", deleting the old path immediately, and leaving the placement to humans.
- Deleting a placed object of unknown purpose because it "seems unnecessary".
- Temporary removal without a backup or dump.

## Related
- [ExperimentalApiRemovalProcedure](ExperimentalApiRemovalProcedure.md)
- [EditableValueSurveyAndRemoval](EditableValueSurveyAndRemoval.md)
