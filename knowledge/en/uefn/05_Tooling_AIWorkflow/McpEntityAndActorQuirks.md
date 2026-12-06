# Quirks of MCP entity / actor / asset operations

> Summary: Pitfalls you always hit, and how to avoid them, when creating, moving and reading entities and actors with `EntityEditor.SceneGraphEditorSubsystem` (EntityToolset / PrefabToolset in v43.x), `ObjectToolset`, `LevelToolset` and `AssetToolset`. Refer to it when building a level through MCP. This page is the master for the CreateEntity / SetEntityTransform procedure (for the coordinate-system mapping see [02_SceneGraphDesign/CoordinatesAndBpConversion](../02_SceneGraphDesign/CoordinatesAndBpConversion.md)).
> Applies to: UEFN v44.00 | Confidence: Partially verified (the individual quirks were measured in the v43.x editor; they were not checked with the new v44.00 tools. See "Reading this for v44.00" below)

## Problem / Background
MCP's Scene Graph tools have implicit behavior that the documentation does not mention. If you use them without knowing it, positions shift by hundreds of meters, scale returns to 1, names change, and Validation fails.

## Solution

### Reading this for v44.00
| v43.x (most of this page's records) | v44.00 |
|---|---|
| `ValkyrieToolset.EntityToolset.*`, `PrefabToolset.*` | `EntityEditor.SceneGraphEditorSubsystem.*` (CreateEntity / RenameEntity / ReparentEntity / SetEntityTransform / AddComponent / CreatePrefab / ApplyPrefabEdits and so on; same names) |
| `EntityToolset.FindEntities` | `ListEntities` (with `instanceOfPrefabFilter` and `maxResults`), `DescribeWorld` |
| `EntityToolset.Get/SetComponentProperty`, `ListComponentProperties` | Not in the v44.00 list. Pass the component as the instance to `ObjectToolset.ListProperties / GetProperties / SetProperties` (from the tool descriptions; unverified) |
| `DeviceToolset.PlaceDevice` | `LevelToolset.AddToSceneFromAsset` (Partially verified (v44.00 MCP run)) |
| `DeviceToolset.SetDeviceProperty` | `ObjectToolset.SetProperties` (settings of a Verse device are in the `Script` sub-object. Partially verified (v44.00 MCP run)) |
| `DeviceToolset.*ClassicDeviceOption*`, wiring | `CreativeDeviceTools.CreativeDeviceSubsystem` |
| `VerseToolset.Move / Delete / WriteFile` | `SolarisEditor.VerseSourceEditorSubsystem.Move / Delete / WriteFile` |
| `ProgrammaticToolset.execute_tool_script` | `call_tool` from inside `execute_python` (from the tool descriptions; unverified) |
| `ObjectTools.*` / `SceneTools.*` / `AssetTools.*` / `ActorTools.*` (v42-era shorthand) | `EditorToolset.ObjectToolset` / `LevelToolset` / `AssetToolset` / `ActorToolset` |

- What the descriptions of the new tools say (unverified): tools of SceneGraphEditorSubsystem take a "handle"; placed entities are obtained with `ListEntities` or `DescribeWorld` (MaxEntities 0), and prefabs with `ListPrefabs` / `GetPrefab`. To show a mesh, attach a generated component class carrying the asset name (search by name with `ListComponentClasses`) instead of a plain `mesh_component`. `SetEntityTransform` adds a transform component if there is none.
- The v44.00 release notes announce that entity / prefab names follow Verse identifier rules (`Door 01` and `1stDoor` are not allowed; for newly created ones). Together with "trailing digits are stripped" below, use names that start with a letter.
- The v44.00 release notes announce that reattaching components (`AddComponents` to an entity other than the one you created, moving between entities) only logs `LogEntity: Error` in v44.00 and will be prohibited going forward.

### CreateEntity
- **Trailing digits in the name are stripped** (`Item_01` → `Item_`). Put digits first or end the name with a letter (for example `A_Item`, `01_Item`). The display name gets a suffix `_<random>_<number>` (for example `BK_Item_97jua076r34c3_1136222178`), so match by prefix when searching by name.
- **When a parent is specified, the transform is parent-relative.** If you pass a parent and world coordinates together, the parent's Transform is added. It is the same in v43.00, and even if the tool description says "world", it is parent-relative. When creating under a parent, put it back with `SetEntityTransform` after creation (Partially verified (v43.00 editor)).
- Standard routine: create → put world values back with `SetEntityTransform` (including rotation and scale) → read back with `GetEntityTransform`.
- Even when an error with no content is returned, the entity may have been created → check for existence before recreating.
- Renaming and reparenting can be done with `RenameEntity` / `ReparentEntity` (measured on v43.00). **Both change the entity's object path**, so use the returned refPath afterward. Moving between Outliner folders is not possible. `ReparentEntity` keeps the world transform (no position drift appeared over many entities. Partially verified (v43.00 editor)).
- Moving a parent moves its children → note the children's coordinates first and put them back after moving the parent.
- Thin plates (floor dividers and so on) flicker because of z-fighting. Lift them by about 3 cm and make them thicker.

### Saving entity packages (Partially verified (v43.00 editor). Unverified on v44.00)
- Entities cannot be found by `AssetToolset.SaveAsset` / `IsDirty` or by `LevelToolset.SaveActor` ("Asset does not exist").
- Save with `execute_python`. List first, confirm that the list contains **only what you changed**, and then save (so you do not drag in packages locked by others). Child entities are saved inside the parent entity's package.
```python
import unreal
dirty = unreal.EditorLoadingAndSavingUtils.get_dirty_content_packages() + unreal.EditorLoadingAndSavingUtils.get_dirty_map_packages()
print([p.get_name() for p in dirty])
unreal.EditorLoadingAndSavingUtils.save_packages(dirty, True)
```

### Prefabs (v44.00 uses SceneGraphEditorSubsystem; the records are for the v43.x PrefabToolset)
- `CreatePrefabFromEntities` turns sibling entities into one prefab, and the scene side is replaced by an instance (the entity class becomes `<prefab>_C`). Child entities (for example a child per ability) go inside as well.
  - Partially verified (v43.00 editor): passing sibling root entities (an exhibit plus its sign), several dozen were made with one script (the `ProgrammaticToolset` of that time). The resulting instance names are `Group_entityN` → fix them to the prefab name with `RenameEntity`. The contents keep their world positions, and the instance root is placed at the centroid of the group (to decide the root position, first make an empty parent entity, put the items in with ReparentEntity, and then pass that one).
- To edit the contents of a prefab, pass the rootEntity obtained with `GetPrefab` (`Default__<prefab>_C`) as the `parentEntity` of `CreateEntity`, and reflect it into placed instances with `ApplyPrefabEdits` (no Undo, does not save).
- `ResetPrefabInstance` discards all overrides. **Child entities added to the instance later are deleted too.** Do not use it when there is something you want to keep (check with `GetPrefabOverrides` first).
- `BreakPrefabInstance` returns the entity class to a plain entity.
- **Components and values attached only to an instance disappear on every sync or prefab recompile** (this happened repeatedly in a real project). Read the overrides with `GetPrefabOverrides`, and put everything except what should differ per instance (such as the ID of `id_component`) into the prefab itself with `ApplyPrefabEdits`.
- Partially verified (v43.00 editor).
- Procedure to build from an empty prefab (Partially verified (v43.00 editor)): `CreatePrefab(folderPath, assetName)` → `AddComponent` (Verse component, mesh component) to the `rootEntity` of `GetPrefab` → children with `CreateEntity(parentEntity = rootEntity, transform = root-relative)` → `AddComponent` and value setting on the children (`SetComponentProperty` in v43.x. Light intensity and color, mesh Visible / Collidable, and the material slot through `assetForEditor` of `ObjectToolset.SetProperties`) → `ApplyPrefabEdits` → `AssetToolset.SaveAsset`. Values are kept inside the prefab, and an instance placed with `CreateEntity(entityClass = <prefab>_C)` has its children and components in place. `ValidateAssets` also passes. Because it is a new asset, it does not touch locks on the level or existing entities.
- `GetEntityTransform` of a child entity inside a prefab returns (0, 0, 0) (Partially verified (v43.10; the same phenomenon in several situations)). Read the actual relative position from the `LocalTransform` of `transform_component`. Checking on a placed instance is the surest way.
- In the overrides of a prefab instance (`GetPrefabOverrides`), a prefab component may be in a detached state (`Removed`), which causes changes on the prefab side not to reach existing instances. There is also a case where a component swap made through MCP was lost without being saved, leaving a state where "an event is sent but nobody receives it" (not even `Print` appears). Check not only the sender's log but the receiver's existence with `GetComponents`.
- In a layout where a parent has children in distant places, moving the parent moves the distant children too (possibly many) (child positions are parent-relative). Count the affected range before moving, and moved children can be put back to their original positions through MCP.
- After deleting a root entity, scan every Volume and reference field in the level with Python and confirm that no reference to the deleted one remains (a component for a Volume pointing at a deleted parent was found, and only that component was removed). Deleting a root entity makes both its own package and the level itself dirty, so run `save_packages` on both and confirm the save through file modification time and a grep of the contents. Do not save receiver entities that were dirtied by tests.
- **Creating a root entity does not dirty the level (umap), but deleting one writes to the level** (Partially verified (v43.00 editor)). If the umap is checked out by someone else, `DeleteEntity` is cancelled by `Undo delete entity` and the whole MCP stops at the modal dialog "asset that cannot be edited". When you cannot write the umap, do not create trial entities (they cannot be removed). Removal is done by someone who can write the umap, or by closing the level without saving.

### Moving Verse files and folder names
- Moving a .verse to another folder with `VerseSourceEditorSubsystem.Move` (`VerseToolset.Move` in v43.x) changes the component's class path (`/<Proj>/_Verse.<old folder>-<class>` → `<new folder>-<class>`). Placed components keep the old class path (they may break after a restart). After moving, `RemoveComponent` → `AddComponent` with the new class, and re-enter the @editable values. Partially verified (v43.00 editor)
- **When removing a feature, delete the placements in the level first and then the code.** Deleting a class (or its folder) while it is still placed lets the build pass with no error, and the placed component either "silently disappears from the entity" or "an empty component with only the class path remains" (both happened in the same session; whether it was at its defaults or under a parent was not the condition. Partially verified (v43.00 editor)). Deleting Verse files and folders is `VerseSourceEditorSubsystem.Delete {path, bRecursive}`. In v44.00 a "folder containing only .verse files" can be deleted (Partially verified (v44.00 MCP run)). **A folder with files other than .verse (such as README.md) cannot be deleted** → delete the README first.
- **Do not rename a module folder on disk (Explorer, git mv).** The editor keeps entries for the old files, and error 3000 keeps appearing. To fix it, recreate a file at the old path once and then remove it with `Delete`. Do renaming with `VerseSourceEditorSubsystem.Move` (the class path change note above also applies). Partially verified (v43.00 editor)
- **Do not give the Verse source folder and the content folder that holds assets (prefabs and so on) the same name.** With `/<Proj>/X/*.verse`, `X` becomes an internal Verse module, and `<Proj>.assets.verse` generated from `X/Prefabs` and the like breaks the build with "cannot access internal module" (3593). Build-verified (v43.00)
- **Start moving a folder or renaming a class by saving the placed values aside** (Partially verified (v43.10 editor)). Before moving, write the values of every entity and component to JSON through MCP (EntityToolset via `execute_tool_script` in v43.x; `DescribeWorld` (`bIncludeProperties`) or ObjectToolset in v44.00), reattach with the new class after moving, and re-enter the values. Confirm "values match the backup" and "0 occurrences of the old class name in the saved files" before saving. If the editor holds a detached state right after the move, restart with "do not save", otherwise the detached state gets saved.
- **Verse tags are also stored by class path** (Partially verified (v43.10 editor, on device)). After moving a folder, the `internalTags` of the placed actors' `VerseTagMarkup` stayed at the old path as null, and not a single actor was found by tag. Re-entering the new path (`/<mount>/_Verse.<folder>-<System>-<tag name>`) in bulk with a script fixed it. For v44.00 the descriptions say they can be handled with `VerseTagsEditorSubsystem.FindActorsWithTags` / `AddActorTags` / `RemoveActorTags` (unverified). Include not only components but also tagged actors in the impact range of a move.
- Adding or moving Verse files on disk with a shell `mv` or an external sync tool while UEFN is open left the editor with the old file list and the build kept failing (the added module was Unknown at `using`). Do moves with `VerseSourceEditorSubsystem.Move` / `WriteFile` / `Delete`, and restart UEFN when you added files with an external tool (Partially verified (v43.10 editor)).

### SetEntityTransform
- Always world coordinates. If you pass only the position, **rotation returns to 0 and scale to 1** (a Volume's scale went from 7 to 1). Pass back all the values you read.
- Verify coordinates not only by a round trip through the tool but by a different system (matching against `LocalTransform`, `LevelToolset.TraceWorld`).

### Reading and writing properties (records from v43.x; in v44.00 component values go through ObjectToolset)
- For `?concrete_subtype` and Verse class references, pass `{"refPath":"/<Proj>/_Verse...."}` to `SetComponentProperty`. Find the class path with `ObjectToolset.SearchSubclasses`.
- EntityToolset can read only directly under the component. Class-typed @editable sub-objects (reference wrappers, array elements, binding contents) give `is not valid BaseComponent`. → Read the hash-named sub-object (`<comp>.__verse_0x<hash>_<Field>`) with `ObjectToolset.GetProperties`. Get the hash by grepping saved `.uasset` / T3D. Hash names appear only for fields changed from their default.
- Naming quirk: the object name of an entity returned by `FindEntities` (`ListEntities` in v44.00) carries a unique suffix (`<Name>_<id>_<n>`). Searching by exact name did not find it, the parent specification became empty, and the entity was **created directly under the level**. The `componentName` from `GetComponents` carries a module prefix (`<Folder>-<Sub>-<class>_0`). Numeric and enum @editable values come back from `GetComponentProperty` as strings (`"3"`, `"\"Waiting\""`). Partially verified (v43.00 editor)
- If you delete an entity that was put into an entity-array @editable (`[]entity`), `null` remains in the array (no error). Arrays registered by hand must be fixed every time a placement is deleted. Partially verified (v43.00 editor)
- The tags of `tag_component` always look empty in the list → they can be read through `__verse_0x5C685848_InternalTags` (not writable).
- Pass `values` of `ObjectToolset.SetProperties` as a **JSON string** (the same in v44.00. Partially verified (v44.00 MCP run)). In v43.x, passing an object returned false without an error and changed nothing. Property names are the camelCase from `ListProperties` (in v44.00 `ListProperties` can be filtered with `nameFilter`, arrays are shown as `[0..2]` and maps as a list of keys. Types come from `GetPropertySchema`).
- An asset reference that is not loaded looks like null → read it after `AssetToolset.LoadAsset`.
- An asset-typed `@editable` of a Verse component (such as `material`) can be written with an asset path through `SetComponentProperty` (`{"refPath": "/<P>/Art/M_X.M_X"}`) and takes effect visually, but reading it back with `GetComponentProperty` returns the reference of the wrapper inside the component (class `VerseAssetPtr`, with `__verse_0x…_<field name>` in the path). To compare, convert it to the real asset with editor Python via `unreal.find_object(None, <wrapper path>).get_editor_property('asset_for_editor')` (Partially verified (v43.00 on device)). Compared without converting, it is judged "changed" every time.
- When building a map with many descendant entities through MCP, one call takes 0.01-0.03 seconds (only the first `execute_python` call takes about 1.6 seconds). Even hundreds of calls finish in a few seconds (v43.00).

### Placing actors and devices
- v44.00: find the AssetPath with `CreativeDeviceSubsystem.ListDeviceAssets(nameFilter)` → `LevelToolset.AddToSceneFromAsset({assetPath: "<string>", name, xform: {translation, rotation, scale3D}})` → write settings on the returned actor → `ActorToolset.SetLabel` → `LevelToolset.SetActorFolder` → read back (placement is Partially verified (v44.00 MCP run)). If it fails midway, remove it with `LevelToolset.RemoveFromScene` and retry. `ListDeviceAssets` raises an exception right after the editor is opened, so wait a little (from the tool description).
- `LevelToolset.AddToSceneFromClass` **rejected device classes with "excluded by the project's class filter"** (measured on v43.00; the v44.00 description also says "classes hidden by the class filter are rejected. If an asset exposes that class, AddToSceneFromAsset can place it") → place devices from assets. On the other hand, UEFN's prohibited classes (for example `TargetPoint`) can be placed and you only find out from "Disallowed reference" in Validation. For a marker, use the plain `/Script/Engine.Actor`. Before placing a new class, check that it is allowed.
- **Fortnite prop BPs (`*_C` classes) cannot be placed through MCP** (Partially verified (v43.00 editor)).
  - `LevelToolset.AddToSceneFromClass` also rejects prop BP classes with "excluded by the project's class filter". `AddToSceneFromAsset` cannot read the BP asset.
  - Place them with `execute_python`:
    ```python
    # fragment (`x, y, z` are the coordinates to place at; pass them yourself)
    import unreal
    cls = unreal.load_class(None, "<prop BP path>.<name>_C")
    sub = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
    actor = sub.spawn_actor_from_class(cls, unreal.Vector(x, y, z), unreal.Rotator(0, 0, 0))
    print(actor.get_path_name())   # the refPath to pass to later MCP calls
    ```
  - Find prop classes by passing `baseClass: /Script/FortniteGame.BuildingProp` to `ObjectToolset.SearchSubclasses`.
- For some kinds of devices, the placement tool returns an exception even though the device was placed (`PlaceDevice` in v43.x). The old version (V1) of the vehicle spawner returned an access error but the actor was placed. V2 could be placed without trouble (Partially verified (v43.00 editor)) → use the newer version, and on an error also check whether it was placed before calling `RemoveFromScene`.
- Settings of built-in devices go through `CreativeDeviceSubsystem.SetClassicDeviceOption` (choose the value from AllowedValues in `ListClassicDeviceOptions`). The teleporter group and destination group could be set with `Knob_TeleporterGroup` / `Knob_TargetTeleporterGroup` (Partially verified (v43.00 editor)).
  - Options that choose an asset return empty AllowedValues and may not be selectable (the Sequence of a cinematic sequence device). Python's `actor.set_editor_property("sequence", level_sequence)` works ([SequencerAndAnimationPython](SequencerAndAnimationPython.md)).
- **Write the @editable of a Verse-made device with `ObjectToolset.SetProperties` (values is a JSON string)** (Partially verified (v44.00 MCP run)). From the tool description: the settings live in the device's `Script` sub-object; get its path with `GetProperties(device, ["Script"])` or write through the device with `SetProperties(device, {"Script": {...}})`. The declared range is enforced when writing. If `Script` is null, Verse has not been built. Whether the value shape of device and prop references is still the v43.x `{"refPath": "<path of the placed actor>"}` is unverified (with the v43.x `SetDeviceProperty`, references to teleporters, props, vehicle spawners and cinematic sequence devices passed in this form).
- When writing device options directly with `ObjectToolset.SetProperties {instance, values:json}` (measured on v43.x. On an NPC spawner, `spawnOnEnabled` / `spawnOnTimer` / `totalSpawnLimit` / `allowInfiniteSpawn` / `enabledAtGameStart` could be written. `spawnCharacterAtGameStart` could not). Read back after writing. For built-in devices prefer `SetClassicDeviceOption` (v44.00 description: raw writes can put in values that show as Invalid in Details).
- **Verse tags on actors are `VerseTagsEditorSubsystem.AddActorTags` in v44.00** (adds to the first editable Verse Tag Markup, creating one if none; from the tool description, unverified). In v43.10, the full class path (`/Script/VerseTags.VerseTagMarkupComponent`) was passed to `ActorToolset.AddComponent` to attach it, and `internalTags` was written in the order empty list → full list. Verse tags do not appear in `GameplayTagsToolset.ListTags` (use `VerseTagsEditorSubsystem.ListTags`).
- Asset references in @editable of a Scene Graph component (such as `?texture`) are also passed in v43.x to `SetComponentProperty` as JSON `{"refPath": "<asset>"}`. Passing only a path string is rejected (Partially verified (v43.00 editor)).
- Putting a placed device into a device-reference @editable of a Scene Graph component (type `npc_spawner_device`) with v43.x `SetComponentProperty {"refPath": actorPath}` was rejected with "is not valid npc_spawner_device for property". On the other hand, the per-type measurements ([McpEditableTypeMatrix](McpEditableTypeMatrix.md)) could write concrete device types, so this is Disputed (see [McpCapabilityMatrix](McpCapabilityMatrix.md)). The approach that works either way is to find it by Verse tag.

### Asset duplication
- In the v42 era, duplicating and renaming an `EP_*` prefab with `AssetTools.duplicate/move` produced `has invalid class export ... BlueprintGeneratedClass` in Validation. Success of `AssetToolset` does not guarantee passing Validation (unverified from v43 on).
- For 3D UMG, do not make an `EP_*`; publish `W_*` to Verse and create the `W_*_entity` that appears in the digest directly with `CreateEntity`.
- To delete invalid generated assets: "confirm there are no references with `get_referencers` → detach the entity → delete the asset last".
- `/Engine/BasicShapes` is outside the project and cannot be duplicated → generate an OBJ, import it with `StaticMeshToolset.ImportFile`, and match the material slot names. The X/Y/Z of the OBJ become X/-Y/Z in UE.

### PCG output (key points; the master is [PcgAndSceneGraph](PcgAndSceneGraph.md))
- Generated actors and entities do not go into the volume's Outliner folder (they appear at the root). Redo the foldering at every generation.
- Deleting a PCG volume deletes its output. Regenerate (re-running `ExecuteGraphInstance`) rebuilds all entities with new IDs, and components and @editable values added by hand with `AddComponent` and so on disappear (Partially verified (v43.00 editor)).

### StartSession automatically does "save and then launch" (Partially verified (v43.00))
- `SessionToolset.StartSession` saves **all** dirty packages before launching (the same as the GUI's "save and launch"). Even packages you do not remember saving explicitly, if the editor judged them as needing a re-save (for example a dependency on a redirected asset), are saved together and show as "changed" in revision control.
- If packages locked by others get mixed in, they conflict at check-in. Countermeasure: check unsaved changes with `lore status` before StartSession, and put what increased in the diff after launch back to the version of the last real check-in (`lore reset --revision <rev> --targets <list file>`, or revert in the editor). Starting the next StartSession after putting them back saves them again, so fundamentally have the owner re-save them.
- Changes that went into the "auto backup" personal branch no longer appear in `lore status`. Look at the real check-in's diff with `lore revision diff <revision of the last real check-in>`.

## Anti-patterns
- Trusting the coordinates of a CreateEntity with a parent as they are.
- Continuing to use the old refPath after RenameEntity / ReparentEntity.
- Using ResetPrefabInstance on an instance that has hand-added children.
- SetEntityTransform with the position only.
- Passing a dict directly to `set_properties` and not looking at the return value.
- Judging "no tags set" because the tag list is empty.
- Deleting a component's class while leaving its placements (whether they disappear or remain is not consistent).
- Looking up a parent by exact entity name and creating without `parentEntity` when it is not found.
- Adding a component with MCP to an entity created by PCG and building logic on it (Regenerate removes it).
- Renaming a module folder on disk (3000 remains) / calling `Delete` on a folder where a README remains.
- Running `save_packages` on everything without looking at the list from `get_dirty_*_packages()`.
- Spending time trying to place a prop BP with `AddToSceneFromClass` / `AddToSceneFromAsset` (use Python's `spawn_actor_from_class`).

## Related
- [McpCapabilityMatrix](McpCapabilityMatrix.md)
- [McpEditableTypeMatrix](McpEditableTypeMatrix.md)
- [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)
- [CheckinBlockersAndValidation](CheckinBlockersAndValidation.md)
- [PcgAndSceneGraph](PcgAndSceneGraph.md)
