# How Unreal Python maps reflection (types, reading and writing properties, containers, making types in Python)

> Summary: The types in the `unreal` module are built at runtime from C++ reflection information. This page covers that the struct returned by `get_editor_property` is not a "copy" but **a reference to the owner's memory** (rewriting it changes the real object), writing with `set_editor_property`, and how names, strings and containers are handled. It records results confirmed in the UEFN v43.12 editor.
> Applies to: UEFN v43.12 | Confidence: Partially verified (read checks in the editor; values changed during checking were restored right away)

## Problem / Background
- **A struct returned by `get_editor_property` is not a copy on the spot.** On UEFN v43.12, taking `relative_location` of a placed actor's root component with `get_editor_property` and rewriting `.x` of the return value **changed the actor's value directly** (no notification, no transaction, no dirty; the world position is not updated). Code meant only to read rewrites the level (partially verified, v43.12).
- General material often says only "structs are passed by value, so fetch, fix and set again", and omits the reference behaviour above.

## Solution

### 1. How types and properties appear
- Unreal types appear as `unreal.<name>`. Get Blueprint classes with `unreal.load_class(None, ".../X.X_C")` and the like.
- UENUM values are upper snake case (example `unreal.ComponentMobility.MOVABLE`, `.value` = 2, `.name` = "MOVABLE"; partially verified, v43.12).
- In UEFN, some things visible from Python are **rejected for writing by the allow list** ("what not to touch" in [UefnPythonBasics](UefnPythonBasics.md)).

### 2. Name and string types
- `unreal.Name`: case-insensitive comparison (`unreal.Name('Abc') == 'abc'` is True; partially verified, v43.12).
- A `str` can be passed as a string.
- Paths: classes use `TopLevelAssetPath('/Script/Engine', 'BlueprintGeneratedClass')`, assets use `SoftObjectPath`. Do not use `object_paths` of the asset registry; use `soft_object_paths` (UEFN's `ARFilter` has no `object_paths`; partially verified, v43.12).

### 3. Reading and writing properties: use `set_editor_property`
- Use `set_editor_property` to change editor data. How it differs from attribute assignment (`obj.foo = v`), and how change notification and Undo recording behave in UEFN, are unverified.
- UEFN v43.12 (partially verified): `get_console_variable_int_value("Editor.Scripting.EnforceEditorPropertyAccess")` is 0. Unverified: we could not tell whether this console variable exists and is 0, or does not exist and 0 was returned. Do not assume that notification or Undo is recorded; read back after writing.
- Verse fields (such as @editable on a Scene Graph component) cannot be read with `get_editor_property`. Use `EntityToolset` through `toolset_registry.execute_tool` ([ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)).

### 4. Structs and containers are returned as "references to the owner"
- A struct (such as `relative_location`) fetched with `get_editor_property` comes back as a wrapper pointing at the owner's memory. **Rewriting the return value changes the owner directly** (confirmed for a struct). Whether Array / Set / Map come back by reference is Unverified (v43.12).
- What happened in UEFN (partially verified, v43.12): after `loc = comp.get_editor_property("relative_location"); loc.x = loc.x + 12345`, `comp.get_editor_property("relative_location").x` held the rewritten value. The actor's world position (`get_actor_location()`) stayed the same (no transform recomputation ran). `get_dirty_map_packages()` stayed empty (if saved, the rewritten value may persist).
- On the other hand, **a function's return value is a value (a copy)**. Rewriting the result of `actor.get_actor_location()` and the like does not change the real thing.
- Assignment between plain Python variables is also a reference: after `w = v; w.x = 9`, `v.x` is also 9 (partially verified, v43.12).
- Rules:
  - When only inspecting, take a `.copy()` before touching, or do not touch.
  - To change it, edit a copy and write it back with `set_editor_property("name", new_value)`.
  ```python
  # Fragment (`comp` is an already-obtained component)
  loc = comp.get_editor_property("relative_location").copy()
  loc.x += 100
  with unreal.ScopedEditorTransaction("Move"):
      comp.set_editor_property("relative_location", loc)
  ```
  - To move an actor, use functions such as `set_actor_location`, or `EditorActorSubsystem.set_actor_transform` (functions update the transform).

### 5. Containers
- `unreal.Array(type)`, `unreal.Set(type)`, `unreal.Map(key type, value type)`. Passing Python list / set / dict directly as an argument converts them.
- The operator quirks (`+=` stays an Array, `+=` on a Set is a TypeError, ordering comparisons are not allowed) are in the table of [UefnPythonBasics](UefnPythonBasics.md) (partially verified, v43.00).
- Element types are fixed. Putting in a different type gives a conversion error.
- Whether `append` on an Array fetched from a property changes the owner's array is Unverified (v43.12). Write back with `set_editor_property`.

### 6. Getting objects and classes
- `unreal.load_object(None, "/Path/Asset.Asset")`, `unreal.load_class(None, "/Path/BP.BP_C")`, `unreal.find_object(None, "<full path>")` (only already-loaded ones), `unreal.load_asset("/Path/Asset")`, `unreal.new_object(type, outer=None, name=None)`. All of them exist in UEFN (partially verified, v43.12).
- Python types of Blueprint classes: `unreal.get_blueprint_generated_types([".../BP.BP_C"])` (exists in UEFN).
- Fortnite-side assets in UEFN are cooked `BlueprintGeneratedClass` (`AssetData.is_cooked()` is True; partially verified, v43.12). Assets of class `Blueprint` number only 77, and almost everything appears as BPGC (section 3 of [UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)).

### 7. Delegates
- Search for delegates named `on_*` with `dir` (the `LevelEditorSubsystem` on UEFN v43.12 has `on_map_opened`, `on_pre_save_world`, and others).
- Registered ones remain until the editor closes. MCP's `execute_python` uses a new namespace per call, so unless you keep a way to remove them (a handle or a reference to the function) in a module, you get double registration. Unverified: registering to a delegate in UEFN was not tried (to avoid leaving resident things in an editor with other work in progress).

### 8. Making types in Python (`@unreal.uclass` and so on)
- UEFN v43.12: the decorators such as `uclass`, `unreal.ToolsetDefinition`, and `toolset_registry.tool_call` / `registration.Registration` **exist** (partially verified, v43.12; confirmed with `hasattr` / `dir`).
- Unverified: whether you can actually define and register a class, and whether you can make a Toolset callable from MCP (not tried, because it would leave types in an editor in use). "Making your own Toolset in Python: x (v42 era)" in [McpCapabilityMatrix](McpCapabilityMatrix.md): at least the parts exist in v43.12. Startup scripts do not run (section 3 of [UnrealPythonPluginInternals](UnrealPythonPluginInternals.md)), so even if you can make one, you must redefine it every time after opening the editor.

## Anti-patterns
- Rewriting the struct or array returned by `get_editor_property`, meaning only to read (the real object changes without notification).

## Related
- [UefnPythonBasics](UefnPythonBasics.md), [UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md), [UnrealPythonPluginInternals](UnrealPythonPluginInternals.md)
