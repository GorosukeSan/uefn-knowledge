# Fortnite (`/Fortnite.com`) API index

> Summary: Verse types and functions specific to Fortnite: characters, devices, items, UI and more, listed by module under `/Fortnite.com`.
> Applies to: UEFN v44.10 | Module:

## `/Fortnite.com/Input`

## `/Fortnite.com/Input/Character`
- [Module level](Character/README.md) (0 functions, 11 values) — The module that holds input actions for the controls Fortnite already has: jumping, sprinting, firing and so on.

## `/Fortnite.com/FortHealthPipeline`
- `fort_overshield_tag` (class)
- `fort_shield_tag` (class)
- `fort_health_tag` (class)
- [fort_overshield](fort_overshield/README.md) (class) — The overshield pool, outside even the shield.
- [fort_shield](fort_shield/README.md) (class) — The pool that is the shield of a Fortnite character.
- [fort_health](fort_health/README.md) (class) — The pool that is the health of a Fortnite character.

## `/Fortnite.com/SceneGraphCameras`
- [fort_attach_to_entity_camera_modifier](fort_attach_to_entity_camera_modifier/README.md) (class) — A camera part that makes the camera follow the entity of a person or object.
- [fort_base_framing_camera_modifier](fort_base_framing_camera_modifier/README.md) (class) — The settings shared by the camera parts that keep a moving target at a set place on screen.
- [fort_camera_auto_rotate_direction](fort_camera_auto_rotate_direction/README.md) (enum) — Which way the camera turns when it turns back automatically.
- [fort_auto_rotate_camera_modifier_settings](fort_auto_rotate_camera_modifier_settings/README.md) (class) — Settings for turning the camera back automatically while the player is not moving the view.
- [fort_boom_arm_camera_modifier](fort_boom_arm_camera_modifier/README.md) (class) — A camera part that pulls the camera back as if on an arm and lets the player rotate it.
- [fort_camera_value_interpolation_settings](fort_camera_value_interpolation_settings/README.md) (class) — The base class for the settings that decide how a camera value catches up with its target.
- [fort_pop_value_camera_value_interpolation_settings](fort_pop_value_camera_value_interpolation_settings/README.md) (class) — Switches to the target value at once, with no interpolation.
- [fort_acceleration_deceleration_camera_value_interpolation_settings](fort_acceleration_deceleration_camera_value_interpolation_settings/README.md) (class) — Speeds up at the start, holds a top speed, then slows down to a stop.
- [fort_critical_damper_camera_value_interpolation_settings](fort_critical_damper_camera_value_interpolation_settings/README.md) (class) — Settings that chase the target fast at first and ease in as it gets close, without overshooting.
- [fort_infinite_impulse_response_camera_value_interpolation_settings](fort_infinite_impulse_response_camera_value_interpolation_settings/README.md) (class) — Smooths the value with a filter. There is nothing to adjust.
- [fort_double_infinite_impulse_response_camera_value_interpolation_settings](fort_double_infinite_impulse_response_camera_value_interpolation_settings/README.md) (class) — Smooths the value with a double filter, so it moves very slowly.
- [fort_collision_push_camera_modifier](fort_collision_push_camera_modifier/README.md) (class) — A camera part that moves the camera in front of a wall between it and its target, so it does not clip through.
- [fort_dolly_framing_camera_modifier](fort_dolly_framing_camera_modifier/README.md) (class) — A camera part that keeps its direction and slides sideways or up and down to keep a target on screen.
- [fort_field_of_view_camera_modifier](fort_field_of_view_camera_modifier/README.md) (class) — A camera part that changes the field of view.
- [fort_camera_offset_space](fort_camera_offset_space/README.md) (enum) — Which directions a camera offset follows.
- [fort_offset_camera_modifier](fort_offset_camera_modifier/README.md) (class) — A camera part that shifts the camera's position and rotation by a set amount.
- [fort_panning_framing_camera_modifier](fort_panning_framing_camera_modifier/README.md) (class) — A camera part that stays in place and turns to keep a target on screen.
- [fort_set_rotation_camera_modifier](fort_set_rotation_camera_modifier/README.md) (class) — A camera part that replaces the camera's rotation with a set one.
- [fort_set_translation_camera_modifier](fort_set_translation_camera_modifier/README.md) (class) — A camera part that replaces the camera's position with a set one.
- [fort_weighted_target_entity](fort_weighted_target_entity/README.md) (struct) — An entity to keep in frame, paired with a weight.

## `/Fortnite.com/Characters`
- [Module level](Characters/README.md) (2 functions, 0 values) — Functions that take an `agent` and return the character it controls, or a value you can pass as "who dealt this damage".
- [fort_boosted_jump_component](fort_boosted_jump_component/README.md) (class, 5 functions) — The component for the long, boosted jump made by sprinting off a ledge.
- [fort_crouch_component](fort_crouch_component/README.md) (class, 8 functions) — The component that sets crouched movement speeds and tells you when a character crouches or stands up.
- [fort_down_but_not_out_component](fort_down_but_not_out_component/README.md) (class, 7 functions) — The component for the downed state, in which a defeated character waits for a teammate's help instead of being eliminated at once.
- [fort_glide_component](fort_glide_component/README.md) (class, 9 functions) — The component for gliding: its speeds, the height at which it opens, and reopening in midair.
- [fort_hurdle_component](fort_hurdle_component/README.md) (class, 5 functions) — The component for vaulting low obstacles, such as fences, at full running speed.
- [fort_jump_component](fort_jump_component/README.md) (class, 6 functions) — The component that sets how strong jumps are and how they weaken when repeated.
- [fort_locomotion_component](fort_locomotion_component/README.md) (class, 10 functions) — The component that sets how fast a character walks and runs, and how well it can steer in the air.
- [fort_mantle_component](fort_mantle_component/README.md) (class, 5 functions) — The component for grabbing a ledge and climbing up.
- [fort_skydive_component](fort_skydive_component/README.md) (class, 10 functions) — The component for skydiving: falling speeds and how well the character moves sideways.
- [fort_slide_component](fort_slide_component/README.md) (class, 5 functions) — The component for sliding: its top speed, and whether a slide damages enemies.
- [fort_sprint_component](fort_sprint_component/README.md) (class, 8 functions) — The component for sprinting: its speed, its energy cost and shoulder-bashing doors.
- [fort_strafe_component](fort_strafe_component/README.md) (class, 4 functions) — The component that keeps the body facing the camera direction, or a chosen target, while moving.
- [fort_strafeable](fort_strafeable/README.md) (interface, 2 functions) — Sets how much slower a character moves sideways or backwards.
- [fort_swim_component](fort_swim_component/README.md) (class, 4 functions) — The component that sets swimming speed and tells you when a character enters or leaves the water.
- [fort_player_character](fort_player_character/README.md) (class) — The prefab to start from when you customize the player character.
- `fort_cosmetic_component` (class)
- `fort_cosmetic_loadout_component` (class)
- [fort_cosmetic_prefab](fort_cosmetic_prefab/README.md) (class) — The basic prefab for something a Fortnite character can wear.
- `fort_outfit_cosmetic` (class)
- [creative_mannequin_outfit](creative_mannequin_outfit/README.md) (class) — A ready-made mannequin outfit from Fortnite.
- [masculine_medium_outfit_template](masculine_medium_outfit_template/README.md) (class) — The base prefab for a custom outfit on a masculine body of medium build.
- [feminine_medium_outfit_template](feminine_medium_outfit_template/README.md) (class) — The base prefab for a custom outfit on a feminine body of medium build.
- [masculine_large_outfit_template](masculine_large_outfit_template/README.md) (class) — The base prefab for a custom outfit on a large masculine body.
- [feminine_large_outfit_template](feminine_large_outfit_template/README.md) (class) — The base prefab for a custom outfit on a large feminine body.
- `fort_outfit_cosmetic_component` (class)
- [fort_outfit_cosmetic_prefab](fort_outfit_cosmetic_prefab/README.md) (class) — The prefab for a Fortnite outfit. It has a `MeshComponent` for the body mesh.
- [boar_mesh_component](boar_mesh_component/README.md) (class) — The mesh of a boar made from `boar_template`.
- [chicken_mesh_component](chicken_mesh_component/README.md) (class) — The mesh of a chicken made from `chicken_template`.
- `guard_template` (class)
- [raptor_mesh_component](raptor_mesh_component/README.md) (class) — The mesh of a raptor made from `raptor_template`.
- [wolf_mesh_component](wolf_mesh_component/README.md) (class) — The mesh of a wolf made from `wolf_template`.
- [fort_character](fort_character/README.md) (interface, 35 functions) — The body a player or NPC is controlling right now.
- [stasis_args](stasis_args/README.md) (struct) — Chooses what a character may still do while held by PutInStasis.

## `/Fortnite.com/Marketplace`
- [Module level](Marketplace/README.md) (10 functions, 8 values) — Old names for the sales API that moved to /UnrealEngine.com/Marketplace.

## `/Fortnite.com/Armory`
- [fort_multi_trace_weapon_component](fort_multi_trace_weapon_component/README.md) (class, 1 function) — The component of guns that fire many bullets at once, like shotguns.
- [fort_range_damage_multiplier](fort_range_damage_multiplier/README.md) (struct) — A struct that says how damage scales at one distance.
- [fort_trace_weapon_component](fort_trace_weapon_component/README.md) (class, 37 functions) — Holds every property of a gun. You can change its power, fire rate, magazine, spread and even sounds during play.
- [fort_weapon_component](fort_weapon_component/README.md) (class, 1 function) — The part shared by every kind of gun. Use it to check whether the weapon is out or put away.
- `pistol_template` (class)
- `assault_rifle_template` (class)
- `sub_machine_gun_template` (class)
- `shotgun_template` (class)
- [held_item_template](held_item_template/README.md) (class) — The base prefab for your own held items.

## `/Fortnite.com/Itemization`
- [fort_inventory_component](fort_inventory_component/README.md) (class, 1 function) — The common type of the inventories every player starts with: weapons, building pieces, materials and so on.
- [fort_inventory_weapon_hotbar_component](fort_inventory_weapon_hotbar_component/README.md) (class, 1 function) — The container for a player's weapons and gadgets (the weapon hotbar).
- [fort_inventory_build_hotbar_component](fort_inventory_build_hotbar_component/README.md) (class) — The inventory for the building tools: wall, floor, stairs and roof.
- [fort_inventory_harvest_tool_component](fort_inventory_harvest_tool_component/README.md) (class) — A one-slot inventory that holds the pickaxe.
- [fort_inventory_trap_component](fort_inventory_trap_component/README.md) (class) — The inventory for traps to be placed.
- [fort_inventory_resources_component](fort_inventory_resources_component/README.md) (class) — The inventory for building materials: wood, stone and metal.
- [fort_inventory_ammo_component](fort_inventory_ammo_component/README.md) (class) — The inventory that holds a player's ammo.
- [fort_inventory_currencies_component](fort_inventory_currencies_component/README.md) (class) — The inventory for currencies such as gold.
- [fort_character_pose_modifier](fort_character_pose_modifier/README.md) (class) — The type for choosing how a character holds a custom item.
- [fort_item_owner_pose_modifier_component](fort_item_owner_pose_modifier_component/README.md) (class, 3 functions) — Changes how a character holds an equipped item, such as raising a torch or spreading a map with both hands.
- [fort_item_pickup_interactable_component](fort_item_pickup_interactable_component/README.md) (class, 9 functions) — Lets players pick up an item in the world by walking up and interacting with it.

## `/Fortnite.com/Itemization/FortniteItemCategories`
- [Module level](FortniteItemCategories/README.md) (0 functions, 7 values) — Values that classify items. Put them in `Categories` on an `item_component`.

## `/Fortnite.com/Itemization/FortniteRarities`
- [Module level](FortniteRarities/README.md) (0 functions, 7 values) — Fortnite's rarity values: common to legendary, plus mythic and exotic.

## `/Fortnite.com/FortPlayerUtilities`
- [Module level](FortPlayerUtilities/README.md) (6 functions, 0 values) — A module of functions for respawning players, sending them to the lobby and checking who is spectating.

## `/Fortnite.com/Game`
- [Module level](Game/README.md) (1 function, 0 values) — Gets the `fort_round_manager`, which tells you when rounds start and end, from an entity.
- [elimination_result](elimination_result/README.md) (struct) — Who eliminated whom, as delivered by `EliminatedEvent` of a `fort_character`.
- [fort_round_manager](fort_round_manager/README.md) (interface, 2 functions) — Signals the start and end of each round and tells you which round it is.
- [positional](positional/README.md) (interface, 2 functions) — The interface shared by everything that has a place in the level.
- [healthful](healthful/README.md) (interface, 4 functions) — Reads and directly sets current and maximum health.
- [shieldable](shieldable/README.md) (interface, 6 functions) — Reads and sets current and maximum shield.
- [damageable](damageable/README.md) (interface, 2 functions) — The shared interface of things that can take damage, such as `fort_character` and `objective_device`.
- [healable](healable/README.md) (interface, 2 functions) — The shared interface of things that can be healed.
- [damage_args](damage_args/README.md) (struct) — Passes who, with what and how much to `Damage` in one value.
- [damage_result](damage_result/README.md) (struct) — One hit, as delivered by `DamagedEvent`: the target, the amount, who caused it and whether it hit a weak point.
- [healing_args](healing_args/README.md) (struct) — A struct that passes who, with what, and how much to `Heal`.
- [healing_result](healing_result/README.md) (struct) — Arrives when something is healed: who healed whom, and by how much.
- [game_action_instigator](game_action_instigator/README.md) (interface, 1 function) — Whoever caused some damage or healing. It arrives in results such as damage_result, and you turn it into an `agent` to use it.
- `game_action_causer` (interface)

## `/Fortnite.com/Playspaces`
- [Module level](Playspaces/README.md) (1 function, 0 values) — Gets the `fort_playspace`, which holds the players and teams of the current game, from a Scene Graph entity.
- [fort_playspace](fort_playspace/README.md) (interface, 8 functions) — Holds the list of people playing on the island right now, along with the join and leave events.

## `/Fortnite.com/Teams`
- [team_attitude](team_attitude/README.md) (enum) — How two teams or two agents stand to each other: friendly, neutral or hostile.
- [fort_team_collection](fort_team_collection/README.md) (interface, 6 functions) — Holds all teams on the island. Use it to see who is on which team, move players between teams, and tell friends from enemies.

## `/Fortnite.com/Vehicles`
- [fort_vehicle](fort_vehicle/README.md) (interface, 17 functions) — A vehicle such as a car. It tells you who is riding, how much fuel is left and how fast it goes, and lets you seat, remove or teleport.
- [fort_vehicle_seat](fort_vehicle_seat/README.md) (class, 2 functions) — One seat in a vehicle. You can see who is sitting there and choose the seat an agent takes.

## `/Fortnite.com/UI`
- [Module level](UI/README.md) (3 functions, 0 values) — The module with Fortnite-styled text, buttons and sliders, and the names that point to the parts of the standard HUD.
- [text_button_base](text_button_base/README.md) (class, 3 functions) — The base type of `button_loud`, `button_regular` and `button_quiet`.
- `button_loud` (class)
- `button_regular` (class)
- `button_quiet` (class)
- [fort_hud_controller](fort_hud_controller/README.md) (interface, 6 functions) — Hides and shows the HUD that Fortnite draws itself, such as the health bar and the minimap.
- [hud_element_identifier](hud_element_identifier/README.md) (class) — Type that points at a part of the standard HUD to show or hide.
- [slider_regular](slider_regular/README.md) (class, 9 functions) — Lets a player choose a number by dragging a handle, and shows the value as a number.
- [text_block](text_block/README.md) (class, 6 functions) — Displays text on the screen. Scores, timers and objectives in a HUD built with Verse alone are almost always this widget.

## `/Fortnite.com/UI/Map`
- [Module level](Map/README.md) (3 functions, 0 values) — The module for replacing the minimap and full map from Verse, per player.
- [has_map_member_info](has_map_member_info/README.md) (interface) — Lets each viewer see a map you replaced from Verse with a different zoom or opacity.
- [map_layer](map_layer/README.md) (class, 5 functions) — One map shown to players. It holds who sees it, what it shows, how it looks and its priority.
- [add_map_layer_error](add_map_layer_error/README.md) (class) — The error you get when `AddMapLayer` could not register a map.
- [remove_map_layer_error](remove_map_layer_error/README.md) (class) — The error you get when the map you tried to remove with `RemoveMapLayer` is not registered.
- [map_source](map_source/README.md) (class) — The base type for what a map shows and which area it covers.
- [map_capture_source](map_capture_source/README.md) (class) — Uses a live view of the world from above as the map.
- [map_texture_source](map_texture_source/README.md) (class) — Uses your own image as the map, for hand-drawn maps or a look different from the real scenery.
- [map_material_source](map_material_source/README.md) (class) — Uses a material as the map, for maps that move or change color.
- [map_shape](map_shape/README.md) (enum) — Chooses the shape of the minimap panel. Goes into `Shape` of map_appearance.
- [map_rotation_mode](map_rotation_mode/README.md) (enum) — Chooses whether the minimap rotates with the player.
- [map_zoom](map_zoom/README.md) (class) — The base type for how the minimap is zoomed: by a factor, or to fit everything.
- [map_zoom_fixed](map_zoom_fixed/README.md) (class) — Zooms the minimap by a fixed factor. Larger numbers show a smaller area, enlarged.
- [map_zoom_full_frame](map_zoom_full_frame/README.md) (class) — Fits the entire map into the minimap panel.
- [map_appearance](map_appearance/README.md) (struct) — How a map looks: zoom, shape, rotation and opacity.

## `/Fortnite.com/Progression`
- `fort_quest_category` (class)
- `fort_quest_collection` (class)

## `/Fortnite.com/Devices`
- [Module level](Devices/README.md) (4 functions, 1 value) — The functions and values in `/Fortnite.com/Devices` that belong to no device: spawning props and searching by tag.
- [bank_vault_interface](bank_vault_interface/README.md) (interface, 11 functions) — Lets the same code handle a placed vault and the vault on an armored transport: start and pause it, destroy weakpoints, and learn when it opens.
- [has_spire_functionality](has_spire_functionality/README.md) (interface, 6 functions) — The interface shared by the spire devices: spawning, activating and destroying them.
- [vfx_spawner_device](vfx_spawner_device/README.md) (class, 3 functions) — Places one of the prepared visual effects on the island and lets Verse play or stop it.
- [progress_device_state](progress_device_state/README.md) (enum) — Whether a progress_based_mesh_device is progressing, regressing or paused.
- [progress_based_mesh_device](progress_based_mesh_device/README.md) (class) — Switches meshes as progress goes up or down, for a filling tank or a building that goes up step by step.
- [vote_group_device](vote_group_device/README.md) (class, 6 functions) — Runs one poll: it opens voting, closes it and picks the winning option.
- [vote_option_interface](vote_option_interface/README.md) (interface, 5 functions) — One option of a poll, as you get it when you take all options from a voting group.
- [vote_option_device](vote_option_device/README.md) (class, 5 functions) — One option in a poll. It receives votes, counts them and tells you when it wins.
- [animated_mesh_device](animated_mesh_device/README.md) (class, 3 functions) — Places a skeletal mesh and plays a chosen animation.
- [automated_turret_device](automated_turret_device/README.md) (class, 17 functions) — A stationary turret that finds and shoots targets that come close.
- [carryable_spawner_device](carryable_spawner_device/README.md) (class, 10 functions) — Spawns one object that players can carry.
- [map_controller_device](map_controller_device/README.md) (class, 6 functions) — A device that switches the map of players in a place, for example to a close-up of a smaller area.
- [reboot_van_device](reboot_van_device/README.md) (class, 3 functions) — A Reboot Van that brings eliminated teammates back into the game.
- [reboot_progress_decay_behavior](reboot_progress_decay_behavior/README.md) (enum) — How reboot progress drops when nobody is using the van.
- [reboot_card_purchase_options](reboot_card_purchase_options/README.md) (class) — The price and conditions for buying a Reboot Card.
- [reboot_van_interface](reboot_van_interface/README.md) (interface, 3 functions) — What the stationary and the drivable Reboot Van have in common.
- [post_process_device](post_process_device/README.md) (class, 8 functions) — Fades visual effects such as color changes and blur in and out, for each player separately.
- [advanced_storm_beacon_device](advanced_storm_beacon_device/README.md) (class, 2 functions) — A marker that adjusts one phase of a multi-phase storm.
- [advanced_storm_controller_device](advanced_storm_controller_device/README.md) (class) — A device that creates a battle royale-style storm with several phases, up to 50.
- [basic_storm_controller_device](basic_storm_controller_device/README.md) (class) — A device that creates a storm with a single phase.
- [storm_controller_device](storm_controller_device/README.md) (class, 4 functions) — The parent type for devices that create, remove and place storms.
- [accolades_device](accolades_device/README.md) (class, 3 functions) — Gives Battle Pass XP to players on your island.
- [analytics_device](analytics_device/README.md) (class, 3 functions) — Records moments such as "got this far" or "used this" for analytics.
- [campfire_device](campfire_device/README.md) (class, 5 functions) — A campfire that slowly heals players near it.
- [item_remover_device](item_remover_device/README.md) (class, 3 functions) — Takes items out of a player's inventory, either dropping them or removing them.
- [player_marker_device](player_marker_device/README.md) (class, 5 functions) — Marks a player so that others can follow them on the minimap.
- [prop_mover_device](prop_mover_device/README.md) (class, 11 functions) — Moves a placed prop in a straight line over a set distance, and tells you when it hits a player or another object.
- [real_time_clock_device](real_time_clock_device/README.md) (class, 2 functions) — Sends a signal when a real-world date and time is reached.
- [switch_device](switch_device/README.md) (class, 22 functions) — A switch that remembers whether it is on or off.
- [volume_device](volume_device/README.md) (class, 2 functions) — Reports when someone enters or leaves an area, and can tell you who is inside right now.
- [audio_player_device](audio_player_device/README.md) (class, 9 functions) — Plays sound effects and music. The sound, volume and range are set on the device; from Verse you decide when it plays and for whom.
- [audio_mixer_device](audio_mixer_device/README.md) (class, 5 functions) — Switches the volume of whole categories of sound.
- [elimination_feed_device](elimination_feed_device/README.md) (class, 3 functions) — Sends your own message to the elimination feed.
- [firefly_spawner_device](firefly_spawner_device/README.md) (class, 4 functions) — Spawns fireflies that players can collect, and tells Verse who collected them.
- [end_game_device](end_game_device/README.md) (class, 3 functions) — Ends the current round or the whole game whenever you decide.
- [input_trigger_device](input_trigger_device/README.md) (class, 6 functions) — Tells you when a player presses or releases a key or button, and how long it was held.
- [item_placer_device](item_placer_device/README.md) (class, 2 functions) — Places pickup items in the world. Verse can only enable and disable it.
- [video_player_device](video_player_device/README.md) (class, 14 functions) — Plays videos provided by Fortnite on a screen in your island or on players' displays.
- [changing_booth_device](changing_booth_device/README.md) (class) — A booth where players change their outfit during the game.
- [customizable_light_device](customizable_light_device/README.md) (class, 8 functions) — Turns a placed light on and off, or dims it, in response to what happens in the game.
- [prop_manipulator_device](prop_manipulator_device/README.md) (class, 9 functions) — Hides, shows and restores the health of props in an area or on a list, and empties or refills the resources players can harvest from them.
- [player_counter_device](player_counter_device/README.md) (class, 19 functions) — Counts the players on the island or in an area and tells you whether the number matches a target.
- [race_checkpoint_device](race_checkpoint_device/README.md) (class, 3 functions) — A checkpoint that forms the route of a race.
- [race_manager_device](race_manager_device/README.md) (class, 4 functions) — Runs a race over a set of checkpoints: the start, the laps and the finish.
- [day_night_cycle_mode](day_night_cycle_mode/README.md) (enum) — How a day_sequence_device decides the time of day.
- [day_sequence_blend_mode](day_sequence_blend_mode/README.md) (enum) — How the effect of a day_sequence_device blends at the edge of its volume.
- [day_sequence_device](day_sequence_device/README.md) (class, 5 functions) — Controls the light and atmosphere of the whole island: time of day, sun, fog, sky and clouds.
- [skydome_device](skydome_device/README.md) (class, 2 functions) — Changes the look of the sky, sun, clouds and fog.
- [vfx_creator_device](vfx_creator_device/README.md) (class, 14 functions) — Lets you design your own effect in the Details panel, from particle shapes to colors.
- [gameplay_controls_device](gameplay_controls_device/README.md) (class, 6 functions) — The common parent of devices that change how players control their character.
- `gameplay_controls_side_scroller_device` (class)
- `gameplay_controls_third_person_device` (class)
- [barrier_device](barrier_device/README.md) (class, 5 functions) — Creates a wall that stops player movement and weapon fire.
- [damage_volume_device](damage_volume_device/README.md) (class, 6 functions) — Keeps damaging players, vehicles and creatures inside an area at a regular interval.
- [effect_volume_device](effect_volume_device/README.md) (class, 2 functions) — The common parent of volume devices that affect whatever is inside them.
- [fire_volume_device](fire_volume_device/README.md) (class, 2 functions) — Decides whether things in an area can catch fire, and can ignite or extinguish them from code.
- [mutator_zone_device](mutator_zone_device/README.md) (class, 4 functions) — Changes the rules inside an area, such as gravity, building and weapons.
- [skydive_volume_device](skydive_volume_device/README.md) (class, 4 functions) — Creates a zone that puts players into skydiving and pushes them with wind.
- [player_spawner_device](player_spawner_device/README.md) (class, 3 functions) — Decides where players appear on the island.
- [player_reference_device](player_reference_device/README.md) (class, 8 functions) — Remembers one player and shows their hologram and a stat such as their elimination count.
- [disguise_device](disguise_device/README.md) (class, 8 functions) — Changes a player's look to one you choose.
- [crowd_volume_device](crowd_volume_device/README.md) (class, 2 functions) — Fills an area with a cheering crowd.
- [player_checkpoint_device](player_checkpoint_device/README.md) (class, 5 functions) — Registers, per player, the place where they respawn after being eliminated.
- [hiding_prop_device](hiding_prop_device/README.md) (class, 6 functions) — A prop players can hide inside. They can also travel to another prop while hidden.
- [bouncer_device](bouncer_device/README.md) (class, 2 functions) — Launches players and vehicles that touch it into the air, and tells your code who bounced.
- [crash_pad_device](crash_pad_device/README.md) (class, 2 functions) — A crash pad that launches players high into the air and protects them from fall damage.
- [fishing_zone_device](fishing_zone_device/README.md) (class, 4 functions) — Creates a place to fish, and tells Verse who caught something.
- [water_device](water_device/README.md) (class, 7 functions) — Creates a body of water to swim, fish or drive boats in.
- [dance_mannequin_device](dance_mannequin_device/README.md) (class, 7 functions) — Projects a hologram of a dancing character.
- [creature_manager_device](creature_manager_device/README.md) (class, 2 functions) — Changes the health, damage, speed and more of creatures, one type at a time.
- [creature_placer_device](creature_placer_device/README.md) (class, 3 functions) — Spawns one creature at a chosen place.
- [creature_spawner_device](creature_spawner_device/README.md) (class, 6 functions) — Keeps spawning groups of creatures in waves at a set interval.
- [ai_patrol_path_device](ai_patrol_path_device/README.md) (class, 4 functions) — Creates a patrol route for guards spawned by guard_spawner_device.
- [spire_spike_device](spire_spike_device/README.md) (class, 6 functions) — A pillar that knocks back people who come near.
- [skilled_interaction_device](skilled_interaction_device/README.md) (class, 9 functions) — Shows a timing minigame in which the player stops a moving meter at the right spot.
- [gameplay_camera_device](gameplay_camera_device/README.md) (class, 6 functions) — The type shared by the camera devices that change a player's view.
- [gameplay_camera_fixed_point_device](gameplay_camera_fixed_point_device/README.md) (class) — A camera device that shows the scene from a fixed place, for security-camera views or one view per room.
- [gameplay_camera_first_person_device](gameplay_camera_first_person_device/README.md) (class) — A camera device that gives the player a first-person view.
- [gameplay_camera_fixed_angle_device](gameplay_camera_fixed_angle_device/README.md) (class) — A camera device that follows the player at a fixed angle, for top-down or side-scrolling views.
- [gameplay_camera_orbit_device](gameplay_camera_orbit_device/README.md) (class) — A camera device that follows its target and lets the player rotate around it.
- [service_station_device](service_station_device/README.md) (class, 10 functions) — A station that automatically refuels and repairs vehicles that drive in.
- [character_device](character_device/README.md) (class, 5 functions) — Places one mannequin in the shape of a character that players can interact with and that can emote.
- [item_shop_device](item_shop_device/README.md) (class, 2 functions) — Opens the Fortnite item shop when activated.
- [chair_device](chair_device/README.md) (class, 9 functions) — A chair players can sit on. You can check who is sitting, seat someone from code, or keep them from standing up.
- [hud_controller_device](hud_controller_device/README.md) (class, 6 functions) — Hides or shows parts of the standard HUD, such as the health bar or the minimap, for a team or class.
- [vehicle_mod_box_spawner_device](vehicle_mod_box_spawner_device/README.md) (class, 27 functions) — Spawns boxes that apply a vehicle mod when a vehicle drives into them.
- [vehicle_mod_box_settings](vehicle_mod_box_settings/README.md) (class, 1 function) — Settings that change the color and icon of the boxes that hold vehicle mods.
- `vehicle_spawner_atk_device` (class)
- [vehicle_spawner_baller_device](vehicle_spawner_baller_device/README.md) (class, 1 function) — Spawns a Baller. Respawning and the enter/exit events work as described for vehicle_spawner_device; this type adds energy refills.
- `vehicle_spawner_pickup_truck_device` (class)
- `vehicle_spawner_biplane_device` (class)
- `vehicle_spawner_boat_device` (class)
- `vehicle_spawner_cannon_device` (class)
- `vehicle_spawner_driftboard_device` (class)
- `vehicle_spawner_big_rig_device` (class)
- `vehicle_spawner_sedan_device` (class)
- `vehicle_spawner_quadcrasher_device` (class)
- `vehicle_spawner_shopping_cart_device` (class)
- `vehicle_spawner_surfboard_device` (class)
- `vehicle_spawner_taxi_device` (class)
- [vehicle_spawner_device](vehicle_spawner_device/README.md) (class, 5 functions) — The parent class shared by every device that spawns a vehicle, from cars and bikes to boats.
- `vehicle_spawner_sports_car_device` (class)
- [boost_pad_rocketracing_device](boost_pad_rocketracing_device/README.md) (class, 3 functions) — A pad that speeds up Rocket Racing vehicles driving over it.
- [player_movement_settings_device](player_movement_settings_device/README.md) (class, 9 functions) — Bundles movement settings such as running and jumping, and lets you add them to or remove them from any player.
- [class_selector_ui_device](class_selector_ui_device/README.md) (class, 3 functions) — Shows a screen where players choose their class.
- [popup_dialog_device](popup_dialog_device/README.md) (class, 11 functions) — Shows a window with a title, a description and buttons, and tells you which button the player chose.
- [spawn_on_enable_behavior](spawn_on_enable_behavior/README.md) (enum) — Whether a spawner should spawn as soon as it is enabled. roly_poly_spawner_device uses it.
- [roly_poly_spawner_device](roly_poly_spawner_device/README.md) (class, 7 functions) — Spawns a Roly Poly, a creature that players can ride and roll around in.
- [roly_poly](roly_poly/README.md) (class, 10 functions) — The Roly Poly itself, spawned by roly_poly_spawner_device.
- [nitro_hoop_device](nitro_hoop_device/README.md) (class, 10 functions) — A flaming hoop that accelerates players and vehicles and applies nitro.
- [conversation_device](conversation_device/README.md) (class, 11 functions) — Runs a conversation built in the conversation graph and tells Verse which choice was selected.
- [earth_sprite_device](earth_sprite_device/README.md) (class, 9 functions) — Creates an Earth Sprite that takes a weapon and gives another weapon or item in return.
- [guard_spawner_accuracy](guard_spawner_accuracy/README.md) (enum) — Chooses how often a guard's shots hit. Set it on `Accuracy` of a `guard_spawner_device`.
- [guard_spawner_visibility_range_restriction](guard_spawner_visibility_range_restriction/README.md) (enum) — Chooses whether players can escape a guard by getting far enough away after being spotted.
- [guard_spawner_device](guard_spawner_device/README.md) (class, 16 functions) — Spawns guards that patrol and attack whoever they spot.
- [wilds_plant_device](wilds_plant_device/README.md) (class, 6 functions) — Creates a plant with explosive pods that can be detonated or launched.
- [grind_rail_device](grind_rail_device/README.md) (class, 5 functions) — A rail players can grind on. It reports when a grind starts and ends, and Verse can change its color.
- [vine_rail_device](vine_rail_device/README.md) (class, 4 functions) — A grind rail that looks like a vine.
- [npc_spawner_device](npc_spawner_device/README.md) (class, 8 functions) — Spawns NPCs. A character definition asset decides which NPC appears; from Verse you control when, where, and the cleanup.
- [sentry_device](sentry_device/README.md) (class, 10 functions) — Spawns a bot that guards its position and attacks players who come near.
- [nitro_barrel_spawner_device](nitro_barrel_spawner_device/README.md) (class, 10 functions) — Spawns a barrel that explodes after being launched and applies Nitro to those around it.
- [rift_point_volume_device](rift_point_volume_device/README.md) (class, 5 functions) — Marks the site where one team plants the Rift Point and the other defuses it.
- [down_but_not_out_device](down_but_not_out_device/README.md) (class, 4 functions) — Handles the "down but not out" state between being knocked down and being eliminated.
- [healing_cactus_device](healing_cactus_device/README.md) (class, 4 functions) — Creates a cactus that bears fruit. When the fruit bursts, people nearby are healed.
- [wildlife_spawner_device](wildlife_spawner_device/README.md) (class, 19 functions) — Spawns animals such as boars and wolves.
- [emp_volume_hazard_rocketracing_device](emp_volume_hazard_rocketracing_device/README.md) (class, 3 functions) — A volume that slows Rocket Racing vehicles.
- [scout_spire_device](scout_spire_device/README.md) (class, 10 functions) — A small spire that shoots a laser at people who come near.
- [cinematic_sequence_device](cinematic_sequence_device/README.md) (class, 13 functions) — Plays and stops a sequence made in Sequencer from Verse.
- [bank_vault_device](bank_vault_device/README.md) (class, 14 functions) — A vault door that opens once its glowing weakpoints have been destroyed one after another.
- [hero_chest_rank](hero_chest_rank/README.md) (enum) — How good a hero_chest_device is. From low to high: C, B, A and S.
- [hero_chest_device](hero_chest_device/README.md) (class, 13 functions) — An indestructible chest. You can lock it for everyone or for one person, and its rank decides the loot.
- [overlord_spire_device](overlord_spire_device/README.md) (class, 13 functions) — A boss-class spire with four abilities. Verse can change how strong and how frequent the attacks are.
- [supply_drop_spawner_device](supply_drop_spawner_device/README.md) (class, 6 functions) — Drops a supply crate from the sky on a balloon.
- `vehicle_spawner_octane_device` (class)
- `vehicle_spawner_hammerhead_choppa_device` (class)
- `vehicle_spawner_helicopter_device` (class)
- `vehicle_spawner_heavy_turret_device` (class)
- `vehicle_spawner_siege_cannon_device` (class)
- `vehicle_spawner_ufo_device` (class)
- `vehicle_spawner_tank_device` (class)
- `vehicle_spawner_armored_battle_bus_device` (class)
- `vehicle_spawner_dirtbike_device` (class)
- `vehicle_spawner_nitro_drifter_sedan_device` (class)
- `vehicle_spawner_sportbike_device` (class)
- `vehicle_spawner_valet_suv_device` (class)
- `vehicle_spawner_getaway_device` (class)
- `vehicle_spawner_war_bus_device` (class)
- [vehicle_spawner_drivable_reboot_van_device](vehicle_spawner_drivable_reboot_van_device/README.md) (class, 6 functions) — Spawns a Reboot Van that players can drive, putting the ability to bring back eliminated teammates on wheels.
- `vehicle_spawner_xwing_device` (class)
- `vehicle_spawner_tie_fighter_device` (class)
- `vehicle_spawner_n1_starfighter_device` (class)
- `vehicle_spawner_armored_assault_tank_device` (class)
- `vehicle_spawner_turbolaser_device` (class)
- `vehicle_spawner_df9_device` (class)
- [vehicle_spawner_rocketracing_device](vehicle_spawner_rocketracing_device/README.md) (class) — Spawns a Rocket Racing vehicle. Respawning and the enter/exit events work as described for vehicle_spawner_device.
- [vehicle_spawner_armored_transport_device](vehicle_spawner_armored_transport_device/README.md) (class) — Spawns an armored transport that carries a vault.
- [hive_stash_style](hive_stash_style/README.md) (enum) — What players see inside a hive_stash_device.
- [hive_stash_device](hive_stash_device/README.md) (class, 15 functions) — A strange organic container that players break or open.
- [physics_boulder_device](physics_boulder_device/README.md) (class, 3 functions) — A boulder on a base that can be sent rolling.
- [physics_object_base_device](physics_object_base_device/README.md) (class) — The common parent of physics-driven props such as rolling boulders and falling trees.
- [physics_tree_device](physics_tree_device/README.md) (class, 3 functions) — A tree that can be chopped down. The falling log damages players, vehicles, creatures and structures.
- [stat_creator_device](stat_creator_device/README.md) (class, 9 functions) — Creates your own scoreboard stat, such as experience or gems collected.
- [stat_powerup_device](stat_powerup_device/README.md) (class, 2 functions) — A powerup that raises or lowers a stat, such as a score, for the player who picks it up.
- [health_powerup_device](health_powerup_device/README.md) (class, 2 functions) — A powerup that restores health or shield to the player who picks it up.
- [air_vent_device](air_vent_device/README.md) (class, 3 functions) — Pushes players, vehicles and other objects up into the air.
- [attribute_evaluator_device](attribute_evaluator_device/README.md) (class, 1 function) — Checks whether a player meets conditions such as eliminations or score, and reports pass or fail separately.
- [ball_spawner_device](ball_spawner_device/README.md) (class, 2 functions) — Spawns a ball that players can roll and kick.
- [base_item_spawner_device](base_item_spawner_device/README.md) (class, 2 functions) — The common parent of devices that spawn items.
- [beacon_device](beacon_device/README.md) (class, 5 functions) — Shows where to go next with a visible effect in the world or a marker on the HUD.
- [billboard_device](billboard_device/README.md) (class, 8 functions) — Shows your own text on a billboard in the world.
- [button_device](button_device/README.md) (class, 8 functions) — A button that tells you who pressed it when a player walks up and interacts with it.
- [capture_area_device](capture_area_device/README.md) (class, 17 functions) — Creates an area for teams to fight over or a drop-off point for items.
- [capture_item_spawner_device](capture_item_spawner_device/README.md) (class, 2 functions) — Spawns one item to fight over, such as a flag, and tells you when it is picked up, dropped or captured.
- [channel_device](channel_device/README.md) (class, 1 function) — A relay that passes every signal it receives on to the devices connected to it.
- [class_and_team_selector_device](class_and_team_selector_device/README.md) (class, 6 functions) — Switches a player to the class or team chosen in the editor.
- [class_designer_device](class_designer_device/README.md) (class, 2 functions) — Defines a class, a role that bundles attributes and a loadout, and lets you check who has it.
- [collectible_object_device](collectible_object_device/README.md) (class, 4 functions) — Places an item such as a coin or gem that players collect by touching it, and tells you who collected it.
- [color_changing_tiles_device](color_changing_tiles_device/README.md) (class, 6 functions) — A tile that changes color when a player touches it.
- [conditional_button_device](conditional_button_device/README.md) (class, 16 functions) — A button that works only for players who carry enough of certain items.
- [damage_amplifier_powerup_device](damage_amplifier_powerup_device/README.md) (class, 2 functions) — A powerup that multiplies the damage a player deals for a while, whatever weapon they are using.
- [elimination_manager_device](elimination_manager_device/README.md) (class) — Drops items when a player or target is eliminated, and reports the eliminator and the eliminated player in separate events.
- `experience_settings_device` (class)
- [explosive_device](explosive_device/README.md) (class, 4 functions) — Explodes and damages everything around it when it is destroyed or triggered from code.
- [fuel_pump_device](fuel_pump_device/README.md) (class, 4 functions) — A pump that fuels vehicles. Verse can tell when it runs dry and refill it.
- [grind_powerup_device](grind_powerup_device/README.md) (class) — A powerup that lets players slide on any surface, with visual and audio effects.
- `holoscreen_device` (class)
- [hud_message_device](hud_message_device/README.md) (class, 6 functions) — Shows a short message on screen, to everyone or to one player.
- [item_granter_device](item_granter_device/README.md) (class, 14 functions) — Gives registered items to the player you choose from Verse.
- [item_spawner_device](item_spawner_device/README.md) (class, 6 functions) — Places a registered item in the world and brings it back some time after it is picked up.
- [lock_device](lock_device/README.md) (class, 6 functions) — Locks, unlocks, opens and closes a door from Verse.
- [map_indicator_device](map_indicator_device/README.md) (class, 4 functions) — Shows markers and place names on the minimap and the overview map.
- [matchmaking_portal_device](matchmaking_portal_device/README.md) (class, 2 functions) — A portal that takes players to another island.
- [movement_modulator_speed](movement_modulator_speed/README.md) (class) — Sets how many times faster a player or vehicle moves, and for how many seconds.
- [movement_modulator_impulse](movement_modulator_impulse/README.md) (class) — Sets how hard a player is launched forward and up.
- [movement_modulator_device](movement_modulator_device/README.md) (class, 7 functions) — Speeds up the player or vehicle that steps on it for a while, or launches them forward and up.
- [objective_device](objective_device/README.md) (class, 14 functions) — Places an object to destroy or protect. It has health, which Verse can change, and it can be made invulnerable.
- [perception_trigger_device](perception_trigger_device/README.md) (class, 4 functions) — A trigger driven by line of sight. It reports separately when a player looks at the device and when the device can see a player.
- [pinball_bumper_device](pinball_bumper_device/README.md) (class, 3 functions) — A bumper that knocks back people who hit it.
- [pinball_flipper_device](pinball_flipper_device/README.md) (class, 3 functions) — A rotating paddle that launches people who touch it.
- [powerup_device](powerup_device/README.md) (class, 10 functions) — The parent type for powerups that give an effect when picked up.
- [prop_o_matic_manager_device](prop_o_matic_manager_device/README.md) (class, 7 functions) — Sets the rules for the Prop-O-Matic, the weapon that disguises players as props, including when disguised players are revealed.
- [prop_spawner_base_device](prop_spawner_base_device/README.md) (class, 4 functions) — The parent of devices that spawn a set object and can remove everything they spawned.
- [pulse_trigger_device](pulse_trigger_device/README.md) (class, 12 functions) — Sends a pulse along the ground that damages players it hits.
- [radio_device](radio_device/README.md) (class, 7 functions) — A radio that plays music provided by Fortnite, either from where it stands or from registered players.
- [rng_device](rng_device/README.md) (class, 4 functions) — Picks a number like a die and tells you whether it won or lost.
- [round_settings_device](round_settings_device/README.md) (class, 7 functions) — Tells you when a round starts, ends a round with a chosen team as the winner, and opens or closes matchmaking.
- [score_manager_device](score_manager_device/README.md) (class, 10 functions) — Adds points to a player's score. Verse can change the number of points before every award.
- [shooting_range_target_device](shooting_range_target_device/README.md) (class, 7 functions) — A shooting target that pops up and lies down.
- [shooting_range_target_track_device](shooting_range_target_track_device/README.md) (class, 13 functions) — A shooting target that moves along a rail.
- [support_a_creator_device](support_a_creator_device/README.md) (class) — Used to open the Support-A-Creator dialog box.
- `sword_in_the_stone_device` (class)
- [team_settings_and_inventory_device](team_settings_and_inventory_device/README.md) (class, 6 functions) — Handles one team: it tells you about eliminations, spawns and running out of respawns, and can make the team win the round.
- [teleporter_device](teleporter_device/README.md) (class, 8 functions) — Moves players and props to another place in an instant.
- [timed_objective_device](timed_objective_device/README.md) (class, 10 functions) — Creates an objective such as planting and defusing a bomb: a timer is started, and the other side tries to stop it before it completes.
- [timer_device](timer_device/README.md) (class, 23 functions) — A timer for countdowns and for measuring how long something takes.
- [tracker_device](tracker_device/README.md) (class, 23 functions) — Gives each player a goal such as "gather 3 herbs", shows the progress on the HUD and tells you when it is reached.
- [trick_tile_device](trick_tile_device/README.md) (class, 10 functions) — A trap that removes the floor or wall tile it is attached to.
- [trigger_base_device](trigger_base_device/README.md) (class, 10 functions) — The parent type for triggers. It holds what they share: the count limit, the cooldown and the delay.
- [trigger_device](trigger_device/README.md) (class, 1 function) — Sends a signal to whatever is connected to it, either when someone steps on it or when your code triggers it.
- [vending_machine_device](vending_machine_device/README.md) (class, 4 functions) — A machine that exchanges the items in it for resources.
- [visual_effect_powerup_device](visual_effect_powerup_device/README.md) (class) — A powerup that makes the player who picks it up glow or gives them an outline.
- [signal_remote_manager_device](signal_remote_manager_device/README.md) (class, 2 functions) — Receives the buttons of the *Signal Remote* item.
- [creative_device](creative_device/README.md) (class, 18 functions) — Base class for turning your own Verse logic into a device you can place in a level.
- [creative_device_base](creative_device_base/README.md) (class, 1 function) — The common parent of built-in devices, such as buttons and triggers, and the creative_device you write yourself.
- [creative_device_asset](creative_device_asset/README.md) (class) — An internal type that represents a device asset.
- [creative_object](creative_object/README.md) (class, 13 functions) — The common parent of devices and props. Reading the position, moving and tagging work the same way on both.
- [creative_object_interface](creative_object_interface/README.md) (interface, 2 functions) — The interface for things that have a position and tags.
- [creative_prop](creative_prop/README.md) (class, 19 functions) — Controls a prop placed on the island from Verse.
- [creative_prop_asset](creative_prop_asset/README.md) (class) — The asset that a prop spawned from code is made from.
- [spawn_prop_result](spawn_prop_result/README.md) (enum) — Whether SpawnProp worked, and why if it did not.
- [device_ai_interaction_result](device_ai_interaction_result/README.md) (struct) — The pair of "who" and "to whom" sent by events of devices that spawn guards and animals.
- [carryable_spawner_agent_impact_result](carryable_spawner_agent_impact_result/README.md) (struct) — Who was hit by a carryable object, who threw it, and the damage.
- [move_to_result](move_to_result/README.md) (enum) — Tells whether `MoveTo` of a prop or device reached its destination.

## `/Fortnite.com/Devices/Patchwork`
- [patchwork_device](patchwork_device/README.md) (class, 2 functions) — Common parent of the 16 Patchwork devices for building music.
- `drum_sequencer_device` (class)
- `lfo_modulator_device` (class)
- `speaker_device` (class)
- `distortion_effect_device` (class)
- `music_manager_device` (class)
- `instrument_player_device` (class)
- `note_sequencer_device` (class)
- `note_trigger_device` (class)
- `omega_synthesizer_device` (class)
- `value_setter_device` (class)
- `echo_effect_device` (class)
- `step_modulator_device` (class)
- `drum_player_device` (class)
- `note_progressor_device` (class)
- `cable_splitter_device` (class): see [patchwork_device](patchwork_device/README.md)
- `song_sync_device` (class): see [patchwork_device](patchwork_device/README.md)

## `/Fortnite.com/Devices/CreativeAnimation`
- [cubic_bezier_parameters](cubic_bezier_parameters/README.md) (struct) — Four numbers that shape how a prop speeds up and slows down, the same way as `cubic-bezier()` in CSS.
- [keyframe_delta](keyframe_delta/README.md) (struct) — One step of a prop's movement: how far to go from where it is, and how many seconds to take.
- [animation_mode](animation_mode/README.md) (enum) — Whether a prop's movement plays once, goes back and forth or repeats.
- [animation_controller_state](animation_controller_state/README.md) (enum) — What a prop's animation is doing now. `GetState()` on animation_controller returns it.
- [await_next_keyframe_result](await_next_keyframe_result/README.md) (enum) — Why `AwaitNextKeyframe()` on animation_controller returned.
- [animation_controller](animation_controller/README.md) (class, 7 functions) — Moves a prop along a path you set: a platform that goes back and forth, a spinning obstacle, an opening gate, all without code that runs every frame.

## `/Fortnite.com/Devices/CreativeAnimation/InterpolationTypes`
- [Module level](InterpolationTypes/README.md) (0 functions, 5 values) — Five ready-made ways for a prop to speed up and slow down.

## `/Fortnite.com/Items`
- [List of items and how to give them](Items/README.md) (319 classes) — List of the 319 item classes other than weapons, such as healing, ammo, food and keys, and how to give them to players.
- `Bandage_BR_PreSeason_Common` (class)
- [CeilingZapper_BR_CH4MS1_Rare](CeilingZapper_BR_CH4MS1_Rare/README.md) (class) — Deprecated. Use `CeilingZapper_OG_CH1S1_Rare` instead.
- [CeilingZapper_BR_CH1S1_Rare](CeilingZapper_BR_CH1S1_Rare/README.md) (class) — Deprecated. Use `CeilingZapper_OG_CH1S1_Rare` instead.
- `ChugJug_BR_CH1S2_Legendary` (class)
- [Grenade_BR_CH4MS1_Common](Grenade_BR_CH4MS1_Common/README.md) (class) — Deprecated. Use `Grenade_OG_CH1S1_Common` instead.
- `MedKit_BR_PreSeason_Uncommon` (class)
- `ShieldPotion_BR_PreSeason_Rare` (class)
- `SmallShieldPotion_BR_CH1S2_Uncommon` (class)
- `SpeedBoostLow_Creative_V1_Uncommon` (class)
- `SpeedBoostMedium_Creative_V1_Rare` (class)
- `SpeedBoostHigh_Creative_V1_Epic` (class)
- [WallDynamo_BR_CH4MS1_Rare](WallDynamo_BR_CH4MS1_Rare/README.md) (class) — Deprecated. Use `WallDynamo_OG_CH1S1_Rare` instead.
- [WallDynamo_BR_CH1S1_Rare](WallDynamo_BR_CH1S1_Rare/README.md) (class) — Deprecated. Use `WallDynamo_OG_CH1S1_Rare` instead.
- [telekineticon_hold_point](telekineticon_hold_point/README.md) (enum) — Chooses where on an object it is held from a distance.
- [telekineticon_hold_orientation](telekineticon_hold_orientation/README.md) (enum) — Chooses whether an object held from a distance keeps its orientation or turns freely.
- [telekineticon_component](telekineticon_component/README.md) (class, 2 functions) — The component of a tool that grabs and lifts things from a distance.

## `/Fortnite.com/Weapons`
- [List of weapons and how to give them](Weapons/README.md) (1133 classes) — List of the 1133 Fortnite weapon classes, and how to give them to players.
- [BurstAssaultRifle_BR_CH4MS1_Common](BurstAssaultRifle_BR_CH4MS1_Common/README.md) (class) — Deprecated. Use `BurstAssaultRifle_OG_CH1S1_Common` instead.
- [BurstAssaultRifle_BR_CH4MS1_Uncommon](BurstAssaultRifle_BR_CH4MS1_Uncommon/README.md) (class) — Deprecated. Use `BurstAssaultRifle_OG_CH1S1_Uncommon` instead.
- [BurstAssaultRifle_BR_CH4MS1_Rare](BurstAssaultRifle_BR_CH4MS1_Rare/README.md) (class) — Deprecated. Use `BurstAssaultRifle_OG_CH1S1_Rare` instead.
- [BurstAssaultRifle_BR_CH4MS1_Epic](BurstAssaultRifle_BR_CH4MS1_Epic/README.md) (class) — Deprecated. Use `BurstAssaultRifle_OG_CH1S1_Epic` instead.
- [BurstAssaultRifle_BR_CH4MS1_Legendary](BurstAssaultRifle_BR_CH4MS1_Legendary/README.md) (class) — Deprecated. Use `BurstAssaultRifle_OG_CH1S1_Legendary` instead.
- `DragonsBreathShotgun_BR_CH2S5_Epic` (class)
- `DragonsBreathShotgun_BR_CH2S5_Legendary` (class)
- `EightBitShotgun_BR_CH7S4_Common` (class)
- `EightBitShotgun_BR_CH7S4_Uncommon` (class)
- `EightBitShotgun_BR_CH7S4_Rare` (class)
- `EightBitShotgun_BR_CH7S4_Epic` (class)
- `EightBitShotgun_BR_CH7S4_Legendary` (class)
- [GuidedMissile_BR_CH4MS1_Epic](GuidedMissile_BR_CH4MS1_Epic/README.md) (class) — Deprecated. Use `GuidedMissile_OG_CH1S3_Epic` instead.
- [GuidedMissile_BR_CH4MS1_Legendary](GuidedMissile_BR_CH4MS1_Legendary/README.md) (class) — Deprecated. Use `GuidedMissile_OG_CH1S3_Legendary` instead.
- `OverclockedEightBitShotgun_BR_CH7S4_Exotic` (class)
- [PumpShotgun_BR_CH4MS1_Common](PumpShotgun_BR_CH4MS1_Common/README.md) (class) — Deprecated. Use `PumpShotgun_OG_CH1S1_Common` instead.
- [PumpShotgun_BR_CH4MS1_Uncommon](PumpShotgun_BR_CH4MS1_Uncommon/README.md) (class) — Deprecated. Use `PumpShotgun_OG_CH1S1_Uncommon` instead.
- [PumpShotgun_BR_CH4MS1_Rare](PumpShotgun_BR_CH4MS1_Rare/README.md) (class) — Deprecated. Use `PumpShotgun_OG_CH1S3_Rare` instead.
- [PumpShotgun_BR_CH4MS1_Epic](PumpShotgun_BR_CH4MS1_Epic/README.md) (class) — Deprecated. Use `PumpShotgun_OG_CH1S6_Epic` instead.
- [PumpShotgun_BR_CH4MS1_Legendary](PumpShotgun_BR_CH4MS1_Legendary/README.md) (class) — Deprecated. Use `PumpShotgun_OG_CH1S6_Legendary` instead.
- [ExoticReconBow_BR_CH7S2_Exotic](ExoticReconBow_BR_CH7S2_Exotic/README.md) (class) — Deprecated. Use `ReconBow_BR_CH7S2_Exotic` instead.
- [Revolver_BR_CH4MS1_Common](Revolver_BR_CH4MS1_Common/README.md) (class) — Deprecated. Use `Revolver_OG_CH1S1_Common` instead.
- [Revolver_BR_CH4MS1_Uncommon](Revolver_BR_CH4MS1_Uncommon/README.md) (class) — Deprecated. Use `Revolver_OG_CH1S1_Uncommon` instead.
- [Revolver_BR_CH4MS1_Rare](Revolver_BR_CH4MS1_Rare/README.md) (class) — Deprecated. Use `Revolver_OG_CH1S1_Rare` instead.
- [Revolver_BR_CH4MS1_Epic](Revolver_BR_CH4MS1_Epic/README.md) (class) — Deprecated. Use `Revolver_OG_CH1S1_Epic` instead.
- [Revolver_BR_CH4MS1_Legendary](Revolver_BR_CH4MS1_Legendary/README.md) (class) — Deprecated. Use `Revolver_OG_CH1S1_Legendary` instead.
- [SubmachineGun_BR_CH4MS1_Common](SubmachineGun_BR_CH4MS1_Common/README.md) (class) — Deprecated. Use `SubmachineGun_OG_CH1S1_Common` instead.
- [SubmachineGun_BR_CH4MS1_Uncommon](SubmachineGun_BR_CH4MS1_Uncommon/README.md) (class) — Deprecated. Use `SubmachineGun_OG_CH1S1_Uncommon` instead.
- [SubmachineGun_BR_CH4MS1_Rare](SubmachineGun_BR_CH4MS1_Rare/README.md) (class) — Deprecated. Use `SubmachineGun_OG_CH1S1_Rare` instead.
- [VanguardBurstRifle_BR_CH7S3_Common](VanguardBurstRifle_BR_CH7S3_Common/README.md) (class) — Deprecated. Use `SurgicalBurstRifle_BR_CH7S3_Common` instead.
- [VanguardBurstRifle_BR_CH7S3_Uncommon](VanguardBurstRifle_BR_CH7S3_Uncommon/README.md) (class) — Deprecated. Use `SurgicalBurstRifle_BR_CH7S3_Uncommon` instead.
- [VanguardBurstRifle_BR_CH7S3_Rare](VanguardBurstRifle_BR_CH7S3_Rare/README.md) (class) — Deprecated. Use `SurgicalBurstRifle_BR_CH7S3_Rare` instead.
- [VanguardBurstRifle_BR_CH7S3_Epic](VanguardBurstRifle_BR_CH7S3_Epic/README.md) (class) — Deprecated. Use `SurgicalBurstRifle_BR_CH7S3_Epic` instead.
- [VanguardBurstRifle_BR_CH7S3_Legendary](VanguardBurstRifle_BR_CH7S3_Legendary/README.md) (class) — Deprecated. Use `SurgicalBurstRifle_BR_CH7S3_Legendary` instead.
- [Zapotron_OG_CH1S1_Legendary](Zapotron_OG_CH1S1_Legendary/README.md) (class) — Deprecated. Use `Zapotron_OG_CH1S2_Legendary` instead.

## `/Fortnite.com/LootPools`
- `fort_loot_pool_chest` (class)
- `fort_loot_pool_chest_rare` (class)
- `fort_loot_pool_ammo_box` (class)
- `fort_loot_pool_ammo_box_rare` (class)
- `fort_loot_pool_supply_drop` (class)
- `fort_loot_pool_food_box` (class)

## `/Fortnite.com/AI`
- [Module level](AI/README.md) (2 functions, 0 values) — The module for controlling NPCs: behavior classes, moving and attacking, what an NPC has noticed, and Sidekicks.
- [ai_action_error_type](ai_action_error_type/README.md) (enum) — Why an action by a guard NPC failed: attacking, jumping, reviving and so on.
- [focus_interface](focus_interface/README.md) (interface, 1 function) — Keeps an NPC looking at a place or a person.
- [fort_leashable](fort_leashable/README.md) (interface, 3 functions) — Keeps a guard NPC near a place or a person.
- [guard_actions_component](guard_actions_component/README.md) (class, 11 functions) — Makes a guard NPC attack, crouch, jump, roam and more.
- [guard_awareness_component](guard_awareness_component/README.md) (class, 1 function) — Tells how alert a guard is and whom it sees as the main threat.
- [navigation_result](navigation_result/README.md) (enum) — How a move with `NavigateTo` on navigatable ended.
- [navigation_action_error_type](navigation_action_error_type/README.md) (enum) — Why an NPC did not reach its destination.
- [navigation_action_success_type](navigation_action_success_type/README.md) (enum) — Tells whether a successful move took the NPC all the way or only as far as it could go.
- [movement_type](movement_type/README.md) (enum) — How fast an NPC should move: walk, run or sprint.
- [navigatable](navigatable/README.md) (interface, 5 functions) — Makes an NPC walk, wait or change speed.
- [npc_actions_component](npc_actions_component/README.md) (class, 5 functions) — Makes an NPC walk, turn and stop. It works for custom, guard and wildlife NPCs alike.
- [npc_awareness_component](npc_awareness_component/README.md) (class) — Tells you who an NPC has noticed. It also has the events for finding, losing, hearing and being touched by someone.
- [npc_behavior](npc_behavior/README.md) (class, 5 functions) — The base class for writing how an NPC acts in Verse.
- [guard_alert_level](guard_alert_level/README.md) (enum) — Four levels that describe how much a guard has noticed.
- [npc_target_info](npc_target_info/README.md) (class) — What an NPC knows about one target: who it is, whether it is in view, friend or enemy, and where it was last seen.
- [sidekick_mood](sidekick_mood/README.md) (enum) — A Sidekick's mood. It changes how the Sidekick stands and moves.
- [sidekick_reaction](sidekick_reaction/README.md) (enum) — The reactions you can ask a Sidekick to play.
- [sidekick_component](sidekick_component/README.md) (class, 2 functions) — Sets a Sidekick's mood and has it react: cheer, dance and so on.
- [npc_sidekick_component](npc_sidekick_component/README.md) (class, 3 functions) — Controls a Sidekick that you spawned as an NPC.
- [equipped_sidekick_component](equipped_sidekick_component/README.md) (class, 3 functions) — Controls the Sidekick a player brings along.
- [spark_mode_component](spark_mode_component/README.md) (class) — Controls how a Sidekick turns into a floating spark: watch for it, or keep it that way.

## `/Fortnite.com/AI/movement_types`
- [Module level](movement_types/README.md) (0 functions, 2 values) — An old module that held the movement types as values.

## `/Fortnite.com/Animation`

## `/Fortnite.com/Animation/PlayAnimation`
- [play_animation_result](play_animation_result/README.md) (enum) — How an animation ended: played through, or cut off.
- [play_animation_layer](play_animation_layer/README.md) (enum) — Which part of the body an animation plays on: the whole body or only the upper half.
- [play_animation_controller](play_animation_controller/README.md) (interface, 2 functions) — Plays an animation of your choice on a player's or NPC's character: a pose, a greeting, a ritual.
- [play_animation_instance](play_animation_instance/README.md) (class, 4 functions) — One running animation. Use it to stop the animation, wait for the end or check how far along it is.
- [play_animation_state](play_animation_state/README.md) (enum) — Where an animation is right now. `GetState()` on play_animation_instance returns it.

## `/Fortnite.com/Assets`

## `/Fortnite.com/Abilities`
- [Module level](Abilities/README.md) (0 functions, 1 value) — Deprecated. Use `fort_self_ability_target_query` instead.
- [fort_item_ability_component](fort_item_ability_component/README.md) (class, 2 functions) — Gives abilities (ability) to an item held in the hand.
- [projectile_impact_result](projectile_impact_result/README.md) (struct) — Where a projectile hit and what it hit. It arrives on `OnImpactEvent` of fort_projectile_component.
- [fort_projectile_component](fort_projectile_component/README.md) (class, 7 functions) — Sets the speed, gravity and range of a flying projectile and tells you when it hits.
- [projectile_template](projectile_template/README.md) (class) — The base entity for a projectile prefab.
- [fort_template_ability_effect](fort_template_ability_effect/README.md) (class) — The effect entity created each time a fort_template_ability is used.
- [fort_template_ability_effect_component](fort_template_ability_effect_component/README.md) (class, 4 functions) — The component that runs the parts of a fort_template_ability on time.
- [fort_template_ability](fort_template_ability/README.md) (class, 3 functions) — An ability you build by listing what happens at which second.
- [fort_ability_attach_socket](fort_ability_attach_socket/README.md) (enum) — Chooses the body part an ability's particles attach to.
- [fort_ability_point](fort_ability_point/README.md) (class, 1 function) — A part that runs your own Verse once at a set time in an ability.
- [fort_ability_span](fort_ability_span/README.md) (class, 2 functions) — A part that runs your own Verse at the start and end of a stretch of an ability.
- [fort_ability_attribute](fort_ability_attribute/README.md) (enum) — The values an ability can change. Goes into `Attribute` of fort_attribute_modifier.
- [fort_ability_attribute_modifier](fort_ability_attribute_modifier/README.md) (enum) — How an attribute is changed: add, multiply or replace.
- [fort_attribute_modifier](fort_attribute_modifier/README.md) (struct) — A struct that says which value to change, how, and by how much.
- [fort_ability_attribute_modifier_span](fort_ability_attribute_modifier_span/README.md) (class) — A part that changes speed, gravity, or maximum health and shield during a stretch of an ability.
- [fort_ability_attribute_modifier_point](fort_ability_attribute_modifier_point/README.md) (class) — A part that changes speed, maximum health and so on for a set number of seconds from one moment.
- [fort_damage_behavior](fort_damage_behavior/README.md) (enum) — Decides whether an ability's damage reduces health or shield.
- [fort_ability_damage_point](fort_ability_damage_point/README.md) (class) — A part that damages the targets at a set time in an ability.
- [fort_ability_timeline_element_point](fort_ability_timeline_element_point/README.md) (class) — The base type for things that happen at one moment of an ability.
- [fort_ability_particle_system_element_point](fort_ability_particle_system_element_point/README.md) (class) — A part that plays particles once at a set time in an ability.
- [fort_ability_sound_element_point](fort_ability_sound_element_point/README.md) (class) — A part that plays a sound at a set time in an ability.
- [fort_ability_status_effect_point](fort_ability_status_effect_point/README.md) (class) — The base of the parts that apply status effects such as burning.
- [fort_ability_status_effect_burn_point](fort_ability_status_effect_burn_point/README.md) (class) — A part that sets the target on fire and deals damage little by little.
- [fort_ability_status_effect_removal_point](fort_ability_status_effect_removal_point/README.md) (class) — A part that clears chosen kinds of status effects from the target.
- [fort_ability_timeline_element_span](fort_ability_timeline_element_span/README.md) (class) — The base type for things that last over a stretch of an ability.
- [fort_ability_animation_element_span](fort_ability_animation_element_span/README.md) (class) — A part that plays an animation on the character during an ability.
- [fort_ability_particle_system_element_span](fort_ability_particle_system_element_span/README.md) (class) — A part that keeps particles on a body part, such as a hand or the head, for a stretch of time.
- [fort_ability_sound_element_span](fort_ability_sound_element_span/README.md) (class) — A part that plays a sound over a stretch of an ability.
- [fort_heal_behavior](fort_heal_behavior/README.md) (enum) — Decides whether an ability's healing restores health or shield.
- [fort_ability_heal_point](fort_ability_heal_point/README.md) (class) — A part that heals the targets at a set time in an ability.
- [fort_ability_projectile_point](fort_ability_projectile_point/README.md) (class) — A part that fires one flying projectile at a set time in an ability.
- [fort_target_query_affiliation](fort_target_query_affiliation/README.md) (enum) — Chooses friends, neutrals or enemies as targets of an ability.
- [fort_reticle_ability_target_query](fort_reticle_ability_target_query/README.md) (class) — Targets whoever is under the reticle.
- [fort_wedge_ability_target_query](fort_wedge_ability_target_query/README.md) (class) — Targets everyone inside a wedge in front.
