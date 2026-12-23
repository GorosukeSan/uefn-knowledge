# Unreal Python editor automation APIs (subsystems, asset registry, AssetTools, Undo, progress, async) and pitfalls with threads / GC / saving

> Summary: The APIs mainly used to drive the editor from Python (`EditorActorSubsystem`, `EditorAssetSubsystem`, `LevelEditorSubsystem`, `AssetRegistry`, `AssetTools`, `EditorLoadingAndSavingUtils`), the replacements for the old `EditorLevelLibrary`, `ScopedEditorTransaction` / `ScopedSlowTask`, how to write long work without freezing the editor (`await asyncio.sleep(0)`, tick callbacks), and how saving and dirty work. In UEFN the cooked Fortnite assets appear as about 85,000 `BlueprintGeneratedClass` entries. For the pattern of change scripts (preview/apply, single transaction) see [PythonEditScriptPattern](PythonEditScriptPattern.md).
> Applies to: UEFN v44.10 (sections 12–13) / v44.00 (10–11) / v43.12 (1–9) | Confidence: Partially verified (1–9 are read-only checks of the v43.12 stub and editor, without making changes; 10–13 are results of running in the editor)

## Problem / Background
- `unreal.EditorLevelLibrary` / `EditorAssetLibrary` (Editor Scripting Utilities) in older material are deprecated, and UEFN's stubs mark them `deprecated:`. They work, but replacements exist.
- Python runs synchronously on the editor's game thread. Running thousands of loop iterations or heavy loading in one go leaves the editor and MCP unresponsive meanwhile.
- Saving is easy from a script. Saving without checking what is dirty also writes other people's and other work's changes.

## Solution

### 1. Getting subsystems
- For the editor: `unreal.get_editor_subsystem(unreal.EditorActorSubsystem)`. For the engine: `unreal.get_engine_subsystem(...)`. `get_world_subsystem` does not exist in UEFN v43.12 (partially verified, v43.12).
- The main ones (some of the methods confirmed with `dir` on UEFN v43.12):
  | Subsystem / library | Main use |
  |---|---|
  | `EditorActorSubsystem` | `get_all_level_actors`, `get_selected_level_actors`, `set_selected_level_actors`, `spawn_actor_from_class` / `_from_object`, `duplicate_actor(s)`, `destroy_actor(s)`, `set_actor_transform`, `replace_actors_with_class`, and delegates such as `on_new_actors_placed` |
  | `EditorAssetSubsystem` | `load_asset`, `does_asset_exist`, `list_assets`, `find_asset_data`, `duplicate_asset`, `rename_asset`, `delete_asset`, `save_asset(path, only_if_is_dirty=True)`, `save_loaded_asset(s)`, `find_package_referencers_for_asset`, `set_metadata_tag` |
  | `LevelEditorSubsystem` | `get_current_level`, `load_level`, `save_current_level`, `save_all_dirty_levels`, the viewport camera, `is_in_play_in_editor`, `on_map_opened` / `on_pre_save_world` |
  | `UnrealEditorSubsystem` | `get_editor_world`, `get_game_world`, `world_to_screen` / `screen_to_world` |
  | `EditorLoadingAndSavingUtils` | `get_dirty_map_packages` / `get_dirty_content_packages`, `is_package_dirty`, `save_packages(pkgs, only_dirty)`, `save_dirty_packages(map, content)`, `unload_packages`, `reload_packages` |
  | `AssetToolsHelpers.get_asset_tools()` | `create_asset(name, path, class, factory)`, `import_asset_tasks`, `duplicate_asset`, `rename_assets`, `export_assets` |
  | `EditorUtilityLibrary` | Content Browser selection (`get_selected_assets`, `get_selected_asset_data`, `get_current_content_browser_path`) |
- In UEFN, some things listed above are **rejected or disabled by the allow list / Validation** (changes to content outside the project, some Fortnite classes). For what MCP can do see [McpCapabilityMatrix](McpCapabilityMatrix.md); for real examples of Python filling gaps see [UefnPythonBasics](UefnPythonBasics.md).

### 2. Replacements for the deprecated `EditorLevelLibrary`
The `deprecated:` lines in UEFN v43.12 stubs (partially verified, v43.12):
| Old (EditorLevelLibrary) | New |
|---|---|
| `get_all_level_actors`, `get_selected_level_actors`, `set_selected_level_actors`, `select_nothing`, `get_actor_reference`, `get_all_level_actors_components` | `EditorActorSubsystem` |
| `get_editor_world`, `get_game_world`, `get/set_level_viewport_camera_info` | `UnrealEditorSubsystem` |
| `load_level`, `new_level`, `save_current_level`, `save_all_dirty_levels`, `pilot_level_actor`, `editor_play_simulate` | `LevelEditorSubsystem` |
| `replace_mesh_components_*`, `join/merge_static_mesh_actors` | `StaticMeshEditorSubsystem` |
- `EditorLevelLibrary.spawn_actor_from_class` has no deprecation mark in the v43.12 stubs, but `EditorActorSubsystem` has the same function, so use that.

### 3. Asset registry
```python
ar = unreal.AssetRegistryHelpers.get_asset_registry()
f = unreal.ARFilter(
    class_paths=[unreal.TopLevelAssetPath("/Script/Engine", "BlueprintGeneratedClass")],
    package_paths=["/<Proj>"], recursive_paths=True, recursive_classes=True)
for d in ar.get_assets(f):
    parent = d.get_tag_value("NativeParentClass")   # example: "/Script/CoreUObject.Class'/Script/FortniteGame.XXX'"
```
- You can search without loading (`AssetData` is metadata only; `get_asset()` is what loads). Check with `ar.is_loading_assets()` whether it is still loading just after startup.
- Fields usable on `ARFilter` from Python (UEFN v43.12): `package_names`, `package_paths`, `soft_object_paths`, `class_paths`, `class_names`, `recursive_paths`, `recursive_classes`, `recursive_classes_exclusion_set`, `include_only_on_disk_assets`. **Filtering by tag value (C++ `TagsAndValues`) is not in Python's `ARFilter`.** Fetch and then filter on the Python side with `get_tag_value` (partially verified, v43.12).
- Numbers in UEFN (partially verified, v43.12, read check):
  - `BlueprintGeneratedClass`: 63,344 by exact class match alone, 84,933 with `recursive_classes=True` (by root, `/Game` about 27,000 and cosmetic GameFeatures about 16,800). It returns in about 0.1 seconds.
  - Assets of class `Blueprint`: only 77. Fortnite assets are cooked (`AssetData.is_cooked()` is True), have no Blueprint body, and appear as BPGC.
  - The parent class can be found from the BPGC `NativeParentClass` / `ParentClass` tags (the `GeneratedClass` tag is None). When searching for props and devices, narrow by path or class first and then look at tags.
- To search by class hierarchy you can also use MCP's `ObjectToolset.SearchSubclasses` ([McpCapabilityMatrix](McpCapabilityMatrix.md)).

### 4. Undo (transactions)
```python
# fragment (`actors` is the list of actors to change; prepare it yourself)
with unreal.ScopedEditorTransaction("Apply layout") as t:
    for a in actors:
        a.set_editor_property(...)
    # to abort midway: t.cancel()
```
- One `with` is one Undo step. `cancel()` also exists in UEFN v43.12 (partially verified, v43.12).
- For the design that gathers work into a single transaction see section 5 of [PythonEditScriptPattern](PythonEditScriptPattern.md).

### 5. Progress display and cancel
```python
# fragment, unverified (v44.00; an API not confirmed to exist in UEFN). `items` is the array of elements to process
with unreal.ScopedSlowTask(len(items), "Processing...") as task:
    task.make_dialog(True)                   # can_cancel=True
    for it in items:
        if task.should_cancel():
            break
        task.enter_progress_frame(1, f"{it}")
        ...
```
- If a dialog is shown inside MCP's `execute_python` while nobody is there, no one closes it. Use dialogs only while a person is watching.

### 6. Not freezing the editor on long work
- Python runs on the game thread, and until it returns, editor rendering, input and MCP responses stop.
- In MCP's `execute_python`, put `await asyncio.sleep(0)` inside loops to return control. Rather than one heavy call, split the work into several calls.
- `time.sleep` is rejected before running in `execute_python` ([UefnPythonBasics](UefnPythonBasics.md)). To wait, use `await asyncio.sleep(seconds)`.
- For scripts a human runs with `py`:
  - `unreal.register_slate_pre_tick_callback` / `register_slate_post_tick_callback` exist in UEFN v43.12 (checked with `hasattr`). An example of advancing a little each frame is shown below, but running it in UEFN is Unverified (v43.12). For driving Tkinter this way see [PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md).
  - To wait on `toolset_registry.execute_tool`, put it on the editor's event loop with `asyncio.run_coroutine_threadsafe` ([ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)).
- Tick callbacks and delegates stay registered. They remain even for a script that stopped with an error, so save the handle and always remove it (unverified).

```python
# Fragment, unverified (not confirmed to run in UEFN; that a `handle` is returned and how `unregister_slate_post_tick_callback(handle)` behaves are not verified in UEFN)
import unreal

state = {"i": 0}
items = list(range(1000))  # things to process

def on_tick(delta_seconds):
    try:
        # advance only a little each frame
        for _ in range(20):
            if state["i"] >= len(items):
                unreal.unregister_slate_post_tick_callback(handle)
                return
            # process items[state["i"]]
            state["i"] += 1
    except Exception:
        unreal.unregister_slate_post_tick_callback(handle)   # do not leave the registration behind after an error
        raise

handle = unreal.register_slate_post_tick_callback(on_tick)
```

### 7. Threads
- What may run on another thread is pure computation that does not use `unreal`, file reads and writes, and HTTP (an MCP client outside UEFN). Receive results through a queue and return to the game thread with a tick callback or the event loop ([PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)).

### 8. GC and object lifetime
- When unloading a package, release the Python-side reference with `del asset` and then `unload_packages` ([UefnPythonBasics](UefnPythonBasics.md)).
- Manual `unreal.collect_garbage()` and `unreal.purge_object_references(obj)` also exist (they exist in UEFN). Their effect when run has not been verified, so do not call them in an editor with other work in progress.

### 9. Saving and dirty
- Look at what is dirty first: `EditorLoadingAndSavingUtils.get_dirty_map_packages()` and `get_dirty_content_packages()`. **Only when the list contains just your own changes**, `save_packages(pkgs, True)` (see "saving entity packages" in [McpCapabilityMatrix](McpCapabilityMatrix.md)).
- For a single asset, `EditorAssetSubsystem.save_asset(path, only_if_is_dirty=True)`.
- For how a change made by directly rewriting the return value of `get_editor_property` is treated, see section 4 of [UnrealPythonReflectionModel](UnrealPythonReflectionModel.md).
- Change scripts do not save (a human checks and saves; [PythonEditScriptPattern](PythonEditScriptPattern.md)). Saving in a state that cannot build drops components ([VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)).

### 10. Importing an OBJ to make a small mesh (Partially verified (v44.00 editor))
- An import (`AssetImportTask`) can create, besides the mesh, a prefab with the same name plus a trailing 1. Compare the asset list before and after importing.
- Automatic LODs can remove small parts such as eyes. Turn Nanite off with `StaticMeshEditorSubsystem` (`set_nanite_settings`) and use `remove_lods` to keep a single level.
- Importing an OBJ without UVs left an engine ensure (`UVs.IsValidIndex`) in the log. The mesh is created, but adding UVs is safer.

### 11. Saving also picks up other people's unsaved work (Partially verified (v44.00 editor))
- When several AI sessions or people share one editor, other people's items appear in the dirty list. Even a save made right after reading the list can include items added in between.
- Filter by your own package names before passing them to `save_packages`. Checking only that they belong to the same project is not enough.
- After an editor crash, unsaved changes are gone. Read back placements and setting values, not only the code.

### 12. Deleting an unsaved asset you just made (Partially verified (v44.10 editor))
- An unsaved asset made with `create_asset` or with MCP creation or import (without `bSave`) was not deleted by `EditorAssetLibrary.delete_asset(path)` (False). Getting it with `unreal.find_object(None, "<path>.<name>")` and calling `delete_loaded_asset(obj)` deleted it.
- Finally, delete the empty folder (`delete_directory`) and check the dirty list to confirm nothing is left.

```python
# fragment (replace with your own asset; deletion cannot be undone)
import unreal

path = "/MyProject/_Check/M_Temp"   # an unsaved asset made by this script
name = path.rsplit("/", 1)[1]
obj = unreal.find_object(None, f"{path}.{name}")
if obj:
    unreal.EditorAssetLibrary.delete_loaded_asset(obj)
```

### 13. Geometry Script and physics asset APIs that worked on v44.10 (Partially verified (v44.10 editor))
- **Self-overlapping UVs**: `GeometryScript_MeshRepair.find_self_overlapping_uv_islands(mesh, uv_channel)` returns the UV islands that overlap themselves, and `repair_self_overlapping_uv_islands(mesh, uv_channel, GeometryScriptUVOverlapRepairOptions)` fixes them. `method` is `SPLIT` (adds seams to separate; default) or `RECOMPUTE` (rebuilds the UVs of that part). UVs are not repacked afterwards, so repack next (per the description). One island made to overlap by planar-projecting a sphere was fixed by both methods, and detection returned 0 afterwards. Overlap between different islands is not covered.
- **Mesh health check**: `GeometryScript_MeshQueries.get_mesh_inspection_summary(mesh)` returns vertex and triangle counts, boundaries, bowties, degenerate triangles, seams per UV channel and so on in one call.
- **XAtlas**: `GeometryScriptXAtlasOptions` has `fix_winding` (default False). On a sphere neither True nor False produced overlaps (its effect was not confirmed). The UVAtlas method is `GeometryScript_EditorMeshUVs.auto_generate_uv_atlas_mesh_u_vs` (editor only).
- **Physics assets**: get `unreal.get_editor_subsystem(unreal.FortPhysicsAssetEditorSubsystem)`. The engine-side `PhysicsAssetEditorSubsystem` class exists but getting it returns None. `get_tapered_capsule_properties(pa, body, index)` reads the center, rotation, two radii and length of a tapered capsule, and `get_convex_properties` reads the vertices of a convex hull. These agreed with the per-shape counts (`get_primitive_count`). Options for `create_body` and the like are `FortPhysicsAssetCreateBodyOptions` (passing the engine-side type gives a conversion error). Creating a new one from `PhysicsAssetFactory` returned None.
- `skeletal_body_setups` of `PhysicsAsset` cannot be read from Python (it says there is no such property). Read shape information from the subsystem above.

## Anti-patterns
- Writing new code with the deprecated `EditorLevelLibrary`.
- Fetching everything from the asset registry and then loading everything with `get_asset()` (that would load 85,000 BPGCs).
- Looping thousands of items in `execute_python` without `await asyncio.sleep(0)`, or waiting with `time.sleep`.
- Running `save_dirty_packages(True, True)` without looking at the dirty list.

## Related
- [UefnPythonBasics](UefnPythonBasics.md), [UnrealPythonReflectionModel](UnrealPythonReflectionModel.md), [UnrealPythonPluginInternals](UnrealPythonPluginInternals.md), [PythonEditScriptPattern](PythonEditScriptPattern.md)
