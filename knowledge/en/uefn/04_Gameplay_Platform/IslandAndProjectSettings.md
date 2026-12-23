# Island settings, project settings and actual `@editable` values

> Summary: The higher-level presets to suspect when a setting has no effect, the project settings needed to use Scene Graph and similar, and the gap between an `@editable` default and the actual value in the level. Read it when a settings change is not reflected or behaviour differs from the spec. The v44.00 Skeletal Mesh setting (3509) and the entity naming rule are also here.
> Applies to: UEFN v44.00 | Confidence: Partially verified (v44.00 items rest on the release notes; each section carries its own marker)

## Problem / Background
- If the island settings' movement preset is "Current BR", individual settings such as sprint/jump stamina cost, and the class designer's movement overrides, are all ignored even if saved.
- Even if you change the code's `@editable` default, the value overridden in the level takes priority. Temporary debug values (for example, a smaller maximum or a larger count) were left in the level.
- Changing the name or type of an `@editable` does not carry over the values set in the editor.

## Solution

### 1. When a setting has no effect, suspect the "higher-level preset / lock" first
- For movement and stamina, set `locomotionPreset` to Custom, align the other values to the BR equivalents, and then change individual values.
- As of v44.00, Verse has no API to manipulate stamina directly (you can only receive `SprintedEvent`).
- When a device starts unintentionally, check the Trigger-type "reacts when stepped on" and `EnabledOnPhase` (Gameplay Only, etc.).
- If you use teams for different purposes, increase the number of teams in the island settings first ([TeamsAsIsolationZones](TeamsAsIsolationZones.md)).

### 2. Project settings (.uefnproject / .uplugin)
- Experimental settings for using Scene Graph, custom inventory, Python and Toolsets: `sceneGraph.bIsSceneGraphSystemAllowed`, `sceneGraphExperimentalFeatures`, `inventory.bIsCustomInventoryAllowed`, `pythonExperimental.bEnablePythonForProject`, `toolsets.bEnableToolsetsForProject`.
- `EnableSceneGraph` and `EnableVerseAssetReflection` in the `.uplugin`.
- In the version-control exclusion settings, exclude Intermediate, Saved and generated files.

### 3. Read the actual `@editable` value from the level
- For checking the spec or investigating bugs, use the value in the level read through MCP or similar as the basis, not the code default. Put "confirm the production values" in the pre-publish checks.
- After changing a default, either align the values of placed instances or confirm in a live session.
- Before changing a name or type, note the old values from the asset contents and leave re-entering them as a work item (in one case, changing a single value to an array erased the values of several definitions).
- When you delete a field, values left in the level are ignored on load and disappear on the next save.
- A new field has no value in the level, so the default takes effect. If you make the default the safe side (disabled), you can add it without level work.
- Conversely, **the default of a new `@editable` takes effect on every existing placement** (Partially verified (v43.10): a search of the saved file confirmed that existing placements hold no value). Example: adding "time until damage" to an NPC attack with a default of 1.0 s delays the damage and hit sound of every NPC that used to have 0 s by 1 second. Make the default the previous behaviour (0, disabled). If the requirements fix the default, investigate which placements change behaviour and note it in the report.
- A real example (Partially verified (v43.10)): even after changing a numeric default in code, a component placed in the level kept the earlier value saved in the editor. When you change a number, also read the level-side value through MCP and match it (and align the code default too). In v43.10 it was `EntityToolset.GetComponentProperty` / `SetComponentProperty`; in v44.00 Entity / Prefab operations moved to `EntityEditor.SceneGraphEditorSubsystem` (Partially verified (v44.00); the individual tool names are in [05_Tooling_AIWorkflow](../05_Tooling_AIWorkflow/_Index.md)). The `@editable` of a Verse device uses `EditorToolset.ObjectToolset.SetProperties` (values is a JSON string).

### 4. Island Settings for an island that repeats waiting and play inside one round (Partially verified (v43.10); behaviour on a public server Unverified as of v43.10)
- If mid-game join stays at "spawn during the new round", an island with no new round coming (it repeats waiting → play → results inside one round) never spawns mid-game joiners. Set it to "spawn immediately". Unverified (a judgement from a pre-publish check; the not-spawning behaviour was not observed).
- If auto-start is 0 (off), a public server waits 90 seconds until the waiting phase appears. Unverified (a statement from the check report; not confirmed on a public server).
- Items to review together: no building, hide materials, kill feed off, no manual respawn, spawn pads for the maximum player count.
- Island Settings can be read and written with MCP's `ListClassicDeviceOptions` / `SetClassicDeviceOption` (`DeviceToolset` in v43.10, `CreativeDeviceTools.CreativeDeviceSubsystem` in v44.00; the toolset move is Partially verified (v44.00)). The path is `<level>:PersistentLevel.IslandSettings_0` (it is not found as `IslandSettings0`; confirmed on v43.10). Values are labels in the editor's display language.

### 5. v44.00 project settings and the naming rule (v44.00 release notes; not observed in a live session)
- **The setting that turns Skeletal Mesh into a mesh component** (Project Settings > Verse): ON by default for newly created projects. Existing projects can turn it ON optionally, and **once ON it cannot be reverted**. When ON, the Verse name of a Skeletal Mesh asset becomes `SK_X_asset`, and code that passed `SK_X` gets 3509. Existing projects are unaffected unless they turn it ON. Before turning it ON, make "grep for places that reference Skeletal Mesh names in Verse and fix them" a work item.
- **Entity / prefab names follow Verse identifier rules** (no spaces or leading digits; `Door 01` and `1stDoor` are not allowed). Applied to newly created ones, and existing ones are migrated later. When creating new ones, use a name like `Door01` from the start.

## Anti-patterns
- Changing individual settings over and over without checking the preset.
- Judging "it works with this value" by looking at the code default.
- In an existing project, turning ON the setting that turns Skeletal Mesh into a mesh component before fixing the references (it cannot be reverted).

## Changes in v43
- Unverified (may have changed since v43): the firing timing of `SprintedEvent` was fixed. Check it if you use it for dash detection.
- Unverified (may have changed since v43): MCP and Python settings moved from project settings to editor settings. The procedure of enabling `toolsets.bEnableToolsetsForProject` and similar per project may no longer be needed.
- Unverified (may have changed since v43): a setting that reflects asset redirectors into Verse (`Reflect UE Redirectors into Verse Manifest`) was added, and modules that hold reflected assets became visible project-wide (beware of name collisions).

## Related
- [TeamsAsIsolationZones](TeamsAsIsolationZones.md)
- [ApiVersionMigration](ApiVersionMigration.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
