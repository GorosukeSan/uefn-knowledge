# Verse API change history

> Summary: What was added, removed and changed in the digest (the API declarations Epic publishes) from UEFN v43.00 to v44.10, version by version.
> Applies to: UEFN v43.00–v44.10

## When to use it
If your code stops building after an update, look at "Removed" and "Changed" for the version you moved to. They tell you whether a name is gone or only its parameters or type changed.

To see what a new version lets you build, look at "Added". Anything marked "experimental" has `@experimental` on it and cannot be used in a published island.

How to fix your code is covered in [Verse API migration](../uefn/01_VerseLanguage/VersionMigration.md) and [Gameplay API migration](../uefn/04_Gameplay_Platform/ApiVersionMigration.md). Those pages also cover language changes, which are not listed here.

| Version | Main changes | Removed declarations |
| --- | --- | --- |
| [v44.10](#v4410) | Remaining time and events for `timer`, `timeline`, `<predicts>` added | None |
| [v44.00](#v4400) | Cameras and HealthPipeline leave experimental, movement parts and cosmetics, handle types | Yes |
| [v43.12](#v4312) | No changes to declarations | None |
| [v43.10](#v4310) | Perception, LootPools, camera parts | Yes |
| [v43.00](#v4300) | Subscribing to `event`, `timer`, reworked quests | Yes |

## v44.10
No API was removed. As far as declarations go, code that built on v44.00 keeps working.

### Added
| Declaration | What it does |
| --- | --- |
| [`timer.GetRemainingSeconds`](Verse/timer/README.md) | Reads the seconds left until the end |
| [`timer.MakeSecondsEvent`](Verse/timer/MakeSecondsEvent.md) (experimental) | Makes an event that fires when the timer passes a given time |
| [`timer.MakeIntervalEvent`](Verse/timer/MakeIntervalEvent.md) (experimental) | Makes an event that fires repeatedly at a fixed interval |
| [`timer_event`](Verse/timer_event/README.md), [`timer_event_anchor`](Verse/timer_event_anchor/README.md) (both experimental) | The event those two return, and where its time is counted from |
| [`timeline`](Verse/timeline/README.md) (experimental) | Lines up elements that have a time or a range, and runs the part you pass in |
| [`timeline_element_point.Update`](Verse/timeline_element_point/Update.md), `CanUpdateForwards`, `CanUpdateBackwards` | What to do when a point in time is passed, and whether it runs going forward or backward |
| [`timeline_element_span.Begin`](Verse/timeline_element_span/Begin.md), [`timeline_element_span.Update`](Verse/timeline_element_span/Update.md), [`timeline_element_span.End`](Verse/timeline_element_span/End.md) | What to do on entering, inside and leaving a range |
| [`timeline_update_range`](Verse/timeline_update_range/README.md), [`timeline_finish_reason`](Verse/timeline_finish_reason/README.md) | The range to update, and why something finished |
| [`timeline_update_interrupt`](Verse/timeline_update_interrupt/README.md), [`timeline_end_in_progress_update_interrupt`](Verse/timeline_end_in_progress_update_interrupt/README.md) (experimental), [`timeline_reentrant_update_interrupt`](Verse/timeline_reentrant_update_interrupt/README.md) (experimental) | Types that say an update was cut short |

If you only need to show the time left, `GetRemainingSeconds` is enough, and it is not experimental.

### Changed
More than 130 existing functions and fields gained `<predicts>`. This specifier means the code can run on the client first, without waiting for the server's result. Parameters and return values did not change, so existing calls need no edits.

It was added mainly to these:

- Math in `/Verse.org/SpatialMath` and `/UnrealEngine.com/Temporary/SpatialMath`
- `Print`, `ToString`, number math and color conversion
- Functions that look up components, such as `GetComponent` and `FindDescendantComponents` on [`entity`](Verse/entity/README.md)
- `GetGlobalTransform` and `SetGlobalTransform`
- `Play` and `Stop` on [`particle_system_component`](Verse/particle_system_component/README.md) and [`sound_component`](Verse/sound_component/README.md)

[`creative_device`](Fortnite/creative_device/README.md) gained `@predicts_compatible`.

## v44.00
Many names around cameras, health and movement changed in this version. Read "Removed" before you update to see how much you will have to fix.

### Removed
| Removed | Use instead |
| --- | --- |
| `SprintSpeed`, `SetSprintSpeed` on [`fort_locomotion_component`](Fortnite/fort_locomotion_component/README.md) | [`fort_sprint_component`](Fortnite/fort_sprint_component/README.md) |
| `CrouchSpeed`, `SetCrouchSpeed` on [`fort_crouch_component`](Fortnite/fort_crouch_component/README.md) | `CrouchWalkSpeed`, `CrouchJogSpeed`, `CrouchRunSpeed` and their `Set` functions |
| `TerminalVelocity`, `MaxLateralSpeed`, `LateralFriction` and their `Set` functions on [`fort_skydive_component`](Fortnite/fort_skydive_component/README.md) | Two sets of names starting with `FreeFall` and `Diving` |
| `HealthPools` on [`health_component`](UnrealEngine/health_component/README.md) | Functions such as `AddHealthPool` |
| `Contributors` on [`health_adjustment_context`](UnrealEngine/health_adjustment_context/README.md) | `Participants` |
| `SourceLootPools` on [`basic_lootable_component`](UnrealEngine/basic_lootable_component/README.md) | `AddLootPool`, `GetLootPools`, `RemoveLootPool` |
| `Options` on [`weighted_loot_pool`](UnrealEngine/weighted_loot_pool/README.md) | `AddOption`, `GetOptions`, `RemoveOption` |
| `FarClippingPlaneDistance` on [`camera_component`](Verse/camera_component/README.md) and [`camera_state`](Verse/camera_state/README.md) | None |
| [`fort_dampen_rotation_camera_modifier`](Fortnite/fort_dampen_rotation_camera_modifier/README.md), [`fort_dampen_translation_camera_modifier`](Fortnite/fort_dampen_translation_camera_modifier/README.md) | None |
| `GetCurrentHearingData` on [`hearing_detector_component`](Verse/hearing_detector_component/README.md) | The function of the same name on [`hearing_detector_handle`](Verse/hearing_detector_handle/README.md) |
| `GetCurrentSightData` on [`sight_detector_component`](Verse/sight_detector_component/README.md) | The function of the same name on [`sight_detector_handle`](Verse/sight_detector_handle/README.md) |
| `GetCurrentTouchData` on [`touch_detector_component`](Verse/touch_detector_component/README.md) | The function of the same name on [`touch_detector_handle`](Verse/touch_detector_handle/README.md) |
| `ParticipatesInBroadphase` on [`hearing_emitter_component`](Verse/hearing_emitter_component/README.md) | None |

### Changed
| Declaration | What changed |
| --- | --- |
| `vector2`, `vector2i` and their math | Moved from `/UnrealEngine.com/Temporary/SpatialMath` to `/UnrealEngine.com/Temporary/UI`. Aliases remain in the old place |
| `NearClippingPlaneDistance` | Its type went from `float` to `?float` |
| `GetRepresentedEntity` on [`hearing_emitter_component`](Verse/hearing_emitter_component/README.md), [`sight_emitter_component`](Verse/sight_emitter_component/README.md), [`touch_emitter_component`](Verse/touch_emitter_component/README.md) | Returns [`entity_handle`](Verse/entity_handle/README.md) instead of `entity` |
| `Detector` and `Emitter` on [`hearing_detection_event`](Verse/hearing_detection_event/README.md), [`sight_detection_event`](Verse/sight_detection_event/README.md), [`touch_detection_event`](Verse/touch_detection_event/README.md) | Became handle types |
| [`entity`](Verse/entity/README.md) | Implements `origin` and gains `GetTransform` |

These are no longer `@experimental`, so you can use them in a published island:

- Scene Graph cameras: [`camera_component`](Verse/camera_component/README.md), [`camera_director_component`](Verse/camera_director_component/README.md) and the camera parts starting with `fort_`
- Health: `HealthPipeline` and `FortHealthPipeline`, including [`health_component`](UnrealEngine/health_component/README.md)
- Movement: [`fort_locomotion_component`](Fortnite/fort_locomotion_component/README.md), [`fort_crouch_component`](Fortnite/fort_crouch_component/README.md), [`fort_jump_component`](Fortnite/fort_jump_component/README.md), [`fort_glide_component`](Fortnite/fort_glide_component/README.md), [`fort_skydive_component`](Fortnite/fort_skydive_component/README.md), [`fort_swim_component`](Fortnite/fort_swim_component/README.md), [`fort_down_but_not_out_component`](Fortnite/fort_down_but_not_out_component/README.md)
- [`modifier`](Verse/modifier/README.md) and [`modifier_stack`](Verse/modifier_stack/README.md)

### Added
| Declaration | What it does |
| --- | --- |
| [`fort_sprint_component`](Fortnite/fort_sprint_component/README.md), [`fort_slide_component`](Fortnite/fort_slide_component/README.md), [`fort_mantle_component`](Fortnite/fort_mantle_component/README.md), [`fort_hurdle_component`](Fortnite/fort_hurdle_component/README.md), [`fort_boosted_jump_component`](Fortnite/fort_boosted_jump_component/README.md), [`fort_strafe_component`](Fortnite/fort_strafe_component/README.md) | Settings for each kind of movement, such as sprinting and sliding |
| [`fort_player_character`](Fortnite/fort_player_character/README.md) | The entity a custom player character is built from |
| `fort_outfit_cosmetic_component`, `fort_cosmetic_loadout_component` | Working with outfits |
| `ApplyMovementSpeed`, `ClearMovementSpeed` and more on [`movement_modulator_device`](Fortnite/movement_modulator_device/README.md) | Controls the movement modulator's effect and settings from code |
| [`map_layer`](Fortnite/map_layer/README.md) in `/Fortnite.com/UI/Map` | Puts your own layer on the map |
| `TeleportTo`, `Respawn`, `SpawnProp`, `GetGlobalViewTransform`, `keyframe_delta.DeltaTransform` | Forms that take `/Verse.org/SpatialMath` types directly |
| [`occupancy_component`](Verse/occupancy_component/README.md) | Lets one other entity occupy this one |
| `IsInScene` on [`entity`](Verse/entity/README.md) | Checks whether it is in the scene |
| `FocusDistance` on [`camera_lens`](Verse/camera_lens/README.md) | The distance that is in focus |
| [`fort_ability_point`](Fortnite/fort_ability_point/README.md), [`fort_ability_span`](Fortnite/fort_ability_span/README.md) | A point and a range to place on an ability's timeline |
| `MakeEntityHandle` (experimental) | Makes a handle from an entity |
| [`input_event`](Verse/input_event/README.md), [`InputPriorities`](Verse/InputPriorities/README.md), `Subscribe` and `AddMapping` on [`player_input`](Verse/player_input/README.md) (experimental) | Scene Graph input |
| `/Verse.org/Navigation` (experimental) | Finds paths |
| `guard_template`, [`fort_field_of_view_camera_modifier`](Fortnite/fort_field_of_view_camera_modifier/README.md) (experimental) | A guard template, and a camera part that changes the field of view |

[`/Fortnite.com/Weapons`](Fortnite/Weapons/README.md) gained 11 classes in the `BonerattlerSMG` and `FrenzyAutoShotgun` families.

## v43.12
No declarations changed from v43.10.

## v43.10
This version changed how cameras are put together. The all-in-one parts are gone, and you now stack small ones.

### Removed
| Removed | Use instead |
| --- | --- |
| `fort_orbit_camera_modifier`, `fort_fixed_angle_camera_modifier`, `fort_fixed_point_camera_modifier` | Combine parts such as [`fort_boom_arm_camera_modifier`](Fortnite/fort_boom_arm_camera_modifier/README.md) |
| `FirstPosition`, `LastPosition` on [`modifier_stack`](Verse/modifier_stack/README.md) | None |
| `wildlife_template`, `wildlife_cosmetic_template` and the fields the wildlife templates overrode | None |

### Changed
| Declaration | What changed |
| --- | --- |
| [`modifier_stack.AddModifier`](Verse/modifier_stack/AddModifier.md) | `Position`, which set the order, is gone. `Modifier` is the only parameter |
| `self_ability_target_query` | Deprecated, and kept as an alias of `fort_self_ability_target_query` |
| [`camera_transition_initial_orientation`](Verse/camera_transition_initial_orientation/README.md) | Became an `<open>` enum, which can gain values later |
| `Move`, `Interact`, `InteractMapping` in `/Fortnite.com/Input/Character` | No longer `@experimental` |

### Added
| Declaration | What it does |
| --- | --- |
| [`sight_detector_component`](Verse/sight_detector_component/README.md), [`hearing_detector_component`](Verse/hearing_detector_component/README.md), [`touch_detector_component`](Verse/touch_detector_component/README.md) and more (experimental) | The `Perception` module, which detects seeing, hearing and touching |
| [`basic_lootable_component`](UnrealEngine/basic_lootable_component/README.md), [`weighted_loot_pool`](UnrealEngine/weighted_loot_pool/README.md) and more (experimental) | The `LootPools` module, which picks rewards by weight |
| [`fort_attach_to_entity_camera_modifier`](Fortnite/fort_attach_to_entity_camera_modifier/README.md), [`fort_boom_arm_camera_modifier`](Fortnite/fort_boom_arm_camera_modifier/README.md), [`fort_collision_push_camera_modifier`](Fortnite/fort_collision_push_camera_modifier/README.md), [`fort_offset_camera_modifier`](Fortnite/fort_offset_camera_modifier/README.md) | Camera parts that follow, pull back, avoid walls and shift |
| [`fort_dolly_framing_camera_modifier`](Fortnite/fort_dolly_framing_camera_modifier/README.md), [`fort_panning_framing_camera_modifier`](Fortnite/fort_panning_framing_camera_modifier/README.md) | Camera parts that keep targets inside a set area of the screen |
| [`fort_set_translation_camera_modifier`](Fortnite/fort_set_translation_camera_modifier/README.md), [`fort_set_rotation_camera_modifier`](Fortnite/fort_set_rotation_camera_modifier/README.md) | Camera parts that set position and rotation |
| [`fort_dampen_rotation_camera_modifier`](Fortnite/fort_dampen_rotation_camera_modifier/README.md), [`fort_dampen_translation_camera_modifier`](Fortnite/fort_dampen_translation_camera_modifier/README.md) | Camera parts that smooth motion. Removed in v44.00 |
| [`day_sequence_device`](Fortnite/day_sequence_device/README.md) | A device that handles the course of a day |
| [`fort_crouch_component`](Fortnite/fort_crouch_component/README.md), [`fort_jump_component`](Fortnite/fort_jump_component/README.md), [`fort_glide_component`](Fortnite/fort_glide_component/README.md), [`fort_skydive_component`](Fortnite/fort_skydive_component/README.md), [`fort_swim_component`](Fortnite/fort_swim_component/README.md), [`fort_down_but_not_out_component`](Fortnite/fort_down_but_not_out_component/README.md) | Settings for each kind of movement |
| [`collision_hit`](Verse/collision_hit/README.md), [`contact_point`](Verse/contact_point/README.md), `PointerRotate` in `/Verse.org/Input/UI` (experimental) | A collision result, a point of contact, and pointer rotation input |

The camera and movement parts were experimental in this version and left experimental in v44.00.

## v43.00
This version brought in the groundwork for events and clocks. The quest API was reworked, and many of the old names are gone.

### Removed
| Removed | Use instead |
| --- | --- |
| `JoinQuest`, `AbandonQuest` on [`quest_collection`](Verse/quest_collection/README.md) | `Join`, `Abandon` on [`quest`](Verse/quest/README.md) |
| `Complete`, `CompleteEvent`, `IsComplete` on [`quest`](Verse/quest/README.md) | The new functions on [`quest`](Verse/quest/README.md), such as `OnComplete` |
| `quest_objective`, `progress_quest_objective` | [`objective`](Verse/objective/README.md), `progress_objective` |
| `join_quest_error`, `abandon_quest_error`, `grant_quest_reward_error` | [`quest_error`](Verse/quest_error/README.md), `quest_reward_error` |
| `GetRecipients`, `GrantReward` on [`quest_reward`](UnrealEngine/quest_reward/README.md) | `Grant`, `CanGrant`, `OnGrant` |
| `Contributes`, `Observes`, `Receives` on [`quest_participant_info`](Verse/quest_participant_info/README.md) | `Contribute`, `Observe`, `Receive` and their `Set` functions |
| `FieldOfViewDegrees` on [`perspective_camera_component`](Verse/perspective_camera_component/README.md) | `FieldOfView` |
| `GlobalModifierPosition`, `VisualModifierPosition`, `has_camera_modifier` | `CameraModifiers` on [`camera_component`](Verse/camera_component/README.md) and the three stacks on [`camera_director_component`](Verse/camera_director_component/README.md) |

### Changed
| Declaration | What changed |
| --- | --- |
| [`event`](Verse/event/README.md) | Became a `listenable`, so you can use `Subscribe` on it |
| `AddMember`, `RemoveMember` on [`agent_group`](Verse/agent_group/README.md) | The success value of the returned `result` became `void` |
| [`timeline_element`](Verse/timeline_element/README.md) | Became `<abstract>` and gained `Order` |
| Classes in `/Fortnite.com/Items` and `/Fortnite.com/Weapons`, and the weapon templates | Lost `<final>`, so you can derive from them |
| `navigatable`, `focus_interface`, `fort_leashable` | Deprecated |
| `tag_view`, `tag_search_criteria`, `GetTags` | Deprecated. `creative_device` and `creative_object` gained `AddTag`, `ContainsTag` and more |
| Quest API | No longer `@experimental` |

### Added
| Declaration | What it does |
| --- | --- |
| [`clock`](Verse/clock/README.md), `SecondsSinceEpochClock` | A common shape for reading time, and a clock in epoch seconds |
| [`timer`](Verse/timer/README.md), [`playable`](Verse/playable/README.md) (experimental) | A seconds counter you can start, stop and reset |
| `Last` on arrays | Gets the last element |
| `MakeProxyListenable`, [`proxy_listenable`](Verse/proxy_listenable/README.md) | Makes a subscription point based on another `listenable` |
| [`health_component`](UnrealEngine/health_component/README.md) and more (experimental) | The `HealthPipeline` module, which handles health and damage |
| [`entity_handle`](Verse/entity_handle/README.md), [`component_handle`](Verse/component_handle/README.md), [`mesh_part_handle`](Verse/mesh_part_handle/README.md) | Values that point to an entity, a component or part of a mesh |
| `SourceMeshHandle`, `TargetMeshHandle` on [`overlap_hit`](Verse/overlap_hit/README.md) and [`sweep_hit`](Verse/sweep_hit/README.md) | Tells you which mesh was hit |
| `GetRemainingDurationForAgent`, `SetRemainingDurationForAgent` on [`interactable_cooldown_per_agent`](Verse/interactable_cooldown_per_agent/README.md) | Reads and writes the cooldown of each person |
| `CanAffectNavigation` on [`mesh_component`](Verse/mesh_component/README.md) | Whether it affects NPC paths |
| [`fort_locomotion_component`](Fortnite/fort_locomotion_component/README.md) (experimental) | Walking and running speed settings |
| `EnterPropEvent`, `TeleportPropEvent`, and `Teleport` and `Activate` for props on [`teleporter_device`](Fortnite/teleporter_device/README.md) | Teleports props |
| `GetSequenceLength` on [`cinematic_sequence_device`](Fortnite/cinematic_sequence_device/README.md) | Reads the length of the sequence |
| `SetFuelRemaining`, `FuelUsageDriving` and more on [`fort_vehicle`](Fortnite/fort_vehicle/README.md) | A vehicle's fuel and how fast it drops |
| `BeginFire`, `EndFire`, `IsFiring` on [`fort_trace_weapon_component`](Fortnite/fort_trace_weapon_component/README.md) | When a weapon starts and stops firing |

## Related
- [Verse API reference](README.md)
- [Verse API migration](../uefn/01_VerseLanguage/VersionMigration.md)
- [Gameplay API migration](../uefn/04_Gameplay_Platform/ApiVersionMigration.md)
