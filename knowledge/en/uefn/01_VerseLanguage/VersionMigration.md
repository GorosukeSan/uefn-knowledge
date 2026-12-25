# Verse API migration when updating UEFN versions

> Summary: The Verse-side changes that were mechanically required when an old project was opened in a new version (using paths, `<concrete>` becoming mandatory), and those v43 and v44 language and library changes that affect Verse code. Use it as a checklist when raising the version. The v44.00 material is in chapter 6 and the v44.10 material in chapter 7.
> Applies to: UEFN v44.10

## Problem / Background
- Moved module paths and changed class-modifier requirements cause build errors in every file.
- Line endings changed from CRLF to LF (a comparison makes every line look different).

## Solution

### 1. Changes that were needed from 37.50 to 42.40
| Before | After |
|---|---|
| `using { /Fortnite.com/Marketplace }` | `using { /UnrealEngine.com/Marketplace }` (in the v43.00 digest, the whole old module is a `@deprecated` alias to the new module; 17 items such as `ConsumeEntitlement`. Replacing the path is enough) |
| `using { /UnrealEngine.com/ControlInput }` | `using { /Verse.org/Input }` |
| `xxx_offer := class(entitlement_offer)` | `class<concrete>(entitlement_offer)` (to pass it to an @editable of `?concrete_subtype(entitlement_offer)`) |

When diffing, use `diff --strip-trailing-cr`.

### 2. What affects Verse code in v43.00
Based on the v42.40 to v43.00 digest diff, the release notes and results in the editor.

#### 2-1. General APIs and language
| Change | Content | Action |
|---|---|---|
| Subscribing to `event` | `event(t)` inherits `listenable(t)`, and `Subscribe(Callback(:t):void)<transacts>:cancelable` was added (`@available{MinUploadedAtFNVersion := 4300}`). `event(int)` / `event()` can be subscribed to and assigned to `listenable(int)`. The callback is not called after Cancel | Await loops keep working as they are. When subscribing, hold the cancelable (see [Waiting on your own events](CustomEventsAndAwaitLoops.md), [Managing the cancelable from Subscribe](SubscriptionLifecycle.md)) |
| `MakeProxyListenable` / `proxy_listenable` | `MakeProxyListenable(L:listenable(payload))<reads><converges>:proxy_listenable(payload)`. Hides the contents and prevents Signal. A proxy's Await / Subscribe receives the value signaled on the original at the same timing as subscribing directly to the original | Expose a public event as "private event plus public listenable" (see section 3 of [Waiting on your own events](CustomEventsAndAwaitLoops.md)) |
| `agent_group.AddMember` / `RemoveMember` | The return changed from `result(comparable, …_error)` to `result(void, …_error)`. Not in the release notes | **If you only receive the return in a variable, or only check success with `GetSuccess[]`, no fix is needed**. Fix it only if you used the success value as a `comparable` |
| `tag_view` / `GetTags` | `@deprecated` on `tag_view` and `creative_object_interface.GetTags()` (migrate to `has_tags`). `tag_search_criteria` is also deprecated | Warnings appear. Move to an entity / creative object's `has_tags` (`ContainsTag[type]` and so on) or `FindCreativeObjectsWithTag(type)` |
| Array `Last[]` | `(Input:[]t).Last()<computes><decides>:t` (fails if empty) and `Last(OffsetFromLast:int)` (fails when `Length <= OffsetFromLast` or negative). `@available{4300}`. `[1,2,3].Last[]` = 3, `Last[1]` = 2, and an empty array and `Last[3]` fail | Your own `Last[]` extension clashes with 3532 / 3518, so rename it (see [Name collisions, module visibility, and unique file names](NameResolutionAndModules.md)) |
| `clock` / `SecondsSinceEpochClock` | `clock := interface<computes><epic_internal>`, with only `GetSeconds()<reads>:float` as a method. `SecondsSinceEpochClock:clock` is Unix seconds and the same value as `GetSecondsSinceEpoch()` | clock is `<epic_internal>`, so you cannot implement it yourself (3593). For elapsed time use `GetSimulationElapsedTime()` |
| `timer` (`@experimental`) | `timer := class(clock, playable)`. `@editable ReferenceClock:clock`, `@editable var PlayRate / StartSeconds / EndSeconds:float`, `SetSeconds(NewSeconds:float):void`, `GetSeconds<override><final>()<reads>:float`. It can be created with `ReferenceClock := SecondsSinceEpochClock`, fires `StopEvent(Finished)` at the end, and returns to the start value on Stop | Usage and behavior -> [timer and playable](TimerAndPlayable.md). BuildAll does not give 2304, but it is `@experimental`, so do not use it on an island you publish |
| `playable` (`@experimental`) | `Play()` / `Pause()` / `Resume()` / `Stop()` (all `:void`, no specifier), `var<protected> IsPlaying<public>` / `IsPaused<public>:logic`, `PlayEvent` / `PauseEvent` / `ResumeEvent:listenable()`, `StopEvent:listenable(playable_stop_reason)`. The implementer signals the `<protected>` `SignalablePlayEvent` and similar. It can be implemented in your own class and reaches subscribers | `playable_stop_reason` is `enum<open>` (Explicit / Finished), so write `_` in a case (see section 4 of [timer and playable](TimerAndPlayable.md)) |
| `awaitable` | Only `<native>` was removed (usage is unchanged) | None |
| `timeline_element.Order` | `@editable Order:rational` on elements of `/Verse.org/Timeline`. Begin / Update run in ascending order, End in descending order | See section 5 of [timer and playable](TimerAndPlayable.md) |
| `Diagnostics.export_metadata` | An `<epic_internal>` attribute. Writing `@export_metadata` in your own code gives 3593 | Do not use it |
| Items / Weapons entity classes | `<final>` was removed from roughly 1,400 existing classes (not new additions). They can be inherited in Verse and used with `AddEntities` | Inheriting does not necessarily attach the weapon's components (see section 6 of [Class and type design](ClassAndTypeDesign.md)) |
| References in field initialization | An initializer can reference an earlier-declared `<final>` field that is not `@editable` | See [Class initialization](ClassInitialization.md) |
| Persistent var limit | **6 across the whole project**, and up to 3 weak_maps of non-class values (3502). The release notes' "4 to 6 per module" can be read as per module, which is misleading | See section 5 of [Choosing a weak_map key](WeakMapScopes.md) |

##### Sample: subscribing to an event and using Last on an array

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

round_log_component<public> := class<final_super>(component):
    var Rounds<private>:[]int = array{}
    var Subscriptions<private>:[]cancelable = array{}
    RoundFinishedEvent<public>:event(int) = event(int){}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # from v43.00 your own event can be subscribed to
        set Subscriptions = array{RoundFinishedEvent.Subscribe(OnRoundFinished)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnSimulate<override>()<suspends>:void =
        Sleep(1.0)
        RoundFinishedEvent.Signal(10)
        RoundFinishedEvent.Signal(25)

    OnRoundFinished<private>(Score:int):void =
        set Rounds += array{Score}
        # Last fails on an empty array
        if (Newest := Rounds.Last[]):
            Print("last score: {Newest}")
```
(type-checked, v44.10)

With `Subscribe` and `Last[]`, both added in v43.00, the code looks like this. Always cancel the cancelable returned by `Subscribe` when the component ends.

#### 2-2. Changes in other categories (one line only; details in each category)
- **Progression**: the API was redesigned. `quest` became a subclass of `objective`, `quest_objective` / `progress_quest_objective` were removed, and `JoinQuest` / `AbandonQuest` moved to `quest.Join` / `quest.Abandon`. Code written against the v42 API **becomes a compile error**. Breakdown: `progress_quest_objective` is 3506 (Unknown identifier), `fort_quest_collection.JoinQuest` is 3506 (Unknown member), a basic_quest derivative lacks Name / Description / ShortDescription / Icon (3506), creating a quest requires initializing `Collection` (3600), and `set Quest.Rewards` is 3509. Creating an entitlement reward builds. The quest Join functions return `result(void, []quest_error)` (see [Returning success and reason](OutcomeTypes.md)). In the editor, `objective.Complete` returns ok a second time and `OnComplete` is called again (not idempotent), and it works even without Activate. A `progress_objective` becomes Complete once it reaches RequiredProgress even without Activate. Limit completion handling to one time yourself. For quest design, see the 04_Gameplay_Platform pages.
- **Scene Graph camera**: `FieldOfViewDegrees` and `GlobalModifierPosition` / `VisualModifierPosition` become 3506, while assignment to `FieldOfView` and `Pre/Post/PresentationCameraModifiers` build. The comment on `FieldOfView` in the v43 digest states the unit is **radians** (horizontal field of view at 16:9, Hor+), so convert values given in degrees to radians. Fix not only `AddModifier` but also places that passed the old position constants as the priority argument of `AddCamera[Camera, GlobalModifierPosition]`. For details see section 4 of [`SceneGraphCamera.md`](../03_UI_Presentation/SceneGraphCamera.md).
- **AI**: `navigatable` / `focus_interface` / `fort_leashable` are deprecated (migrate to `npc_actions_component` / `guard_actions_component`).
- **interactable**: `OnStarted` is called when a long press starts (a breaking change in the release notes) -> move completion handling to `SucceededEvent`. `@editable` was removed from `InteractDuration` / `MaxSimultaneousInteractors` of `interactable_duration`.
- **Name resolution**: modules that hold reflected assets are visible from the whole project, and in Verse material inheritance, qualified member access becomes an unknown member / same-named extension methods clash (both are listed as breaking changes in the release notes) -> [Name collisions, module visibility, and unique file names](NameResolutionAndModules.md).

### 3. Deprecations by language version
Deprecated ways of writing appear as warnings on save, and become errors when you raise the language version. Deprecated in Version 1: a failable expression inside `set`, implicit blocks with mixed separators, and the identifier `local` (see [Compatibility rules after publishing](PublishCompatibilityRules.md)). Also, merely adding a name to the standard library can make existing code unbuildable because of a name clash.

Per the official release notes, V1 became stable and V2 was added as an unstable version in 32.00. As of 40.00, V2 was described as experimental and not usable in UEFN projects.

### 4. Taking and verifying the API diff of a new version yourself
- **The digest is local.** There is no need to wait for a public repository to update. Under `%LOCALAPPDATA%\UnrealEditorFortnite\Saved\VerseProject\<project>\Digests\BuiltIn\{Fortnite,UnrealEngine,Verse}` remains the `*.digest.verse` of **the version in which that project was last built**.
  - If you do one Verse build after an update and then copy it, you can keep the new version.
  - An old version can be picked up from the cache of another project that has not yet been built with the new version. You can tell which projects share a version by the digest hash (`md5sum */Digests/BuiltIn/*/*.digest.verse | sort`).
  - Saving the Fortnite-side JSON in the install folder as well gives material for comparison.
- **Diff by declaration, not by line.** The order of classes in digest.verse differs per project, so a line diff produces thousands of lines of noise. Compare declarations keyed by (module path, name). Things that appear as the same rewrite in bulk (for example removing `<final>` from over a thousand weapon classes) read better when summarized in one line. The regular expression that extracts names also catches `var` with a specifier such as `var<private> X` (put `(?:var(?:<[^>]*>)?\s+)?` at the front).
- **Confirm release-note claims with a build.** Place a small .verse per item in a verification project (for example `<verification folder>/CheckNN_<content>.verse`) with the MCP `SolarisEditor.VerseSourceEditorSubsystem.WriteFile`, and record the diagnostics (severity / code / message / filePath / span) from the same toolset's `BuildAll`. Then save the sources along with the record, delete them from the project, and confirm that a rebuild returns to 0 errors. In v43.00 this method showed that the weak_map limit is counted across the whole project, unlike the notes' wording (per module) (see section 5 of [Choosing a weak_map key](WeakMapScopes.md)). Up to v43.12, the MCP toolset for writing Verse files and building was `VerseToolset.VerseToolset` (WriteFile / BuildAll).
- In the first build, one syntax error can hide other errors. Fix it, rebuild, and look at all the errors before concluding ([Compile error numbers and workarounds](CompileErrorCodes.md)).
- Start the verification folder name with a letter (starting with a digit gives 3005; see section 7 of [Name collisions, module visibility, and unique file names](NameResolutionAndModules.md)).

### 5. What affected Verse code from v43.10 to v43.12
- The Scene Graph camera parts `fort_orbit_camera_modifier` / `fort_fixed_point_camera_modifier` became `epic_internal` (3593), and the argument of `AddModifier` changed to a single `modifier(camera_state)` (3509). For the camera side, see the camera pages (such as [`SceneGraphCamera.md`](../03_UI_Presentation/SceneGraphCamera.md)).
- Migration procedure for the version where experimental APIs became unusable all at once: (1) mechanically pick up the `@experimental` declarations in the digest (230 of them) and cross-check against every `.verse` to find the places that use them (excluding false positives from your own variables with the same name). (2) So that placed components are not detached on save, keep the classes, `@editable`s and enums, and comment out only the bodies (see section 7 of [Compatibility rules after publishing](PublishCompatibilityRules.md)). (3) Read through every entity in the levels and prefabs to confirm there are 0 of the relevant component, and confirm BuildAll gives 0 errors.
- Since v43.00, a conflict marker from merging someone else's changes (`<<<<<<<` / `>>>>>>>`) left in a file makes the build fail. Check the original version in the revision-control history.

### 6. What affects Verse code in v44.00
Based on the v43.12 to v44.00 digest diff, the release notes, and the v44.00 build.

#### 6-1. Things that break the build
| Change | Symptom | Action |
|---|---|---|
| A `UI` module was added to `/Verse.org/SceneGraph` | In a file that references your own `UI` folder (module) and also has `using { /Verse.org/SceneGraph }`, 3588 (it did not occur up to v43.12) | Write from the parent as in `using { Parent.UI.Sub }`, or fully qualify (see section 9 of [Name collisions, module visibility, and unique file names](NameResolutionAndModules.md)) |
| `vector2` / `vector2i` moved to `/UnrealEngine.com/Temporary/UI` | In a file that uses both UI and `Temporary/SpatialMath`, vector2 functions and operators become 3518 (it did not occur up to v43.12) | Remove one using or qualify (see section 8 of [Converting between the two SpatialMath families](SpatialMathTypes.md)) |
| Removed: `fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier` | 3506 | No replacement as of v44.00 |
| Removed: `TerminalVelocity` / `MaxLateralSpeed` / `LateralFriction` of `fort_skydive_component` (and Set) | 3506 (Unknown member) | Move to the two families `FreeFall*` and `Diving*` (for example `FreeFallTerminalVelocity`, `DivingMaxLateralSpeed`) |
| Removed: `weighted_loot_pool.Options` | 3506 | `AddOption` / `GetOptions` / `RemoveOption` |

- The two clashes (3588 for `UI`, 3518 for vector2) cannot be detected by a standalone type checker that only reads the digest. After raising the version, always build every file with UEFN's BuildAll.

#### 6-2. What the digest (v44.00) shows
| Change | Content | Action |
|---|---|---|
| `fort_locomotion_component.SprintSpeed` removed | Sprinting moved to the new `fort_sprint_component`. `JogSpeed` and speed multipliers for backward and sideways movement were added. The description of `RunSpeed` changed to "forward speed" | Rewrite if you used it (see the movement section of 04_Gameplay_Platform) |
| `fort_crouch_component.CrouchSpeed` removed | `CrouchWalkSpeed` / `CrouchJogSpeed` / `CrouchRunSpeed` | Same |
| `health_component.HealthPools` (@editable) removed | Pools are set in code with `AddHealthPool` and so on. Values saved on placed entities are discarded (release notes) | Add the pools at initialization |
| `health_adjustment_context.Contributors` | Renamed to `Participants` | Replace |
| `basic_lootable_component.SourceLootPools` removed | `AddLootPool` / `GetLootPools` / `RemoveLootPool` | Same |
| Perception | `Get{Current}{Sight,Hearing,Touch}Data` removed. Event fields such as `Detector` / `DetectedEntity` became handle types (`entity_handle` and so on) | Take the entity out of the handle with `GetEntity[]`. `MakeEntityHandle(entity)` was added (`@experimental`) |
| Camera | `FarClippingPlaneDistance` removed, `NearClippingPlaneDistance` became `?float` | See the camera page ([03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)) |
| `@experimental` removed | The whole Scene Graph camera set, the whole HealthPipeline set, `fort_locomotion` / `crouch` / `jump` / `glide` / `skydive` / `swim` / `down_but_not_out_component`, `modifier` / `modifier_stack` | Can be published (release notes) -> [Compatibility rules after publishing](PublishCompatibilityRules.md) |
| `/Verse.org/SpatialMath` overloads | `TeleportTo`, `agent.Respawn(transform)`, `GetGlobalViewTransform`, `keyframe_delta.DeltaTransform` | Can be passed without conversion (see section 1 of [Converting between the two SpatialMath families](SpatialMathTypes.md)) |
| `entity` implements `origin`, `(entity).IsInScene[]` | `@available{4400}` | See [`RuntimeEntityConstruction.md`](../02_SceneGraphDesign/RuntimeEntityConstruction.md) |

#### 6-3. Only in the release notes (v44.00)
- `/UnrealEngine.com/Temporary/SpatialMath` is deprecated. Before migrating a persisted vector3 type or an `@editable` vector3, read section 9 of [Converting between the two SpatialMath families](SpatialMathTypes.md).
- Reattaching components (`AddComponents` on an entity other than one you constructed, moving between entities) is only an error log (`LogEntity: Error`) in 44.00. The release notes say it will be prohibited in future (see [`OneComponentPerBasePerEntity.md`](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)).
- Entity / prefab names follow Verse identifier rules (no spaces, no leading digit). Applies to newly created ones.
- A project setting that makes a Skeletal Mesh a mesh component (ON by default for new projects, and cannot be turned back once ON). When ON, the asset name becomes `SK_X_asset`, and code that passed `SK_X` becomes 3509. Existing projects are unaffected unless you turn it ON.
- `first{X : Xs}` with only a generator became a failable expression. It cannot be placed on the right of `set` or as a map literal key (3502), so put it in a constant first.
- The upper limit of `sight_detector_component.HalfAngle` went from `pi/2` to `pi`. Content that set a value above `pi/2` used to be clamped; it now applies as written and widens the field of view. `hearing_emitter_component.ParticipatesInBroadphase` is no longer visible to subclasses.
- `DetectedEntity` in Perception events is an `entity_handle`. Get the entity with `Event.DetectedEntity.GetEntity[]`. If you override `GetRepresentedEntity`, return `entity_handle` and wrap with `MakeEntityHandle(Target)`. The detector's `GetCurrentData` is gone; ask the event's `Detector` handle, as in `GetCurrentSightData[Event.Emitter]`.
- A project that had Scene Graph Animation ON must turn it OFF and turn "Use Skeletal Meshes as Mesh Components" ON to publish.

### 7. What affects Verse code in v44.10
Based on the v44.10 digest and release notes.

| Change | Details | What to do |
|---|---|---|
| `<predicts>` can be used | On a member function, it runs on the client immediately and the server runs the same function to confirm. Put fairness-related work in a `dictate:` block. `creative_device` gained `@predicts_compatible` | Syntax and 3512 → [Effect specifiers and no_rollback](EffectSpecifiersAndNoRollback.md) |
| `timeline` class (`@experimental`) | `AddElement` / `Update` / `End`. Elements are points and spans | → [timer and playable](TimerAndPlayable.md), section 7. Assume it cannot be used on an island you publish |
| Additions to `timer` | `GetRemainingSeconds()`, `MakeSecondsEvent` / `MakeIntervalEvent` (the last two are `@experimental`) | → [timer and playable](TimerAndPlayable.md), section 6 |
| Persistent data load failure | When a saved record fails to deserialize, the player also fails to join | Do not break the type (→ [Reading, writing and changing the schema of save data](SaveDataPatterns.md), section 9) |
| NPC behaviour API | NPCs are now handled as part of Scene Graph through `npc_actions_component`. The `navigable` (`navigatable` in the digest), `focus_interface` and `fort_leashable` drivers are removed (the digest still declares them) | → [04_Gameplay_Platform/NpcSpawnerDevices](../04_Gameplay_Platform/NpcSpawnerDevices.md) |
| Optional `<override>` | Fixed: a component removed by setting it to false stayed on the entity, and placing a second instance crashed | Review any workaround you added |
| `Array.find` and the like | Internally they no longer collect every matching element, only the first one, so they are faster | Behaviour does not change |
| Verse Insights | Fixed tracking of native calls and the size display | None |
| Held item templates | Fixed: changing one with Verse at runtime lost its name, icon and mesh (v44.00) | Review any workaround you added |
| Force Mind Trick removed (done in v44.00) | `WID_BrinePot_MT`, `ForcePowerTrick_Weapon_V1`, `ForcePowerTrick_LightsaberAugment_V1` | Remove references |
| Animation sequence cook error | Fixed a failure to start a session | None |

## Anti-patterns
- Fixing the errors after a version update one file at a time by hand (do path replacement in bulk).
- Judging "it will not break on the new version" only because a standalone type checker said OK (the v44.00 3588 / 3518 do not appear there).
- Keeping workarounds written for an old version as they are (for example the workaround for option-typed @editable).

## Related
- [Compile error numbers and workarounds](CompileErrorCodes.md)
- [Name collisions, module visibility, and unique file names](NameResolutionAndModules.md)
- [Compatibility rules after publishing](PublishCompatibilityRules.md)
- [Converting between the two SpatialMath families](SpatialMathTypes.md)
- [Choosing a weak_map key](WeakMapScopes.md)
- [`SceneGraphCamera.md`](../03_UI_Presentation/SceneGraphCamera.md)
- [`OneComponentPerBasePerEntity.md`](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)
