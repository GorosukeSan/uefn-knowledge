# MCP tool read/write behaviours that are easy to misread (additions for v43.00-v43.12)

> Summary: Quirks and workarounds: asset-registry tools returning 0 results, `GetProperties` failing as a whole because of one unreadable property, classic device settings being a pair of "value" and "`<name>_Override`", dead event bindings that `RemoveEventBinding` cannot delete, components marked `abstract` that cannot be removed, and more. Supplements the tables in [McpCapabilityMatrix](McpCapabilityMatrix.md).
> Applies to: UEFN v44.10 (part of section 10; sections 1–9 up to v43.12) | Confidence: Partially verified (marked per section; observed in the editor and in live sessions)

## Problem / Background
An MCP response can say "success" while the thing is not visible, not written, or has side effects. Verify the call's success separately from the value you read back ([McpWriteVerification](McpWriteVerification.md)).

## Solution

### 1. Asset-registry reads are unreliable on v43.00 (partially verified, v43.00)
- `AssetToolset.GetReferencers`: does not count level placements (`__ExternalActors__`) as referencers (0 results for a mesh placed many times; v42.40 returned counts). References from Verse are not in the registry either, and textures in use come back empty. **0 results does not mean unused.** Full-text search `.uasset` / `.umap` / `.verse` by name, or use the AssetRegistry from UEFN Python.
- `TextureToolset.GetSize`: returns the loaded size (32x32 if not loaded). Read the asset tag `Dimensions`. For duplicate candidates use the tag `FileMD5`.
- `IsNaniteMesh`: true even for meshes with Nanite turned off.
- A type filter of SkeletalMesh in `FindAssets` is rejected by the class filter -> list all assets and select with `GetAssetClass` (fast even at the scale of a thousand assets).
- `AssetRegistry.get_asset_by_object_path` stopped accepting `SoftObjectPath` on v43.00 -> use `EditorAssetLibrary.find_asset_data` (string).
- Became available on v43.00: `StaticMeshToolset.GenerateLods` / `SetQualityLevelMinLod` / `GetQualityLevelMinLod`, `AssetToolset.ValidateAssets` / `Delete` / `ReloadAsset`, `InsightsToolset.MemorySnapshotToolset`, and `AddEventBinding` to create trigger -> device connections.

### 2. Quirks of `ObjectToolset.GetProperties`
- **Asking for even one unreadable property fails the whole call** (`bAllowCullDistanceVolume`, a light's `castDynamicShadows`, `visibilityBasedAnimTickOption`, ...). If it fails, read items one at a time and keep only those that can be read.
- **Paths cannot cross references** (`paths do not cross object references`). `behavior.GuaranteedDropItems` or `BodySetup.DefaultInstance.CollisionProfileName` cannot be read in one call. First get the reference (such as `["BodySetup"]`), then use the returned object as `instance` (example: `DefaultInstance.CollisionProfileName` on `<Asset>:BodySetup_0`). For nesting you still cannot follow, walk it in in-editor Python.
- Using a sub-object under a component as refPath can give `not valid Object/BaseComponent`.

### 3. Classic device settings are a pair: "value" and "`<name>_Override`" (Verified (v43.10))
- Strictly, the value is used only when the separate bool `<name>_Override` is true. Writing only the value with Python `set_editor_property` has no effect (the value is stored while Override stays false). `DeviceToolset.SetClassicDeviceOption` handles both.
- `ListClassicDeviceOptions` returns **empty** when Override is false even if a value is stored. Comparing the two routes, saved data (T3D) and MCP, exposes the mismatch. Read back with `ListClassicDeviceOptions` (reading `bAllowItemDrop_Override` directly with `GetProperties` fails).
- **Writing a setting can change other fields as a side effect.** Writing the start-up setting of a gravity-changing zone device changed another field's value by orders of magnitude. Record all fields before writing, compare all fields right after writing and after saving, and revert unintended changes. Check field names against the list before passing them (a wrong name makes the read fail too).
- For devices whose settings depend on other settings, change the dependency option first or the change is not accepted.
- Compare with the default value before declaring a "problem" (a default value was once misread as an unused value).

### 4. Dead event bindings are not removed by `RemoveEventBinding`
- Bindings whose source device no longer exists (deleted) or whose event name is `None` could not be deleted with `RemoveEventBinding`.
- Bindings are stored in the destination actor's `CachedGameplayEventBindings` and appear in memory as `EventSubscriptions` on the destination's function property (for example `trigger`). **After confirming it contains only what you want to remove**, empty that property to detach, then re-enumerate all devices and confirm 0 remain.

### 5. Placing components
- **A component marked `abstract` cannot be removed from an entity via MCP** (`The component class ... is abstract`). When changing the design to make a base `<abstract>` and split into derived classes, fix the placements first (recreate the entity, rewrite references, read back, and check that the umap is not dirtied). Deciding the design before placing is cheaper.
- When placing, the component class name has the form `/<project>/_Verse.VerseCode-<Module>-<class name>`. A short name fails with `no component class ...` (search with `nameFilter` of `ListComponentClasses`).
- Device-typed `@editable` references are written to the sub-object's `savedActor` (section 5 of [McpEditableTypeMatrix](McpEditableTypeMatrix.md)).
- In a project with experimental features turned off, `RemoveComponent` of the relevant component is rejected with `excluded by the project's class filter`. Remove it with editor Python, `ApplyPrefabEdits`, and save the placement target ([ExperimentalApiRemovalProcedure](ExperimentalApiRemovalProcedure.md)).
- The type of a plain entity is `/EntityFramework/_Verse/VNI/Entity.entity` (`BaseEntity` is blocked by the class filter).
- To specify a class for a new tag as a device's InternalTag, first add the class in Verse and build (before that: `not valid Class`).

### 6. What cannot be written or read (additions; add to the list of things to ask a human)
Items missing from [McpCapabilityMatrix](McpCapabilityMatrix.md) or whose result changed.
| Target | Status | Notes |
|---|---|---|
| Name and description of `description_component` (`message` type; internal name `__verse_0x…_DefaultText`) | x cannot read or write (same on v43.00, v43.10, v43.12) | `SetComponentProperty` gives `is not a valid object path`, `ObjectToolset.SetProperties` gives `not marked for Blueprint or editor access`, and Python `get_editor_property` says `protected`. **Even a failed write dirties the package**, and BuildAll then shows a save dialog and MCP stops. Save again with `EditorLoadingAndSavingUtils.save_packages` (only the binary layout and hash change, so you may leave it out of the check-in and revert). The value can only be read from strings in the saved `.uasset`. Writing is manual work in the editor |
| Elements of an array `@editable` of Verse classes | x (as of v43.12) | Adding a class-typed element is rejected with `not valid VerseCode-...-id_reference`. Hold the array in a component on a child entity (`[]entity` can be written) |
| Elements of a device array | x (as of v43.12) | `is not valid <device type>` |
| Writing an array that changes elements while reducing its size | x | `ArrayRemove: elements changed alongside the size change`. Set it to `[]` first and then refill |
| References to default rarities (Common, ...) | x (as of v43.12) | `refused by the project's asset reference policy` |
| The texture field of a Verse component | x (as of v43.12) | To swap, replace only the contents of the asset at the same path and name (replacing a localized texture works the same way) |
| Time of Sequencer Gameplay Event keys, `Can Blend` of a Cut, "which value" of a Niagara value track | x | Neither Python nor the Sequencer tool can read or write them. Read the time from the name table in the `.uasset` and the EventChannel time (800 ticks = 1 frame). List them as requests to a human from the start |
| `navigation` of a UMG button (pad navigation targets) | x | Not in `ListProperties`, and `GetProperties` says `could not be read` |
| Verse Tag Markup of an actor | o (v43.10) | For a classic device without `VerseTagMarkup`, add it with `ActorToolset.AddComponent` (`/Script/VerseTags.VerseTagMarkupComponent`), then write with `ObjectToolset.SetProperties` in the order empty list -> full list (reproduced over several attempts). On v43.00 it was "class cannot be resolved, cannot be added" (not isolated whether it is a version or a procedure difference) |
| Tags of an entity's `tag_component` | x (as of v43.12) | Work around it by having the component call `AddTag` on itself in `OnBeginSimulation` (the receiving component registers itself) |
| Changing an enum | x (as of v43.12) | Use inheritance (derived components) to separate them |
| The internal flag of `Material` meaning "masked but may be treated as opaque" | x cannot read or write (inference) | In a case where changing Opaque -> Masked from Python left `get_blend_mode` at Opaque. Unverified: expected to be recomputed if you change the blend mode in the material editor and back, then apply and save |

### 7. Importing and renaming assets
- `SoundWaveToolset.ImportFile` / `import_asset` (MCP) cannot overwrite an existing asset (`already exists`). Import under another name such as `_Loud` without changing the original, and re-point references. Check the length and channel count after importing. Texture import (`TextureToolset.ImportFile`) could replace by the same name. Python `AssetImportTask` with `replace_existing` replaced while keeping references.
- `rename_assets` (batch rename) can leave **references whose redirectors are not re-pointed**. In a case where a level gimmick (external actor) was not re-pointed when the redirector was deleted, the content already pointed to the new name, so saving that external actor and deleting the redirector again solved it. A mechanical prefix replacement can create duplicates (adding `SE_` to a name that already starts with `SE_` gives `SE_SE_...`), so check beforehand. Before renaming, check the full list of locks and for unsaved packages.
- Raising a `SoundWave`'s `Volume` before import did not change how it sounds (the source was near 0 dBFS and hit the final limiter). Change loudness by processing the WAV itself with gain + limiter and swapping it in.

### 8. How MCP stops depending on the situation
- During off-screen overhead capture in the editor, shader compilation stalled the game thread for a long time (minutes), and MCP kept returning `Request timed out` / `Server unavailable`. It recovered after waiting for log frames to advance. After recovery, re-read the edited content.
- While a "cannot play", "validation failed" or "not responding" dialog is up, MCP is unreachable (a human closes the dialog; safety rule 7 in [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)).
- After a large number of prefab and asset edits, BuildAll produced a large number of 3580 errors in `*.assets.verse` (auto-generated digests) with `Rollback failed` in the log. Repeating gave the same result, so it was resolved by stopping editor operations and **restarting** (what had been made remained). If the same error reproduces 3 times, do not repeat; read the log and ask for a restart. A setup where a folder and an asset share a name may have been the trigger (unverified; if it does not clear, suspect a rename).
- Each material recompile can mix in unrelated animation BP warnings in the log and no result comes back. Call one at a time and check progress by reading back.
- When MCP could not connect, diagnostics from the editor log (`VerseBuild: Error` lines in `Saved/Logs/`) let us fix all of them. When Verse output comes back as JSON (an entries array), parse it instead of grepping lines.
- When the MCP connection drops, only write calls may fail. After writing, read back the number and values of parts and compare.
- When building materials through MCP: `connect_expressions` can fail with output name `""` (for example Subtract -> ComponentMask). Check output and input names, or rebuild with a different structure. The argument name of `Recompile` and `GetGraph` is `materialOrFunction`. Check compilation with `GetStatistics`. A `CaptureAssetImage` thumbnail is not necessarily the real render (the texture came out raw). When drawing to a render target and exporting, a float render target becomes EXR and cannot be read, so use 8-bit. Contact emission using Distance Field (`DistanceToNearestSurface`) can be confirmed by an increase in pixel instructions, and it is disabled on mobile.
- Setting a just-duplicated sequence on a cinematic sequence device failed with a message that it is not an allowed value for "sequence" (the message depends on the display language; in Japanese display it reads `'シーケンス' の許可値にない`), and `DeviceToolset.GetDeviceProperties` reported the in-level path as invalid as a `ScriptDevice`. Switching to `execute_python` (via `toolset_registry`) allowed the write. Place one, read its existing values with `ListClassicDeviceOptions`, and do the remaining placement and settings with a single `execute_tool_script` including the read-back, which is faster (`SetActorFolder` requires its arguments).

### 9. Premises for reading
- Device setting values written in records or past checks can be stale. There was a case where a record said "off" while the actual level had it on. Always read the actual device settings from the level through MCP.
- Exporting asset thumbnails through MCP Python tends to give empty grey widgets and re-rendering does not help (some of them). After output, open a few to check the contents and delete empty ones. Prefabs and MetaSounds cannot be thumbnailed.
- To find the assets Verse references, match the asset list in the project's Verse digests (`*.digest.verse` of `<Project>-Assets`) against Verse identifiers. Names inside comments and strings are not references.

### 10. MCP changes in v44.10 (notes for reading v43 records)
Partially verified (v44.10 editor / MCP):
- Classic device settings in section 3: `ListClassicDeviceOptions` returns `defaultValue` and `bIsDefault`. Numbers round-trip: `currentValue` can be passed straight to `SetClassicDeviceOption`. Asset references do not round-trip (passing the `currentValue` read after setting it with `ObjectToolset.SetProperties` is still refused). The Sequence of a cinematic sequence device and a self-made SoundWave of an Audio Player are still refused by `SetClassicDeviceOption` on v44.10. Whether "empty while `_Override` is false" still happens is unverified, so keep cross-checking read-backs ([04_Gameplay_Platform/ClassicDeviceSettingsAndOverride](../04_Gameplay_Platform/ClassicDeviceSettingsAndOverride.md)).
- Localization can be exported over MCP (`ValkyrieLocalizationToolset.ExportLocalization`; [03_UI_Presentation/UITextLocalization](../03_UI_Presentation/UITextLocalization.md)).
- Moved tools (seen in the list): `ConsoleToolset.LogsToolset` → `Engine.LogSubsystem` (`GetLogEntries {logCategory, pattern, maxEntries, maxCharsPerEntry}` read the editor log), `WidgetAnimationToolset` → `WidgetBlueprintEditorSubsystem`. Read the names in the sections above and in old procedures accordingly.
- New tools (seen in the list): `WidgetExecutor.WidgetExecutorSubsystem` (UI operation and screenshots), `EditorAppToolset.ShowObject`, `LevelToolset.SaveCurrentLevel`. `ObjectToolset.SetProperties` gained `bOverrideUnchangedValues` (effect unverified). The list is under "Additions and moves in v44.10" in [McpCapabilityMatrix](McpCapabilityMatrix.md).

Official docs (v44.10 release notes; not observed in the editor):
- Fixed: user options that a device stores in components could not be listed, read or set.
- Fixed: `ApplyInput` reported one processing tick too few for actions that fire on release (and their keys).
- When writing to an element of a Verse reference array is refused, the names of what is editable are now shown (the error text in the array rows of section 6 has presumably changed).
- Fixed: when the editor was not in the foreground, Slate Inspector's `Click` and the like returned true but only focused the CommonUI button.
- The physics asset editor's scripting API now returns tapered capsules, convex hulls and level sets.

## Anti-patterns
- Judging "unused" and deleting just because `GetReferencers` returned 0.
- Leaving an unreadable item in `GetProperties` and reading the whole-call failure as "that value does not exist".
- Writing only a device value with Python `set_editor_property` without checking `_Override`.
- Repeating `RemoveEventBinding` on a dead binding until it disappears.
- Calling BuildAll while a failed `description_component` write is left as is (the save dialog stops MCP).

## Related
- [McpCapabilityMatrix](McpCapabilityMatrix.md) (quick reference), [McpEditableTypeMatrix](McpEditableTypeMatrix.md), [McpWriteVerification](McpWriteVerification.md)
