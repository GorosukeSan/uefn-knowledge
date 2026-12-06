# Verifying MCP writes (read-back, delayed re-read, save check)

> Summary: After changing a level or asset through MCP, treat "read back immediately -> read back again after 1.5-2 seconds -> save -> confirm the save" as one set. It prevents checkout reverts, loss of unsaved changes, and mistaking an unloaded null for "unset".
> Applies to: UEFN v43.12 | Confidence: Partially verified (each section carries its own marker; observed in the editor, builds and on devices)

## Problem / Background
- `SetComponentProperty` and similar can return success without the value being stored.
- If someone else has the destination package checked out (locked), the editor reverts the write a little later (up to about 1.5 seconds) with `Undo Set Property` / `Undo Create Entity` and stops at a dialog. MCP does not respond meanwhile. The revert happens after the first read-back.
- Unsaved changes are lost by reloading the level, restarting, or syncing (in one case many device references went back to null at once).
- An unloaded asset reference reads as null. There is a case where it was mistaken for "unset", filled with a guess, and the opposite value was written.
- Writing the same value can be judged "no change" and not saved.

## Solution

### 1. Read twice: right after writing and after a delay
```python
import time

def write_and_verify(set_fn, get_fn, expected):
    set_fn(expected)
    if get_fn() != expected:
        raise RuntimeError("write failed")
    time.sleep(1.5)
    if get_fn() != expected:
        raise RuntimeError("reverted: someone may have it checked out. Close the dialog and check")
```
- This code is for an MCP client outside UEFN (ordinary Python). Synchronous waits such as `time.sleep` are rejected before execution inside `execute_python`, so do not use them there ([PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)).
- Note that a revert cannot be told apart when writing the same value. Also check whether the log shows "cannot check out" or "Undo ...".

### 2. Load before reading
- Read asset references after `AssetTools.load_asset` (or after loading the dependencies from `get_dependencies`). Do not judge null as "unset".

### 3. Check dirty before starting
- Look at `is_dirty` of the target asset and level. If true, it holds the user's unsaved changes -> have them save first (or save first together with those changes). This prevents getting caught up in or losing them.
- Before touching UMG through MCP, confirm `is_dirty=false` and move the `.uasset` to a folder outside revision control.

### 4. Saving and confirming it
- Save external actors one by one with `SceneTools.save_actor`, and assets with `save_assets`.
- Things to check: the `.uasset` modification time, `Saving Package` in the log, no AssetCheck errors on save, and `is_dirty` false. With OFPA (external actors) it is normal for the level's main package not to become dirty.
- For a new external actor, `save_assets` fails with "Asset does not exist" -> have it saved in the editor.
- **The package of a Verse entity placed in the level** (`Content/<Proj>/<entity name>.uasset`) cannot be saved with `AssetToolset.SaveAsset` on v43.00 ("Asset does not exist") or `LevelToolset.SaveActor` ("not valid Actor") (partially verified, v43.00). Running the following in in-editor Python (`PythonScriptingTools.execute_python`, argument `script: {"language": "Python", "content": ...}`) saves it without dirtying the level itself:
  ```python
  # fragment (`entity_paths` is the array of paths of the entities to save)
  import unreal
  pkgs = [unreal.find_object(None, path).get_outermost() for path in entity_paths]   # path is /Proj/Map.Map:PersistentLevel.LevelEntity.LevelEntity.<entity name>
  unreal.EditorLoadingAndSavingUtils.save_packages([p for p in pkgs if p.get_name() != "/Proj/Map"], False)
  ```
  `BaseEntity` has no `get_external_package`. Confirm the save by the file's modification time.
- When "no change" prevents saving, rewrite a different property with the same value so it counts as a change, then save.
- **Save only the target packages** (partially verified, v43.10): from `EditorLoadingAndSavingUtils.get_dirty_map_packages()` / `get_dirty_content_packages()`, drop things like a debug receiver entity that only changes at runtime, then `save_packages(pkgs, True)`.

```python
import unreal

# Save dirty packages, excluding ones you do not want saved (such as a debug receiver that only changes at runtime)
dirty = list(unreal.EditorLoadingAndSavingUtils.get_dirty_map_packages()) + \
        list(unreal.EditorLoadingAndSavingUtils.get_dirty_content_packages())
exclude_names = {"/Proj/MyDebugEntity"}  # replace with your own exclusions
to_save = [p for p in dirty if p.get_name() not in exclude_names]
unreal.EditorLoadingAndSavingUtils.save_packages(to_save, True)
```

- An MCP change can fail to set the dirty flag and leave the "unsaved list" empty. Confirm whether it was written to disk from the revision-control status check or the file history (here it was in an auto-backup revision).
- If you did not save, write "unsaved / saved / read back" in the work record and leave saving the level as a human task.

### 5. Full cross-check of placements
- After placing, read back the Transform, setting values and reference wiring for all items, and finish only after confirming 0 mismatches. Verify coordinates through another route too, such as `SceneTools.trace_world` or a capture ([VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)).

### 6. Check references before deleting
- `AssetTools.delete` on an asset that still has referencers stops at a modal. Order: save all -> `get_referencers` is empty -> delete.

### 7. Do not use the editor's UNDO to revert in bulk (partially verified, v43.10)
- Reverting values changed for investigation in bulk with `TRANSACTION UNDO` shifted the undo position and set physics to False on many unrelated props. Since it was before saving, the dirty flag was cleared and the packages were reloaded to restore them.
- To revert in bulk, record the values before changing and write them back, or reopen the level without saving.
- Unsaved changes of a stopped agent were sometimes saved without anyone noticing. After stopping work, check the unsaved list and what has been saved before cleaning up.

### 8. Cases where "saved" or "written" returned success but was not reflected (partially verified, v43.10-v43.12)
- **A bulk change from Python may not set the dirty flag and may not be saved.** Meaning to change many assets, some existing ones were not flagged and not saved (the saved count was lower than the changed count), and they reverted when reopened. Niagara `SetEmitterData` also does not set the modified flag (call `modify()` from Python before saving). Always cross-check saved count = changed count and check file modification times.
- **A failed write also dirties the package.** Before BuildAll, confirm the unsaved list is empty (a save dialog stops MCP). After rebuilding Verse, saved parts of a locked entity may become unsaved with a warning about "an instance of an old class that no longer exists". If it stops, restart UEFN without saving (the startup compile auto-saves unsaved items in this workflow). If `Rollback failed` appears in the log, restart instead of stacking more BuildAll.
- **If a prefab's save is read-only (someone else's lock), changes silently revert.** Replacing several prefabs left some back in their original form. MCP's save returned success; the cause was the file's checkout state. Always re-read after saving (do not rely on the success response). Re-running after the lock was released saved them.
- A dropped MCP connection once made only writes fail and omitted added parts. After writing, read back the number and values of parts and compare.
- Do not write to assets locked by someone else. Note the changes in the record (a waiting-for-lock section), and after the lock is released and the state is confirmed clean, proceed in the order write -> read back -> save.
- When a script inserts runtime keys (frames, ticks), read back and compare the numbers before saving ([SequencerAndAnimationPython](SequencerAndAnimationPython.md)).
- Repeating heavy work in one editor session (many captures, repeated material rebuilds, ...) crashed with `D3D12BindlessDescriptors.cpp: Hit D3D12 device limits on descriptors` (reproduced twice). Restart the editor midway.

## Anti-patterns
- Reporting done on the "success" return value alone.
- Reading back only once right after writing.
- Ending work unsaved without writing that in the record.
- Running BuildAll or changes while the user has unsaved changes.

## Related
- [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md), [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md), [VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)
