# UEFN's Python environment (sys.path, startup scripts, ways to pass code, stubs, what the unreal module has)

> Summary: What in-editor Python in UEFN puts on `sys.path`, whether it reads the project's `Content/Python` and `init_unreal.py`, which routes (the `py` command, MCP's `execute_python`) receive code, and how to look up API names (query the huge stub with MCP's search tools), based on read checks in the UEFN editor. The project's `Content/Python` is not on `sys.path`, so you cannot plan on an `init_unreal.py` running at startup. For basic usage see [UefnPythonBasics](UefnPythonBasics.md), for type correspondence [UnrealPythonReflectionModel](UnrealPythonReflectionModel.md), and for editing APIs [UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md).
> Applies to: UEFN v43.12 (stub writing and version comparison in section 6: v44.10) | Confidence: Partially verified (read-only checks in the editor; we did not place a startup script and restart to confirm)

## Problem / Background
- What general Unreal material says, "put it in the project's `Content/Python/init_unreal.py` and it runs at startup" and "`py` can run anything", does not hold as is in UEFN.
- The `unreal` module is built from C++ reflection **at runtime**. The stub for IDEs is a separately generated file; UEFN's stub is about 2,790,000 lines and about 150 MB, not something to open and read by hand.
- MCP's `execute_python` is not just "pass a string to in-editor Python"; it is an executor that adds top-level `await`, the coordinate helper `luf`, a check for blocking calls, and more. It is not the same as a plain `py`.

## Solution

### 1. UEFN's Python environment (partially verified, v43.12)
- The bundled Python is 3.11.8.
- `unreal.PythonScriptPluginSettings` / `PythonScriptPluginUserSettings` are not visible from Python (`hasattr` is False). You cannot read the settings from Python to decide things.
- The console variables were `Engine.Python.IsPythonInRestrictiveMode` = 1, `Engine.Python.IsPythonLifeCycleDynamic` = 0 and `Engine.Python.IsEnabledByDefault` = 1.

### 2. What goes on sys.path (partially verified, v43.12)
- `sys.path` held only the bundled Python's standard library and the engine plugins' `Content/Python` (PythonScriptPlugin, ToolsetRegistry, EditorToolset, AnimationAssistantToolset, MetaSoundToolset, GeometryToolset). **Neither the project's `Content/Python` nor the user folder's `Python` is on it.**
- To import your own modules, add to `sys.path` yourself (the module-cache countermeasure in [UefnPythonBasics](UefnPythonBasics.md)).

### 3. Startup scripts
- Since the project's folder is not on `sys.path` (2 above), plan on the basis that **an `init_unreal.py` placed in the project does not run at startup**. Unverified: we did not actually place one and restart (we could not restart an editor with other work in progress).
- To make something run automatically at startup, in UEFN run it every time by a human action or a call from MCP.

### 4. Ways to pass code
| Route | UEFN |
|---|---|
| `py <code or file.py args>` in the Output Log / console | Works ([UefnPythonBasics](UefnPythonBasics.md)) |
| `unreal.PythonScriptLibrary` (`execute_python_command`, `execute_python_command_ex`, `add_additional_path`, ...) | Exists (partially verified, v43.12; confirmed with `dir`) |
| MCP `PythonScriptingTools.execute_python` | The main route (partially verified, v43.00-v43.12) |
- The command-line `-ExecutePythonScript` and remote execution are not used, because the worker does not control UEFN's launch and the settings are not visible from Python (not tried). Use MCP's `execute_python`.

### 5. What MCP's `execute_python` adds
Based on the body of `read_me` (obtained on UEFN v43.12) and checks in the UEFN editor.
- It runs in a **fresh namespace** on every call. `unreal` is already imported and `asyncio` is usable. There is no sandbox (`read_me`: "full interpreter access and no sandbox"). Variables defined in a previous call do not remain (modules that were imported remain in `sys.modules`).
- **You can write `await` at top level.** In long work, put `await asyncio.sleep(0)` inside loops to return control to the editor (if you do not, the editor stops meanwhile). Keep each call short and split big work across calls (an instruction from `read_me`).
- Other Toolsets: `import toolset_registry` -> `await toolset_registry.execute_tool("<full Toolset name>", "<Tool name>", {argument dict})`. The return value is a dict and the value is in `returnValue` (`read_me`).
- When the editor shows LUF, `luf` is in the namespace. `unreal.Vector` / `Rotator` / `Transform` **always stay in the engine's FRU (forward, right, up)**, with no automatic conversion. Convert coordinates shown to people or matched with Verse using `luf.vector_from_luf(left, up, forward)`, `luf.vector_as_luf(v)` (return value x=Left, y=Up, z=Forward), `luf.rotator_from_luf(...)` and `luf.rotator_as_luf(r)`. For scale use `is_scale=True` (do not flip signs). partially verified, v43.12; confirmed `luf` is in the namespace.
- It checks the code before running and **rejects without running a single line** if it contains any of the following (partially verified, v43.12):
  - Imports not at top level (not only inside functions: an import inside `try:` was also rejected with "imports must be at the top level of the script"), and `from x import *`.
  - `time.sleep` (even on a line that is never run, inside `if False:`, it was rejected with "Rejected: line 3, 'time.sleep(...)' blocks ..."). On v44.00, `subprocess.run`, `requests.get` and the like were also rejected before running ([UefnPythonBasics](UefnPythonBasics.md)). Use `await asyncio.sleep(...)` and `await toolset_registry.execute_tool(...)` instead.
- **The value of the last expression** of the script becomes the return value (`x = 40` / `x + 2` gives `"42"`; partially verified, v43.12). It is returned together with `print` output.
- `ProgrammaticToolset.execute_tool_script` is a different thing: a sandbox that cannot import `unreal` ([UefnPythonBasics](UefnPythonBasics.md)).

### 6. The stub (unreal.py) and how to find APIs
- A stub existed in UEFN (about 2,790,000 lines, about 150 MB; partially verified, v43.12). `unreal.is_stub_file_current()` was False (it was not rewritten in this session). `generate_stub_file` exists but was not called because it is a heavy write.
- `generate_stub_file()` **schedules the write and returns immediately** (description: check completion with `is_stub_file_current()`). Right after the call the file's timestamp had not changed; it was rewritten a little later (Partially verified (v44.10 editor)). The v44.10 stub is about 164 MB.
- **Rewriting the stub does not keep the previous version.** To compare APIs between versions, build and save a "class name → member names" index before rewriting. From v43.00 to v44.10, 2,522 classes were added and 318 removed (v44.10 has about 44,700 classes and 177,000 members). Stub members can be extracted from the `def name(` and `name: type` lines.
- To search, use the read tools of MCP's `PythonScriptingTools` (partially verified, v43.12):
  - `search_symbols {pattern: "<regex>", names_only?: bool, max_results?: int}` ... find definition lines of classes, functions and properties (the argument name is `pattern`; `query` errors).
  - `get_symbol {name: "<class name etc.>"}` ... returns the definition with method lists per base class.
  - `grep_stubs {pattern: "..."}` ... line grep over the whole stub (handy for checking `deprecated:`).
  - `read_me` ... how to use `execute_python` (5 above).
- The stub's `deprecated:` lines are the same information source as Python-side warnings. They list replacements for old APIs (such as `EditorLevelLibrary`) (section 2 of [UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)).
- **In UEFN, treat the stub as authoritative over generic public Unreal Python documentation.**

### 7. What the unreal module has and does not have (partially verified, v43.12; confirmed with `hasattr`)
- Not in v43.12's `unreal`: `Object.edit_property` / `modify_property`, `unreal.LegacyPropertyAccess`, `unreal.PropertyBag`, `unreal.VersePath`, `unreal.get_world_subsystem`.
- Present: `uclass` / `ustruct` / `uenum` / `ufunction` / `uproperty` / `uvalue`, `register_slate_pre/post_tick_callback`, `register_ticker_callback`, `register_python_shutdown_callback`, `ObjectIterator` / `ClassIterator` / `TypeIterator`, `InstancedStruct`, `AsyncFunctionResult`, `get_blueprint_generated_types`, `get_type_from_property`, `collect_garbage`, `purge_object_references`, `ToolsetRegistry`.
- **Always confirm in the stub** that an API from outside material exists before using it.

## Anti-patterns
- Placing the project's `Content/Python/init_unreal.py` as general Unreal material says and building on the assumption that it runs at startup.
- Looping thousands of items in `execute_python` without `await asyncio.sleep(0)`.
- Putting LUF values straight into `unreal.Vector` (without converting to FRU).
- Using an API after looking only at public documentation, without confirming its existence in the stub.

## Related
- [UefnPythonBasics](UefnPythonBasics.md), [UnrealPythonReflectionModel](UnrealPythonReflectionModel.md), [UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)
