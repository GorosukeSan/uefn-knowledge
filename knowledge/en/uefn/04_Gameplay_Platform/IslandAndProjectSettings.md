# Island settings, project settings and actual `@editable` values

> Summary: The higher-level presets to suspect when a setting has no effect, the project settings needed to use Scene Graph and similar, and the gap between an `@editable` default and the actual value in the level. Read it when a settings change is not reflected or behaviour differs from the spec. The v44.00 Skeletal Mesh setting (3509) and the entity naming rule are also here.
> Applies to: UEFN v44.00

## Problem / Background
- If the island settings' movement preset is "Current BR", individual settings such as sprint/jump stamina cost, and the class designer's movement overrides, are all ignored even if saved.
- Even if you change the code's `@editable` default, the value overridden in the level takes priority.
- Changing the name or type of an `@editable` does not carry over the values set in the editor.

## Solution

### 1. When a setting has no effect, suspect the "higher-level preset / lock" first
- For movement and stamina, set `locomotionPreset` to Custom, align the other values to the BR equivalents, and then change individual values.
- As of v44.00, Verse has no API to manipulate stamina directly (you can only receive `SprintedEvent`).
- When a device starts unintentionally, check the Trigger-type "reacts when stepped on" and `EnabledOnPhase` (Gameplay Only, etc.).
- If you use teams for different purposes, increase the number of teams in the island settings first ([Using teams as places and isolation units](TeamsAsIsolationZones.md)).

### 2. Project settings (.uefnproject / .uplugin)
- Experimental settings for using Scene Graph, custom inventory, Python and Toolsets: `sceneGraph.bIsSceneGraphSystemAllowed`, `sceneGraphExperimentalFeatures`, `inventory.bIsCustomInventoryAllowed`, `pythonExperimental.bEnablePythonForProject`, `toolsets.bEnableToolsetsForProject`.
- `EnableSceneGraph` and `EnableVerseAssetReflection` in the `.uplugin`.
- In the version-control exclusion settings, exclude Intermediate, Saved and generated files.

### 3. Read the actual `@editable` value from the level
- For checking the spec or investigating bugs, use the value in the level read through MCP or similar as the basis, not the code default. Put "confirm the production values" in the pre-publish checks.
- After changing a default, either align the values of placed instances or confirm in a live session.
- Before changing a name or type, note the old values from the asset contents and leave re-entering them as a work item.
- When you delete a field, values left in the level are ignored on load and disappear on the next save.
- A new field has no value in the level, so the default takes effect. If you make the default the safe side (disabled), you can add it without level work.
- Conversely, **the default of a new `@editable` takes effect on every existing placement** (existing placements hold no value in the saved file). Make the default the previous behaviour (0, disabled). If the requirements fix the default, investigate which placements change behaviour and note it in the report.
- On v43.10, even after changing a numeric default in code, a component placed in the level kept the earlier value saved in the editor. When you change a number, also read the level-side value through MCP and match it (and align the code default too). In v43.10 it was `EntityToolset.GetComponentProperty` / `SetComponentProperty`; in v44.00 Entity / Prefab operations moved to `EntityEditor.SceneGraphEditorSubsystem` (the individual tool names are in [05_Tooling_AIWorkflow](../05_Tooling_AIWorkflow/_Index.md)). The `@editable` of a Verse device uses `EditorToolset.ObjectToolset.SetProperties` (values is a JSON string).

### 4. Island Settings for an island that repeats waiting and play inside one round
- The default mid-game join setting, "spawn during the new round", spawns mid-game joiners at a new round. An island that repeats waiting → play → results inside one round has no new round coming, so set it to "spawn immediately".
- If auto-start is 0 (off), a public server starts after a 90-second countdown (description of the setting in the editor).
- Items to review together: no building, hide materials, kill feed off, no manual respawn, spawn pads for the maximum player count.
- Island Settings can be read and written with MCP's `ListClassicDeviceOptions` / `SetClassicDeviceOption` (`DeviceToolset` in v43.10, `CreativeDeviceTools.CreativeDeviceSubsystem` in v44.00). The path is `<level>:PersistentLevel.IslandSettings_0` (it is not found as `IslandSettings0`). Values are labels in the editor's display language.

### 5. v44.00 project settings and the naming rule
- (From the v44.00 release notes, as is the next item.) **The setting that turns Skeletal Mesh into a mesh component** (Project Settings > Verse): ON by default for newly created projects. Existing projects can turn it ON optionally, and **once ON it cannot be reverted**. When ON, the Verse name of a Skeletal Mesh asset becomes `SK_X_asset`, and code that passed `SK_X` gets 3509. Existing projects are unaffected unless they turn it ON. Before turning it ON, make "grep for places that reference Skeletal Mesh names in Verse and fix them" a work item.
- **Entity / prefab names follow Verse identifier rules** (no spaces or leading digits; `Door 01` and `1stDoor` are not allowed). Applied to newly created ones, and existing ones are migrated later. When creating new ones, use a name like `Door01` from the start.

## Anti-patterns
- Changing individual settings over and over without checking the preset.
- Judging "it works with this value" by looking at the code default.
- In an existing project, turning ON the setting that turns Skeletal Mesh into a mesh component before fixing the references (it cannot be reverted).

## Changes in v43
- The firing timing of `SprintedEvent` was fixed. Check it if you use it for dash detection.
- MCP and Python settings moved from project settings to editor settings.
- A setting that reflects asset redirectors into Verse (`Reflect UE Redirectors into Verse Manifest`) was added, and modules that hold reflected assets became visible project-wide (beware of name collisions).

## Related
- [Using teams as places and isolation units](TeamsAsIsolationZones.md)
- [API migration when updating UEFN versions](ApiVersionMigration.md)
- [Classic device and class designer settings](ClassicDeviceSettingsAndOverride.md)
