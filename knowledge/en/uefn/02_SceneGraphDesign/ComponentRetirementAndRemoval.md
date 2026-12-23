# Retiring, removing and identifying unused components (keep the class, removal order, inventory)

> Summary: Deleting a component's class or its @editable fields makes placed components drop out of the level on save. Keep the class and fields of a feature that no longer works and disable only its body; do the real deletion as a separate job in the order "remove from the level → save → delete the class". Decide that something is unused from three directions: current MCP values, .uasset files and external data.
> Applies to: UEFN v44.00 | Confidence: Partially verified

## Problem / Background
- If you delete a component class, or its `@editable` fields or enums, components placed in levels and prefabs drop out of the placement on save. Whether they vanish or remain is not consistent.
- Retiring or deprecating experimental APIs leaves components whose body no longer works. Examples: in v43.10 the camera modifiers became `epic_internal`; in v44.00 `fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier` and the old speed fields of `fort_skydive_component` were removed (all declared in the digest).
- In the v44.00 MCP, entity / prefab operations moved to `EntityEditor.SceneGraphEditorSubsystem` (`AddComponent` / `RemoveComponent` / `ListEntities` / `GetComponents` / `ApplyPrefabEdits`, and so on; confirmed from the tool list; Partially verified (v44.00)). Up to v43.12 they were `ValkyrieToolset.EntityToolset` (`FindEntities` / `GetComponentProperty`, and so on) and `ValkyrieToolset.PrefabToolset`. Read the old names in the steps below as the new toolset. The old `FindEntities` becomes `ListEntities`, and reading/writing component properties (the old `GetComponentProperty` / `SetComponentProperty`) becomes `GetProperties` / `SetProperties` of `EditorToolset.ObjectToolset` (values are JSON strings); see [05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md).
- You want to delete a feature that is "placed but switched off", but deciding where it is referenced from a single direction of investigation breaks the level.

## Solution

### 1. Disable only the body and keep the class and fields for features that no longer work
- Keep classes, fields, `@editable` and enums, and comment out only the parts that call the API. Print "disabled" when the mode is selected. Placed components then do not drop out on save, and you can restore the feature later.
- Find experimental usages mechanically by matching the digest's `@experimental` declarations against every `.verse` file. Discard false hits on custom variables with the same name. Commenting out the `using` as well lets you fix the callers too.
- Make later cleanup a separate job. Delete the class only after confirming with MCP that no instance remains in levels and prefabs (see 2 below).
- Keep anything whose broken reference could make validation fail, for the same reason.
- With experimental turned off, the MCP `RemoveComponent` refused the class as "excluded by class filter". We removed it with in-editor Python, then ran `ApplyPrefabEdits` and saved the package (Partially verified).
- When you exclude something temporarily with the intention of restoring it, asset-side changes (prefabs and so on) are not undone by a Verse rollback. Keep a backup outside Content ([05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)).

#### Example: a component with only its body stopped

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# A feature that no longer works. Keep the class, enum and @editable; stop only the body
camera_damping_mode := enum:
    Off
    Rotation
    Translation

camera_damping_component := class<final_super>(component):
    @editable
    Mode:camera_damping_mode = camera_damping_mode.Off

    @editable
    DampingStrength:float = 1.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mode <> camera_damping_mode.Off):
            Print("camera_damping_component is disabled")
            # The API was called here before
```

The class name, enum and `@editable` fields stay as before, and only the part that called the API is taken out. Placed values are still readable, so the log at start shows where something other than Off had been chosen.

### 2. The order for actually deleting
1. Remove the component from the entities in the level with MCP.
2. Save only the changed packages and read them back.
3. Delete the class last.
- Deleting only the class of a component still attached with `Enabled=false` breaks the placement.
- An entity that comes from a prefab comes back even if you delete it individually in the level. Delete it from the prefab itself and apply it to the placements. Overrides on an instance alone are lost, so move them into the prefab itself.
- When you delete an entity, scan the whole level for references still pointing at it. Example: a custom "state zone" component that pointed at the Volume of a deleted parent entity remained on another entity. Remove only the components you find.
- Deleting a root entity makes both its own package and the level dirty. Save both and verify by modification time and content. Do not save receiver entities you dirtied during tests.

### 3. A class made `abstract` cannot be removed from placed entities through MCP
- After you change a placed component class to `abstract`, MCP refused with "The component class ... is abstract" (observed with the `EntityToolset` of v43.12 and earlier; Partially verified). For a design change that makes a base abstract and adds derivatives, recreate the entities (delete and recreate the child entities, rewrite the references and read them back; check that the umap does not become dirty).
- Deciding the design before placement is cheaper. For the procedure see 9 of [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md) and 6 of [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md).

### 4. Check whether something is unused from three directions (inventory of `@editable` toggles)
You can say a toggle such as `@editable ...:logic = default` is "off everywhere" only when all three of these agree.
1. Read the current values of every entity in the level with MCP (list entities recursively → list components → read properties).
2. Scan the `.uasset` / `.umap` files. `__verse_0x<hash>_<name>` appears only for fields changed from the default. An `@editable` with no override is not lost even if you delete or rename it.
3. Check the fields written by CSV / JSON / Python (some toggles appear only there).
- Also check that no prefab spawned at runtime carries the same component.
- MCP scans miss things: Verse instances nested inside an `@editable` (an input key inside an input action, for example) and components inside external objects. There is a case where an investigation before deleting an unused class missed these and broke the level. Scan all objects in the editor, or search the contents of the assets.
- Handle results by category: whole component off, part of the feature off, switching between approaches, and debug use. Remove in the order "no Verse reference → some Verse references". Do not delete anything where opinions split (leftovers of an old design); ask instead.
- Assets embedded in a prefab (animations and so on) may be lost if you move them to another component with MCP. If you do move them, go in the order "read → attach → read back → save and check the saved file too", and check for locks beforehand. Unverified.
- Design: do not pile switchable features into the consuming component; split them into a separate component. If it runs with defaults / feature off when not attached, you can choose by attaching or not.

### 5. The five items for a removal candidate table
Before removing, tabulate per component: the paths of the entities it is attached to, the disable flag in code, references from other Verse, whether removing it would cause trouble, and how to remove it (whole entity / component only / keep the child device). When deleting assets (in the order mesh → anim → material → texture), check the referrers one by one before deleting, then confirm afterwards that nothing deleted remains among the dependencies and keep a record.

### 6. Deleting or renaming produces placeholders (official docs; not observed in the editor)
- When you delete a prefab used by other prefabs or levels, or rename or delete a Verse component class used in a prefab, UEFN replaces the affected objects with **placeholders**. Restore what is missing, or replace or delete the placeholders with the Data Recovery tool.
- A placeholder keeps the saved values but cannot be saved until fixed. This conflicts with the observation above that components drop out on save (disputed). The conditions may differ, so check in the editor which happened.
- Assume a class rename counts as a deletion, and remove it from levels and prefabs before renaming (steps 1 and 2 above).
- Keep prefabs as small as possible. Prefabs with many entities and components get heavy and cause project problems.

## Anti-patterns
- Deleting a placed class before removing it from the level.
- Judging something "unused" by looking only at components attached to level entities (missing nested instances, external objects and writes through CSV).
- Changing a placed component to `abstract` and then trying to remove it with MCP.
- Deleting a prefab-derived entity individually on the level side.

## Related
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)
- [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)
- [05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)
