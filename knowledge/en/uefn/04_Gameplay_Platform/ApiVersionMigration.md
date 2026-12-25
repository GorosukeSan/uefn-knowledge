# API migration when updating UEFN versions

> Summary: A checklist of what to fix when you open an old project in a newer editor or update to v43 / v44. Read it when build errors (3506, 3588, 3518, 3502, …), warnings or behaviour changes show up right after an update.
> Applies to: UEFN v44.00

## Problem / Background
- Each version brings module path changes and deprecations, new specifier requirements, and fixes to event timing.
- Changes that do not produce an error but only alter behaviour (event timing, bug fixes) have to be found by grep.

## Solution

### 1. Migrations up to v42.40 (differences applied mechanically from 37.50 to 42.40)
| Before | After |
|---|---|
| `using { /Fortnite.com/Marketplace }` | `using { /UnrealEngine.com/Marketplace }` (the old path gives warning 2009) |
| `using { /UnrealEngine.com/ControlInput }` | `using { /Verse.org/Input }` |
| `xxx_offer := class(entitlement_offer)` | `class<concrete>(entitlement_offer)` (so it can be passed to an `@editable` as `?concrete_subtype(entitlement_offer)`) |
- Line endings of files may change from CRLF to LF. Take diffs while ignoring line-ending differences.

### 2. Changes in v43.00 (gameplay-related only; the full list is in [01_VerseLanguage/VersionMigration](../01_VerseLanguage/VersionMigration.md))
- **Progression (quests)**: The API was redesigned, and code written against the v42 API fails to compile. `progress_quest_objective` gives 3506 (Unknown identifier), `fort_quest_collection.JoinQuest` gives 3506 (Unknown member), subclasses of `basic_quest` have no `Name` / `Description` / `ShortDescription` / `Icon` (3506), creating a quest requires initializing `Collection` (3600), and `set Quest.Rewards` gives 3509. Creating `entitlement_quest_reward` still works. The rewritten shape (`Join` with `fort_quest_collection{}` + `agent_quest_participant{Agent := Player}`, automatic completion when a `progress_objective` is reached, automatic call of `quest_reward.OnGrant`) is described in section 5 of [In-island transactions](EntitlementsAndOffers.md).
- **persistent var limits**: 6 across the whole project, and at most 3 weak_maps of non-class values (3502) → [Save data operations](SaveDataOperations.md), [01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md).
- **Scene Graph camera**: `FieldOfViewDegrees` gives 3506 Unknown member, `GlobalModifierPosition` / `VisualModifierPosition` give 3506 Unknown identifier, while `FieldOfView` (radians) and `Pre/Post/PresentationCameraModifiers` build. For the camera API see [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md); for the publishable setup see [03_UI_Presentation/CameraDevices](../03_UI_Presentation/CameraDevices.md).
- **agent_group**: The return values of `AddMember` / `RemoveMember` became `result(void, …)`, but existing code that just discards the result still builds. No fix needed.
- **Your own `event`**: It can now be `Subscribe`d to. The callback runs at runtime and is not called after Cancel → [Player join and round-boundary lifecycle](PlayerJoinAndRoundLifecycle.md).
- Behaviour change in the v43.00 release notes: `OnStarted` of `basic_interactable` is now called when a long press starts. Move completion handling to `SucceededEvent` → [Input and interaction devices and components](InputAndInteractionDevices.md).
- Behaviour change in the v43.00 release notes: the firing timing of `SprintedEvent` was fixed. Review the detection if you use it for dash detection.
- Behaviour change in the v43.00 release notes: a bug where `Enable()` played sounds/particles whose AutoPlay is off was fixed. Fix any code that relied on the old behaviour.
- **Moving components**: A component removed with `RemoveFromEntity()` could be added to another entity with `AddComponents` without a warning on v43.00. The release notes say that attaching a component to another entity without removing it first gives a warning (an error in the future). The recommended approach is to create a new component for each target → [02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md).
- **Gameplay APIs new in v43.00**: not things to fix when migrating, but they can replace homegrown mechanisms.
  - Health pipeline (`health_component`, `damage_event` / `healing_event`, `health_adjustment_modifier`) → [Health pipeline](HealthPipeline.md). A player's character entity also has a `health_component`.
  - Wildlife entities (`AddEntities` with `boar_template` and similar) → [Spawning wildlife from Verse](WildlifeEntities.md). As of v43.00 `fort_locomotion_component` was attached only to wildlife, not to players (for `fort_player_character` in v44.00 see section 3).
  - Tag functions on `creative_device` / `creative_object` (`AddTag` etc.) → section 6 of [Referencing creative devices from Verse and managing placement](DeviceReferenceAndLookup.md).
- For language and name-resolution changes, such as making modules that hold reflected assets visible project-wide, or the deprecation of `tag_view`, see [01_VerseLanguage/VersionMigration](../01_VerseLanguage/VersionMigration.md).

### 3. Changes from v43.12 to v44.00 (gameplay and UI related; language and name-resolution changes are in [01_VerseLanguage/VersionMigration](../01_VerseLanguage/VersionMigration.md))
**Things that break the build**
| Old | New | Details |
|---|---|---|
| A file that references your own `UI` module (folder) also has `using { /Verse.org/SceneGraph }` | 3588 Ambiguous identifier. Write it from the parent module (`using { Parent.UI.Sub }`) or fully qualify | — |
| Using both `/UnrealEngine.com/Temporary/UI` and `/UnrealEngine.com/Temporary/SpatialMath` in one file and calling vector2 / vector2i functions or operators | 3518. Remove one of the usings or qualify | section 8 of [03_UI_Presentation/VerseOnlyUI](../03_UI_Presentation/VerseOnlyUI.md) |
| `fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier` | Removed. No replacement as of v44.00 | [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md) |
| `camera_component.FarClippingPlaneDistance`, `NearClippingPlaneDistance:float` | Far removed; Near is now `?float` | same as above |
| `fort_locomotion_component.SprintSpeed` / `SetSprintSpeed` | Moved to `fort_sprint_component` | section 4 of [Workarounds for flying, jump limits and smooth character movement](CharacterMovementWorkarounds.md) |
| `fort_crouch_component.CrouchSpeed` / `SetCrouchSpeed` | `CrouchWalkSpeed` / `CrouchJogSpeed` / `CrouchRunSpeed` | same as above |
| `fort_skydive_component.TerminalVelocity` / `MaxLateralSpeed` / `LateralFriction` (and Set) | Two groups: `FreeFall*` / `Diving*`. The old names are Unknown member | same as above |
| `health_component.HealthPools` (`@editable` var) | Removed. Set it in code with `AddHealthPool` etc. Values saved on placed entities are discarded (release notes) | [Health pipeline](HealthPipeline.md) |
| `health_adjustment_context.Contributors` | `Participants` | same as above |
| `weighted_loot_pool.Options` (removed), `basic_lootable_component.SourceLootPools` | `AddOption` / `GetOptions` / `RemoveOption`, `AddLootPool` / `GetLootPools` / `RemoveLootPool`. `loot_pool` / `weighted_loot_entry` became `<unique>`. LootPools is still experimental in v44.00 | — |
| Perception `Get{Current}{Sight,Hearing,Touch}Data` | Removed. `Detector` / `Emitter` / `DetectedEntity` etc. of the events are now handle types (`entity_handle`, `*_detector_handle`). `MakeEntityHandle(entity)` was added | see [02_SceneGraphDesign](../02_SceneGraphDesign/_Index.md) |
| Turning ON the setting that turns Skeletal Mesh into a mesh component (Project Settings > Verse) | The asset name becomes `SK_X_asset`, and code that passes `SK_X` gives 3509 (release notes). It cannot be switched back once ON | [Island settings, project settings and actual `@editable` values](IslandAndProjectSettings.md) |

**Things whose behaviour or handling changed**
- `@experimental` was removed (they can be published; v44.00 digest and release notes): the whole Scene Graph camera and its modifiers, HealthPipeline, `fort_locomotion` / `crouch` / `jump` / `glide` / `skydive` / `swim` / `down_but_not_out_component`, `modifier` / `modifier_stack`. Places where you worked around or substituted these in v43.x to avoid experimental can be reverted ([Can you publish it?](CameraDevicesForPublishing.md)).
- Still experimental in v44.00 (cannot be published): Scene Graph Input (`player_input.Subscribe` / `AddMapping`, `input_event`), Navigation (`FindPath`), LootPools, outfits for NPCs (`guard_template`), `fort_field_of_view_camera_modifier`, wildlife `*_template`.
- **Moving components**: Calling `AddComponents` on an entity other than the one the component was created for, or moving a component between entities, only logs `LogEntity: Error` in v44.00, and the release notes say it will be prohibited in the future (the digest description of `AddComponents` also says to add only to the entity it was created for). In v43.00, removing with `RemoveFromEntity()` and then attaching to another entity gave no warning (see 2). Creating a new component per target is the safe approach.
- Entity / prefab names follow Verse identifier rules (`Door 01` and `1stDoor` are not allowed). Applied to newly created ones (release notes).
- Calling `SetGlobalTransform` on a player's character entity now also rotates the view (bug fix in the release notes) → section 9 of [Player teleport, rotation changes and stasis](TeleportAndStasis.md).
- The inventory removal event now arrives after the removal has finished (bug fix in the release notes) → [Granting items, inventory, class setup and equipment VFX](ItemsInventoryAndClassSetup.md).
- Entities attached to a vehicle (including via `entity_origin`) no longer disappear or stutter (bug fix in the release notes).
- The meaning of `fort_locomotion_component.RunSpeed` changed from "speed while not sprinting" to "speed while running (forward by default)" (digest description).
- `/UnrealEngine.com/Temporary/SpatialMath` is deprecated. `/Verse.org/SpatialMath` versions were added for `TeleportTo` / `Respawn` / `keyframe_delta.DeltaTransform` / `GetGlobalViewTransform`.
- The default model for Conversations changed → [AI NPCs and conversations](ConversationsAndPersonaNpc.md).
- The MCP toolsets were largely replaced (`DeviceToolset` → `CreativeDeviceTools.CreativeDeviceSubsystem`, `PlaceDevice` → `LevelToolset.AddToSceneFromAsset`, Verse builds via `SolarisEditor.VerseSourceEditorSubsystem.BuildAll`, etc.) → see [05_Tooling_AIWorkflow](../05_Tooling_AIWorkflow/_Index.md).

**New APIs you can use as replacements (v44.00 digest)**
- `fort_player_character` (your own player character; Custom Player Character is now a regular feature) and the movement components (sprint / slide / mantle / hurdle / boosted jump / strafe) → section 4 of [Workarounds for flying, jump limits and smooth character movement](CharacterMovementWorkarounds.md).
- The Verse API of `movement_modulator_device` (`ApplyMovementSpeed` / `ClearMovementSpeed`, `Speed` / `Impulse`) → same as above.
- `/Fortnite.com/UI/Map` (`map_layer`) → [03_UI_Presentation/MapVerseApi](../03_UI_Presentation/MapVerseApi.md).
- `entity` implements `origin`, `(entity).IsInScene[]`, `occupancy_component`, `camera_lens.FocusDistance`.

### 4. How to proceed
- List every old path and old name with grep, replace them in one pass, then run BuildAll. Bring warnings to 0 as well.
- For behaviour changes, grep for the places that use the event / API and check them in a live session.
- Name collisions caused by empty modules (3588 in v44.00) and overload ambiguity where both modules define the same function (3518 in v44.00) only show up in the UEFN build; a type checker that just reads the digest does not detect them. Do the final check with UEFN's BuildAll.

## Anti-patterns
- Leaving deprecation warnings alone (they become errors in the next version).
- Skipping the behaviour check because the build passed.

## Related
- [01_VerseLanguage/VersionMigration](../01_VerseLanguage/VersionMigration.md)
- [Health pipeline](HealthPipeline.md)
- [Workarounds for flying, jump limits and smooth character movement](CharacterMovementWorkarounds.md)
