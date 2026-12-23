# UEFN Python basics and constraints

> Summary: What in-UEFN Python can do, how to run it, and where it trips you up (module cache, no PySide, running through MCP with `execute_python`; on v44.00 the value of the last expression is returned and `print` goes to the Output Log). Read before writing editor automation scripts.
> Applies to: UEFN v44.00 | Confidence: Partially verified (v44.00 execution rules were checked by MCP execution; items measured on v43.x carry their version per section; "two execution modes" is from the official documentation only)

## Problem / Background
- As of v44.00 there is no UEFN-specific Python SDK and no gameplay Python. It is UE5's `unreal` module (editor automation) with UEFN's allow list / Validation constraints applied.
- Python inside UEFN worked even when MCP's `ValkyriePythonToolset.IsPythonEnabledInUEFN` was false. Concluding "Python cannot be used" from that flag was a mistake.
- Imported modules are cached until the editor closes, so fixing a shared module still runs the old definition (it produced an "unknown column" error).

## Solution

### How to run it
- Enable Python Editor Scripting in the **editor settings** (it moved from project settings in v43.00). MCP also has `ValkyriePythonToolset.EnablePythonForMainProject`, but as its description says it makes the project's Python (including startup scripts) run without confirmation, so use it only when the user clearly asks.
- When a human runs it, use `Tools > Execute Python Script`, or `py "<path>"` in the Output Log.
- **You can run in-editor Python from MCP**: `execute_python` of `editor_toolset.toolsets.python_scripting.PythonScriptingTools`. The `unreal` module is available.
  - The argument is `{"script": {"language": "Python", "content": "<source>"}}`. Keys such as `code` fail (measured on v43.x).
  - `unreal` is already imported. The bundled Python is 3.11.8 (measured on v43.00).
  - The rule is to **read `read_me` first in each conversation** (the tool description; it explains namespaces, async/await and how to combine other tools). Check `unreal` APIs with `search_symbols` / `get_symbol` before using them.
  - Execution rules on v44.00 (Partially verified (v44.00 MCP)):

    | Item | Behaviour on v44.00 |
    |---|---|
    | Result | **The value of the last expression** is returned. Strings as is, anything else as JSON |
    | `print` | Goes to the Output Log (`LogPython`). It is not in the result -> put the value you want returned in the last expression of the script |
    | `import` | Allowed only at top level (not inside functions) |
    | Synchronous waits | `time.sleep`, `subprocess.run`, `requests.get` and so on are **rejected before running** |
    | `await` | Usable at top level (return control with await for long work) |

  - Other tools can be called from inside the script with `call_tool` (from the toolset description; it chains dependent calls and narrows large results before returning them). Check the syntax with `read_me` (description only).
  - Examples (v43.x): turn `r.EyeAdaptationQuality` to 0 only while capturing and restore it ([TransparentIconCapture](TransparentIconCapture.md)), and replace a prefab's parent with `unreal.BlueprintEditorLibrary.reparent_blueprint` ([McpCapabilityMatrix](McpCapabilityMatrix.md)).
  - A small wrapper that sends a local file for execution (just reads the file, puts it in `content` and calls) makes long scripts easier to run.
- As of v44.00, UEFN's bundled Python has no PySide. Tkinter is usable (with the approach in [PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)).

### Frequently used APIs
- For mechanics, type correspondence and editing API details see [UnrealPythonPluginInternals](UnrealPythonPluginInternals.md) (startup, sys.path, the `execute_python` check), [UnrealPythonReflectionModel](UnrealPythonReflectionModel.md) (a struct returned by `get_editor_property` is a reference to its owner; rewriting it changes the real thing), and [UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md) (subsystems, asset registry, saving).
- `unreal.EditorActorSubsystem.get_all_level_actors()` (handle Preview/PIE actors by excluding them)
- `get/set_actor_label`, `get/set_folder_path`, `get/set_editor_property`
- `unreal.ScopedEditorTransaction` (makes it undoable), `unreal.ScopedSlowTask` (progress; Unverified (v44.00): not confirmed to exist in UEFN), `unreal.log*`
- Check real APIs against the actual thing with `dir(unreal)` and similar.
- Examples where Python filled in what MCP could not reach (Partially verified (v43.00 editor)):
  - Placing a Fortnite prop BP: `unreal.get_editor_subsystem(unreal.EditorActorSubsystem).spawn_actor_from_class(unreal.load_class(None, "<BP path>_C"), unreal.Vector(...), unreal.Rotator(...))` (MCP `AddToSceneFromClass` is rejected; [McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)).
  - Asset-reference options of built-in devices: `actor.set_editor_property("sequence", level_sequence)` (the Sequence of a cinematic sequence; it cannot be chosen with `SetClassicDeviceOption`).
  - Creating a level sequence: `unreal.AssetToolsHelpers.get_asset_tools().create_asset(name, folder, unreal.LevelSequence, unreal.LevelSequenceFactoryNew())` -> `seq.set_playback_end_seconds(seconds)` ([SequencerAndAnimationPython](SequencerAndAnimationPython.md)).
- Verse fields cannot be read with `get_editor_property` -> read them through tools. On v44.00, pass the `Script` sub-object of the component or device to `ObjectToolset.ListProperties / GetProperties` (description only; [ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)).
- Container operations (Partially verified (v43.00 editor)):

  | Expression | Result on v43.00 |
  |---|---|
  | `a += [...]` on `unreal.Array` | Stays an Array (not None) |
  | `s \|= {...}` on `unreal.Set` | Works |
  | `s += ...` on `unreal.Set` | TypeError (unsupported operand). Use `\|=` or `add()` |
  | Ordering comparisons such as `>=` on `unreal.Array` | Exception "Only == and != comparison is supported". Convert with `list(a)` before comparing |
  - Up to v42, `+=` returned None, so a workaround rewriting to `a = a + [...]` was needed. It is not needed on v43.00. Code that used `+=` on a Set raises TypeError, so change it to `|=`.

### Quirks when writing Python to pass through MCP
- Calling an MCP tool with no arguments can return its schema, so you can check the required arguments (confirmed on v43.10).
- Loading another file with `exec(compile(...))` gave `'await' outside function` (v43.x). Embed the file's contents directly in `script.content`.
- Line endings of scripts passed to MCP must be LF (CRLF failed; v43.x).
- After an error, read back what was applied before retrying.
- When Verse-only reflection (`push`) is unavailable after BuildAll, rebuild the session with `StopSession` -> `StartSession`. On v44.00 the build is `SolarisEditor.VerseSourceEditorSubsystem.BuildAll` ([VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)).
- Up to v43.x, multiple tool calls were bundled with `ProgrammaticToolset.execute_tool_script` (a sandbox). `unreal` could not be imported, the only allowed modules were `time` / `json` / `math` / `re` / `copy` / `datetime`, and `async def run()` had to return a dict. This tool is not in the v44.00 list.

### Replacing an asset the editor has open (Partially verified (v43.10 editor))
- A `.uasset` the editor has loaded cannot be overwritten by file copy ("Device or resource busy"). Detach the package, copy, and reload.
```python
# fragment (`src_uasset` / `dst_uasset` are the source and destination file paths)
import unreal, shutil
asset = unreal.load_asset("/<Proj>/<Folder>/SM_X")
pkg = asset.get_package()
del asset
unreal.EditorLoadingAndSavingUtils.unload_packages([pkg])
shutil.copyfile(src_uasset, dst_uasset)   # for extracting an old version see section 14 of RevisionControlLoreNotes
```

### Counting the classes of all objects in the project (Partially verified (v43.10 editor))
- Counting class names of objects whose path is under the project with `unreal.ObjectIterator()` picks up not only components attached to entities but also Verse instances nested inside `@editable`. Comparing counts before and after a deletion reveals what is missing (section 5 of [AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md)).
```python
import unreal, collections
# Fragment (`VERSE_PREFIX` is the prefix string described in the comment below; output the counted `cnt` in the caller)
cnt = collections.Counter()
for o in unreal.ObjectIterator():
    try:
        p = unreal.SystemLibrary.get_path_name(o)
    except Exception:
        continue
    if p.startswith("/<Proj>/"):
        cn = o.get_class().get_name()
        if cn.startswith(VERSE_PREFIX):   # prefix of Verse class names, "<Verse folder name>-". Print one real one to confirm
            cnt[cn] += 1
```

### What not to touch
- Properties not shown in Details, changes outside the allow list, and changes to content outside the project (causes of Validation failure).
- Do not edit `.uasset` or external actors directly as files.

### Countering the module cache
In the entry script, remove your own modules in the same folder from `sys.modules` before importing. Also add the script's directory to `sys.path`.
```python
# fragment (`my_common` and the like are examples of your own modules, not defined on this page)
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)
if __name__ == "__main__":
    for m in ("my_client", "my_gui", "my_common"):
        sys.modules.pop(m, None)
    import my_common
    my_common.main()
```

### Leave results in a form the AI can read
- Output results to the Output Log with a fixed prefix and also write them to txt / JSON. The AI reads that file and decides the next step.

### The two execution modes in the official documentation (Official docs)
The official documentation (https://dev.epicgames.com/documentation/fortnite/python-scripting-with-uefn-mcp) splits Python over MCP into "programmatic scripting" and "Execute Python", both marked Beta.

| Mode | Safety and speed | Editor while running | Suited amount |
|---|---|---|---|
| programmatic | Safe because changes go only through tools. Slow | Usable | A few to about 50. When you cannot wait |
| Execute Python | No safety checks. Fast | Frozen until it finishes | Hundreds of operations or more. Operations no tool covers |

- Rules of programmatic: `unreal` is not available and only json, math, datetime, copy, re and time can be imported. Define `async def run():` and return a dictionary. Wait with `await sleep(seconds)` (up to 10 seconds per call). Get the exact rules with `get_execution_environment`.
- Execute Python: call `read_me` first. Waiting or blocking calls are refused. Content made with Python has not passed the publishing-rule checks, so validate before publishing.
- Disputed: the page assumes `ProgrammaticToolset` and `get_execution_environment` exist, but neither is in the v44.00 MCP list (several tools are combined with `call_tool` inside `execute_python`). Check with `list_toolsets` before relying on them.
- Prerequisites: turn on Enable Project Python Scripts in Project Settings. Opening the project asks for permission to use Python (changeable under Python in the Tools menu). Make sure you can roll back (Lore, for example) before large changes.
- Rough figures for placing 1000 cubes: one tool call each about 200 s, programmatic about 25 s, Execute Python about 5–14 s. Depends on version, PC and level.
- Usage: try 10 first. Keep the request narrow. Do not change properties that the UEFN UI cannot change (it fails validation and cannot be published). Do not change content outside the project. Retest after every UEFN update.
- The coordinate conversion `luf` in the Execute Python namespace is undocumented and may change between versions. Check converted positions in the level.

## Anti-patterns
- Judging whether Python is available from MCP's flag alone.
- After fixing a shared module, puzzling over "it doesn't get fixed" without restarting the editor or clearing the cache.
- Writing a GUI that assumes PySide.

## Related
- [PythonEditScriptPattern](PythonEditScriptPattern.md), [PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md), [UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md), [McpCapabilityMatrix](McpCapabilityMatrix.md)
