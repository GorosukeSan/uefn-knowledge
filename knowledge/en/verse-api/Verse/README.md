# Verse (`/Verse.org`) API index

> Summary: The core Verse types and functions: entities, components, events, math, collision and more, listed by module under `/Verse.org`.
> Applies to: UEFN v44.10 | Module:

## `/Verse.org/Progression`
- [quest_participant_info](quest_participant_info/README.md) (class, 3 functions) — Three switches that describe how someone takes part: whether they advance the quest, observe it, and receive its rewards.
- [quest_membership](quest_membership/README.md) (class) — One record of who takes part in which quest, and in what role.
- [quest_error](quest_error/README.md) (class) — The base class for errors that refuse joining or leaving a quest.
- [quest](quest/README.md) (class, 8 functions) — A goal that people can join and leave. It inherits from objective and adds who takes part and which collection it belongs to.
- [quest_complete_event_data](quest_complete_event_data/README.md) (struct) — What `CompleteEvent` on a quest_collection sends: the completed quest and the reason.
- [quest_collection](quest_collection/README.md) (class, 3 functions) — A set that quests live in. It holds who has joined which quest.
- [quest_membership_complete_event_data](quest_membership_complete_event_data/README.md) (struct) — What `CompleteEvent` on a quest_participant sends: the membership in the completed quest and the reason.
- [quest_participant](quest_participant/README.md) (class, 3 functions) — A participant that joins quests. It can be one player, or a whole team treated as one.
- [agent_quest_participant](agent_quest_participant/README.md) (class) — The class that represents one `agent`, such as a player or an NPC, as a participant in quests.
- [has_objective](has_objective/README.md) (interface, 1 function) — An interface meaning "holds one objective inside".
- [objective_state](objective_state/README.md) (enum) — The stage an objective is in. Read it from `State`.
- [has_objective_contributors](has_objective_contributors/README.md) (interface, 2 functions) — An interface that lets an objective record who is advancing it.
- [objective_error](objective_error/README.md) (class) — The base class for errors that refuse to start, stop or complete an objective.
- [complete_objective_reason](complete_objective_reason/README.md) (class) — The base class for why an objective or quest completed.
- [succeed_objective_reason](succeed_objective_reason/README.md) (class) — The reason meaning the goal was reached.
- [fail_objective_reason](fail_objective_reason/README.md) (class) — The reason meaning the goal can no longer be reached.
- [objective_complete_event_data](objective_complete_event_data/README.md) (struct) — What `CompleteEvent` on an objective sends: the completed objective and the reason.
- [objective](objective/README.md) (class, 11 functions) — The base class for a trackable goal such as "collect 5" or "hold the point".

## `/Verse.org/SceneGraph`
- [Module level](SceneGraph/README.md) (4 functions, 0 values) — The module of Scene Graph types and functions, built around `entity` and `component`.
- [entity_streaming_policy](entity_streaming_policy/README.md) (enum) — An enum for when an `entity` is loaded for a player.
- [children_streaming_policy](children_streaming_policy/README.md) (enum) — An enum for whether child entities load together with their parent or separately.
- [execution_listenable](execution_listenable/README.md) (class, 2 functions) — The type of events that arrive every frame, before or after physics.
- [easing_window](easing_window/README.md) (struct) — The setting for how long, and with what easing curve, an animation blends in or out.
- [easeable](easeable/README.md) (interface, 1 function) — The interface for ending an animation smoothly instead of cutting it off.
- [component](component/README.md) (class, 10 functions) — The base class for the parts you attach to an `entity`.
- [scene_event](scene_event/README.md) (interface) — The type for notifications that travel along the entity hierarchy.
- [entity](entity/README.md) (class, 44 functions) — The base object of a scene. An `entity` is only a container: you give it looks and behavior by adding `component`s, and build larger things by parenting entities to each other.
- [entity_prefab](entity_prefab/README.md) (class) — The type that refers to a prefab made in the editor.
- [entity_handle](entity_handle/README.md) (class, 1 function) — A reference to a particular `entity`. `GetEntity[]` returns the `entity` it refers to.
- [icon_component](icon_component/README.md) (class, 2 functions) — Gives an entity a picture. It represents the entity in inventories and shops.
- [origin](origin/README.md) (interface, 1 function) — The type for anything that can be the reference point of an entity's position.
- [entity_origin](entity_origin/README.md) (class, 1 function) — A wrapper for using an entity as a reference point.
- [rarity](rarity/README.md) (class) — The base type of rarity values. All five rarities belong to it.
- [uncommon_rarity](uncommon_rarity/README.md) (class) — The second lowest rarity: uncommon, green.
- [rare_rarity](rare_rarity/README.md) (class) — The middle of the five rarities: rare, blue.
- [epic_rarity](epic_rarity/README.md) (class) — The second highest rarity: epic, purple.
- [legendary_rarity](legendary_rarity/README.md) (class) — The highest rarity: legendary, gold.
- [rarity_component](rarity_component/README.md) (class, 2 functions) — Gives an entity a rarity. Use the rank of an item for prices, frame colors or loot weights.
- [stackable_component](stackable_component/README.md) (class, 7 functions) — Lets items of the same kind merge into one and be held as a count, such as "30 bullets".
- [change_stack_size_result](change_stack_size_result/README.md) (class) — Tells you a stack's count before and after a change.
- [change_max_stack_size_result](change_max_stack_size_result/README.md) (class) — Tells you that a stack's limit changed.
- [has_merge_rules](has_merge_rules/README.md) (interface, 2 functions) — An interface for adding your own conditions to merging items.
- [basic_stackable_component](basic_stackable_component/README.md) (class, 2 functions) — The standard component that lets an item be held as a stack, such as "3 potions".
- [tick_events](tick_events/README.md) (class) — Lets you run code every frame either before or after physics.
- [transform_component](transform_component/README.md) (class) — The part that holds an entity's position, rotation and scale.
- [camera_body](camera_body/README.md) (class) — The settings of a real camera's body: sensor size, ISO and shutter speed.
- [camera_component](camera_component/README.md) (class, 2 functions) — The base of every Scene Graph camera. It shows the scene from where its entity stands, and also decides how to blend with other cameras.
- [camera_director_component](camera_director_component/README.md) (class, 1 function) — Chooses which camera is shown, by priority.
- [camera_lens](camera_lens/README.md) (class) — The lens of a physical camera. It decides how wide the view is and how it blurs.
- [camera_modifier_stack](camera_modifier_stack/README.md) (class, 1 function) — The type for an ordered stack of camera modifiers.
- [camera_modifier](camera_modifier/README.md) (class, 1 function) — The base for parts that change what a camera shows.
- [camera_projection_mode](camera_projection_mode/README.md) (enum) — Whether a camera draws with perspective or without it.
- [camera_state](camera_state/README.md) (class) — Everything about how a camera sees at one moment, from position and rotation to the lens.
- [camera_transition_initial_orientation](camera_transition_initial_orientation/README.md) (enum) — Which way the incoming camera faces first after a switch.
- [camera_transition](camera_transition/README.md) (class) — How one camera blends into another, and for how many seconds.
- [camera_mode_blend](camera_mode_blend/README.md) (class) — The base class for how one camera blends into another.
- `camera_mode_blend_pop` (class)
- [camera_mode_blend_linear](camera_mode_blend_linear/README.md) (class) — A blend that moves between two cameras at the same speed from start to finish.
- `camera_mode_blend_smoothstep` (class)
- `camera_mode_blend_smootherstep` (class)
- [camera_mode_blend_orbit](camera_mode_blend_orbit/README.md) (class) — A blend that swings around the camera's pivot point.
- [orthographic_camera_component](orthographic_camera_component/README.md) (class) — A camera without perspective. Near and far objects appear the same size.
- [perspective_camera_component](perspective_camera_component/README.md) (class) — An ordinary camera, where distant objects look smaller.
- [physical_camera_component](physical_camera_component/README.md) (class) — A camera whose view is set like a real one, by sensor size and lens focal length.
- [skeletal_animation](skeletal_animation/README.md) (class, 1 function) — The type for an animation asset that moves a skeleton, such as a character's.
- [play_skeletal_animation_result](play_skeletal_animation_result/README.md) (struct) — The return value of `PlaySkeletalAnimation[]`.
- [skeleton](skeleton/README.md) (class) — The skeleton of a character or similar mesh: a collection of bones that a skeletal_animation moves.
- [basic_interactable_component](basic_interactable_component/README.md) (class, 4 functions) — An interactable_component with settings for holding, cooldowns and a limited number of uses.
- [interactable_component](interactable_component/README.md) (class, 10 functions) — Shows an interaction prompt to people nearby and accepts the interaction.
- [interactable_cooldown](interactable_cooldown/README.md) (class) — The shared cooldown for a basic_interactable_component.
- [interactable_cooldown_per_agent](interactable_cooldown_per_agent/README.md) (class, 2 functions) — The per-person cooldown for a basic_interactable_component.
- [interactable_duration](interactable_duration/README.md) (class, 2 functions) — The basic_interactable_component setting that turns a press into a hold.
- [interactable_success_limit](interactable_success_limit/README.md) (class, 1 function) — The basic_interactable_component setting that disables it after a number of successes.
- [capsule_light_component](capsule_light_component/README.md) (class) — A light that shines in all directions from a long, thin source, such as a fluorescent or neon tube.
- [collision_interaction](collision_interaction/README.md) (enum) — How two objects react when they meet: ignore each other, detect the overlap only, or collide.
- [collision_channel](collision_channel/README.md) (class) — The type that says which group an object belongs to for collision.
- [collision_channel_to_interaction](collision_channel_to_interaction/README.md) (type) — A name for the type of a function that takes the other side's channel and returns how to react.
- [collision_profile](collision_profile/README.md) (class) — A collision setting. It combines which group you belong to with how you react to each other group.
- [overlap_hit](overlap_hit/README.md) (struct) — One result from FindOverlapHits: something overlapping at this moment.
- [sweep_hit](sweep_hit/README.md) (struct) — One result from FindSweepHits: what would be hit on the way, and where.
- [contact_point](contact_point/README.md) (struct) — One point where two objects touched: its position, the direction of the surface, the strength of the impact and how deep they overlapped.
- [collision_hit](collision_hit/README.md) (struct) — The result of a physical collision: who hit whom, and at which points.
- [collision_volume](collision_volume/README.md) (class, 2 functions) — The base type of all collision shapes.
- [collision_element](collision_element/README.md) (class) — The common type for single shapes such as spheres and boxes.
- [collision_capsule](collision_capsule/README.md) (class) — An upright shape with rounded ends to pass to collision queries.
- [collision_sphere](collision_sphere/README.md) (class) — A sphere to pass to collision queries. It checks "within this radius" regardless of direction.
- [collision_point](collision_point/README.md) (class) — A point with no size to pass to collision queries.
- [collision_box](collision_box/README.md) (class) — A box to pass to collision queries. It checks areas such as rooms or grid cells whose sides differ in length.
- [component_handle](component_handle/README.md) (class, 2 functions) — A reference to a particular `component`.
- [directional_light_component](directional_light_component/README.md) (class) — A light that comes from the same direction everywhere, like the sun or moon.
- [light_component](light_component/README.md) (class, 3 functions) — The part shared by all Scene Graph lights.
- [mesh_component](mesh_component/README.md) (class, 3 functions) — Shows a mesh at the entity's position and gives it collision.
- [mesh_part_handle](mesh_part_handle/README.md) (class) — The reference in a hit result that says which mesh was hit.
- [occupancy_component](occupancy_component/README.md) (class, 6 functions) — A `component` that lets only one person use a thing at a time.
- [particle_system_component](particle_system_component/README.md) (class, 5 functions) — Shows particles such as smoke or sparks at the entity's position.
- [possessable_component](possessable_component/README.md) (class, 1 function) — A component that character entities have from the start.
- [rect_light_component](rect_light_component/README.md) (class) — A light that shines from a rectangle. Use it for light sources with a wide surface, such as monitors, windows and ceiling panels.
- [sound_component](sound_component/README.md) (class, 5 functions) — The component that plays a sound at an entity's position.
- [sphere_light_component](sphere_light_component/README.md) (class) — A light that shines in every direction. Use it for light that spreads from one spot, such as a bulb, a torch or a glowing item.
- [spot_light_component](spot_light_component/README.md) (class) — A light that shines in a cone from one point.
- [float_range](float_range/README.md) (struct) — A struct that holds a minimum and a maximum as a pair.

## `/Verse.org/SceneGraph/CollisionChannels`
- [CollisionChannels](CollisionChannels/README.md) (6 classes) — Six types that sort things into groups for collision.

## `/Verse.org/SceneGraph/CollisionProfiles`
- [Module level](CollisionProfiles/README.md) (0 functions, 8 values) — Eight ready-made collision settings for common cases.

## `/Verse.org/SceneGraph/KeyframedMovement`
- [easing_function](easing_function/README.md) (class, 1 function) — The base class of the easing curves that shape a movement's speed.
- [cubic_bezier_easing_function](cubic_bezier_easing_function/README.md) (class, 1 function) — The base class of easings shaped by four numbers.
- [linear_easing_function](linear_easing_function/README.md) (class) — The curve for moving at the same speed from start to finish.
- [ease_cubic_bezier_easing_function](ease_cubic_bezier_easing_function/README.md) (class) — The curve that gets going quickly and slows down over a longer stretch.
- [ease_in_cubic_bezier_easing_function](ease_in_cubic_bezier_easing_function/README.md) (class) — The curve that starts slowly and gets faster toward the end.
- [ease_out_cubic_bezier_easing_function](ease_out_cubic_bezier_easing_function/README.md) (class) — The curve that is fastest at the start and eases off before it stops.
- [ease_in_out_cubic_bezier_easing_function](ease_in_out_cubic_bezier_easing_function/README.md) (class) — The symmetric curve that starts slowly and stops slowly.
- [keyframed_movement_playback_mode](keyframed_movement_playback_mode/README.md) (class) — The base class for whether a keyframed_movement_component movement plays once or repeats.
- [oneshot_keyframed_movement_playback_mode](oneshot_keyframed_movement_playback_mode/README.md) (class) — The value that tells `keyframed_movement_component` to move once and stop.
- [loop_keyframed_movement_playback_mode](loop_keyframed_movement_playback_mode/README.md) (class) — The value that tells `keyframed_movement_component` to jump back to the start and repeat after reaching the end.
- [pingpong_keyframed_movement_playback_mode](pingpong_keyframed_movement_playback_mode/README.md) (class) — Makes a `keyframed_movement_component` movement go out and back, over and over.
- [keyframed_movement_delta](keyframed_movement_delta/README.md) (class) — Represents a change in pose and scale over a duration.
- [keyframed_movement_component](keyframed_movement_component/README.md) (class, 7 functions) — Moves an entity along a path you define in advance.

## `/Verse.org/Assets`
- [input_action](input_action/README.md) (class, 1 function) — A type that stands for one action, such as "jump" or "next tab".
- [has_icon](has_icon/README.md) (interface) — The interface for things that have an icon.

## `/Verse.org/Simulation`
- [Module level](Simulation/README.md) (4 functions, 0 values) — The module with `Sleep`, the time since the world began, access to the current session, and the settings for `@editable`.
- [session](session/README.md) (class, 1 function) — Stands for the current round. Get it with `GetSession()` and use it as a `weak_map` key to make a variable that exists once per island.
- [session_environment](session_environment/README.md) (enum) — Tells whether the island is running as an editing session, a playtest or the published version.
- [agent](agent/README.md) (class, 2 functions) — Represents a participant in the game. Both people (player) and NPCs are agents.
- [player](player/README.md) (class, 3 functions) — A participant controlled by a person. It is a kind of agent and does not include NPCs.
- [editable](editable/README.md) (class) — An attribute that lets you change a field in the Details panel of the editor.
- [editable_text_box](editable_text_box/README.md) (class) — An attribute that turns a string field into a multi-line text box.
- [editable_slider](editable_slider/README.md) (class, 1 function) — An attribute that shows a number field as a slider.
- [editable_number](editable_number/README.md) (class, 1 function) — An attribute that gives a number field a range and a step.
- [editable_vector_slider](editable_vector_slider/README.md) (class, 1 function) — An attribute that shows each component of a `vector3` or similar field as a slider.
- [editable_vector_number](editable_vector_number/README.md) (class, 1 function) — An attribute that gives `vector3` and similar fields a range and a step for each component.
- [editable_container](editable_container/README.md) (class) — An attribute for array fields that decides whether elements can be reordered in the editor.

## `/Verse.org/Simulation/Tags`
- [has_tags](has_tags/README.md) (interface, 7 functions) — The interface with the functions that add, remove and check a tag.
- [tag](tag/README.md) (class) — The base class for marks you put on entities, devices and players.
- [tag_key](tag_key/README.md) (struct) — The key to one tag added with `AddTag`. Use it to remove just that one.
- [tag_search_sort_type](tag_search_sort_type/README.md) (enum) — An enum that chooses whether the old tag search sorts its results by tag.
- [tag_search_criteria](tag_search_criteria/README.md) (class) — Settings for the old search that combined conditions such as "must have this tag" and "exclude that one".
- [tag_view](tag_view/README.md) (interface, 3 functions) — The interface of the old tag API for checking which tags are present.

## `/Verse.org/Predicts`
- [Module level](Predicts/README.md) (2 functions, 0 values) — An engine-internal module that supports `<predicts>`.

## `/Verse.org/Native`
- [Module level](Native/README.md) (1 function, 0 values) — A module of attributes that appear on digest declarations.

## `/Verse.org/Concurrency`
- [Module level](Concurrency/README.md) (1 function, 0 values) — The module for things you can wait on: `awaitable` and `task`.
- [awaitable](awaitable/README.md) (interface, 2 functions) — The common type of everything you can wait for with `Await()`.
- [task](task/README.md) (class, 3 functions) — Represents code started with `spawn`. `Await()` waits for it to finish and gives you the result.

## `/Verse.org/Diagnostics`
- [export_metadata](export_metadata/README.md) (class) — An attribute that attaches information for the editor or publishing tools to a digest declaration.

## `/Verse.org/Verse`
- [Module level](Verse/README.md) (48 functions, 2 values) — The functions you use most in Verse: math, strings, time and events.
- [cancelable](cancelable/README.md) (interface, 1 function) — A handle for stopping something you started.
- [classifiable_subset](classifiable_subset/README.md) (class, 6 functions) — A set that holds things of different types and lets you ask by type whether something is in it.
- [clock](clock/README.md) (interface, 1 function) — The interface for things that answer "what time is it now" in seconds.
- [diagnostic](diagnostic/README.md) (class) — Text meant only for logs. ToDiagnostic makes one from any value, but your code cannot read what is inside.
- [disposable](disposable/README.md) (interface, 1 function) — The interface for things you clean up with `Dispose()` when done.
- [enableable](enableable/README.md) (interface, 3 functions) — The interface shared by everything that can be turned on and off.
- [event](event/README.md) (class, 5 functions) — A signal of your own. `Signal` delivers it to code waiting in `Await` and to functions registered with `Subscribe`.
- [invalidatable](invalidatable/README.md) (interface, 1 function) — The interface for things that can disappear while you hold them.
- [listenable](listenable/README.md) (interface, 1 function) — The common type of everything you can wait for and subscribe to.
- [locale](locale/README.md) (struct) — The language setting used when a message is turned into text.
- [message](message/README.md) (class) — The type for text shown on the screen. The translation for the player's language is picked automatically.
- [result](result/README.md) (interface, 3 functions) — Carries either the value of a success or the reason for a failure.
- [showable](showable/README.md) (interface) — The interface for things you can show or hide with a single variable, `Show`.
- [signalable](signalable/README.md) (interface, 2 functions) — The common type of everything you can `Signal`.
- [subscribable](subscribable/README.md) (interface, 2 functions) — The interface for things you can register a function on with `Subscribe`.
- [playable_stop_reason](playable_stop_reason/README.md) (enum) — Why a playable stopped. It arrives from `StopEvent` on a timer and separates "time ran out" from "stopped early".
- [playable](playable/README.md) (interface, 4 functions) — The interface shared by things you can play, pause, resume and stop.
- [proxy_listenable](proxy_listenable/README.md) (class, 4 functions) — A class that wraps an event so that outsiders can only subscribe or await.
- [timer_event_anchor](timer_event_anchor/README.md) (enum) — An enum that chooses where the time of a `timer` event is counted from, such as "5 seconds after the start" or "5 seconds before the end".
- [timer_event](timer_event/README.md) (class, 1 function) — The event returned by a timer's MakeSecondsEvent and MakeIntervalEvent.
- [timer](timer/README.md) (class, 9 functions) — A timer you can pause, speed up and move to any point.
- [modifier](modifier/README.md) (interface, 2 functions) — A common shape for adjustments: take a value, return a changed value.
- [modifier_stack](modifier_stack/README.md) (class, 4 functions) — Holds adjustments to a value (modifier) in order and applies them together.
- [array](array/README.md) (builtin, 12 functions) — Functions for finding, taking, inserting, removing and replacing elements of an array.
- [float](float/README.md) (builtin, 2 functions) — The built-in type for decimal numbers. Dividing by zero is not an error; the calculation goes on with `Inf` or `NaN`.

## `/Verse.org/Verse/Easing`
- [Module level](Easing/README.md) (6 functions, 0 values) — Functions that turn time running from 0 to 1 into progress with acceleration and deceleration.

## `/Verse.org/Random`
- [Module level](Random/README.md) (3 functions, 0 values) — The module for random numbers. It has three functions: a random integer, a random decimal and shuffling an array.

## `/Verse.org/Timeline`
- [timeline_finish_reason](timeline_finish_reason/README.md) (class) — The base class for the reason you pass to `End` when cutting a timeline short.
- [timeline_update_interrupt](timeline_update_interrupt/README.md) (class) — The reason an element returns to stop a timeline while it is advancing.
- [timeline_reentrant_update_interrupt](timeline_reentrant_update_interrupt/README.md) (class) — The reason the engine returns when an element calls `Update` on the same timeline again.
- [timeline_end_in_progress_update_interrupt](timeline_end_in_progress_update_interrupt/README.md) (class) — The reason the engine returns when `Update` is called while `End` on the timeline is still running.
- [timeline_update_range](timeline_update_range/README.md) (struct) — The pair "from where to where" for advancing a timeline.
- [timeline_element](timeline_element/README.md) (class) — The base class for elements placed on a timeline.
- [timeline_element_point](timeline_element_point/README.md) (class, 2 functions) — A single point on a timeline. `Update` is called once when that time is passed.
- [timeline_element_span](timeline_element_span/README.md) (class, 4 functions) — A stretch of time on a timeline. `Begin` is called on entering, `Update` during it, and `End` on leaving.
- [timeline](timeline/README.md) (class, 4 functions) — A class that lays out "do this at this time" and "keep doing this during this period", and runs them together.

## `/Verse.org/Colors`
- [Module level](Colors/README.md) (13 functions, 0 values) — The module for making, converting and calculating a `color`.
- [color](color/README.md) (struct) — A color as three numbers for red, green and blue.
- [color_alpha](color_alpha/README.md) (struct) — A color together with an opacity `A`, from `0.0` (transparent) to `1.0` (opaque).

## `/Verse.org/Colors/NamedColors`
- [Module level](NamedColors/README.md) (0 functions, 147 values) — Colors with names, such as `Red` and `SkyBlue`.

## `/Verse.org/SpatialMath`
- [Module level](SpatialMath/README.md) (29 functions, 0 values) — Math for positions, directions and rotations: measuring distance, comparing directions, building rotations and interpolating between them.
- [rotation](rotation/README.md) (struct, 12 functions) — A value for an orientation or an amount of turning.
- [transform](transform/README.md) (struct) — One value that holds a position (`Translation`), an orientation (`Rotation`) and a size (`Scale`).
- [vector3](vector3/README.md) (struct, 7 functions) — Three numbers, forward (`Forward`), left (`Left`) and up (`Up`), that express a position or an offset ("how far in which direction").

## `/Verse.org/Presentation`
- [description_component](description_component/README.md) (class, 2 functions) — Gives an entity a name and descriptions.
- [has_description](has_description/README.md) (interface) — The interface for things that have a name and a description.

## `/Verse.org/Navigation`
- [navigation_path](navigation_path/README.md) (class, 1 function) — The path that `FindPath` found. It holds the segments in walking order and whether the path reaches the destination.
- [navigation_path_error](navigation_path_error/README.md) (class) — Why `FindPath` returned no path. There are three derived types, one per reason, and you tell them apart by casting.
- [navigation_path_invalid_instigator_error](navigation_path_invalid_instigator_error/README.md) (class) — The `entity` looking for a path is gone or not in the scene.
- [navigation_path_start_non_navigable_error](navigation_path_start_non_navigable_error/README.md) (class) — There is no walkable place at the start of the path.
- [navigation_path_destination_non_navigable_error](navigation_path_destination_non_navigable_error/README.md) (class) — There is no walkable place at the destination of the path.
- [navigation_point](navigation_point/README.md) (class) — A point at the end of a path segment. `Position` gives its world position in centimeters.
- [navigation_path_segment](navigation_path_segment/README.md) (class) — One straight piece of a path, from `Start` to `End`.

## `/Verse.org/AgentGroup`
- [member_info_interface](member_info_interface/README.md) (interface) — The base for the information each member carries in an agent_group.
- [agent_group_interface](agent_group_interface/README.md) (interface, 2 functions) — The read-only side of an agent_group: the member list and the join and leave events, without the functions that add or remove members.
- [agent_group](agent_group/README.md) (class, 5 functions) — Holds a set of agents with information about each one.
- `add_member_error` (class)
- [remove_member_error](remove_member_error/README.md) (class) — The error `RemoveMember` returns when it could not take a member out of an `agent_group`.

## `/Verse.org/Input`
- [Module level](Input/README.md) (1 function, 0 values) — The module for receiving player controls.
- [input_method](input_method/README.md) (enum) — The input method a player is using right now: keyboard and mouse, gamepad or touch.
- [available_input_devices](available_input_devices/README.md) (struct) — A struct of `logic` values that tells which of gamepad, keyboard, mouse and touch the player has at hand.
- [input_events](input_events/README.md) (class, 1 function) — The events of one action: press, hold, release and so on.
- [input_evaluation_phase](input_evaluation_phase/README.md) (enum) — Which stage one input is in between the press and the release.
- [input_event](input_event/README.md) (class, 1 function) — The event that delivers a player's input to `OnReceive` on a `component`.
- `logic_input_event` (class)
- `float_input_event` (class)
- `vector_input_event` (class)
- [player_input](player_input/README.md) (class, 5 functions) — The entry point for one player's controls.
- [deproject_results](deproject_results/README.md) (struct) — A point on the screen turned into a line going into the world.

## `/Verse.org/Input/Gameplay`
- [Module level](Gameplay/README.md) (0 functions, 1 value) — The module of input mappings for use during gameplay.

## `/Verse.org/Input/InputPriorities`
- [Module level](InputPriorities/README.md) (0 functions, 4 values) — Constants for the priority you pass to `Subscribe` on player_input.

## `/Verse.org/Input/UI`
- [Module level](UI/README.md) (0 functions, 26 values) — Input actions for operating menus (switch tabs, go back, use, drop and so on), and the mappings that group them.

## `/Verse.org/Chat`
- [chat_channel](chat_channel/README.md) (class, 4 functions) — The parent class shared by text and voice channels.
- [has_voice_member_info](has_voice_member_info/README.md) (interface) — The interface that decides, for each member of a voice_channel, whether they can speak.
- [has_text_member_info](has_text_member_info/README.md) (interface) — The interface that decides, for each member of a text_channel, whether they can write and how their text looks.
- [text_message_style](text_message_style/README.md) (class) — The text color of messages in a text_channel and the label shown after the sender's name.
- [voice_channel](voice_channel/README.md) (class, 9 functions) — A voice chat room for chosen members. Verse can also tell who is speaking.
- [text_channel](text_channel/README.md) (class, 5 functions) — A text chat room for chosen members, for example a team or spectators only.
- [add_channel_error](add_channel_error/README.md) (class) — The error `AddChatChannel` returns when it could not register a chat channel.
- [remove_channel_error](remove_channel_error/README.md) (class) — The error `RemoveChatChannel` returns when it could not take back the registration of a chat channel.

## `/Verse.org/Perception`
- [sense_detection_event](sense_detection_event/README.md) (class) — The parent of the "seen", "heard" and "touched" events.
- [sense_detection_state](sense_detection_state/README.md) (enum) — An enum that tells whether a detection, such as seeing or hearing something, started, ended, or lasted a single moment.
- [hearing_data](hearing_data/README.md) (class) — A sound's loudness, where it came from, and what kind it is.
- [hearing_filter](hearing_filter/README.md) (type) — The type of function that decides whether to receive a sound event.
- [hearing_emitter_component](hearing_emitter_component/README.md) (class, 5 functions) — Component that makes an entity audible. It can emit both a lasting sound and one-shot sounds.
- [hearing_detector_component](hearing_detector_component/README.md) (class, 5 functions) — Component that lets an entity hear. It reports what was heard as events that pass your filter.
- [hearing_detector_handle](hearing_detector_handle/README.md) (class, 1 function) — A handle to a `hearing_detector_component`.
- [hearing_detection_event](hearing_detection_event/README.md) (class) — The event that tells you a sound was heard or stopped being heard.
- [sight_data](sight_data/README.md) (class) — How clearly something was seen, and from where to where.
- [sight_filter](sight_filter/README.md) (type) — The type of function that decides whether to receive a sight event.
- [sight_emitter_component](sight_emitter_component/README.md) (class, 4 functions) — Component that makes an entity visible to sight detectors.
- [sight_detector_component](sight_detector_component/README.md) (class, 4 functions) — Component that lets an entity see. It reports targets that enter its cone of view as events that pass your filter.
- [sight_detector_handle](sight_detector_handle/README.md) (class, 1 function) — A handle to a `sight_detector_component`.
- [sight_detection_event](sight_detection_event/README.md) (class) — The event that tells you something came into view or was lost.
- [spatial_sense_emitter](spatial_sense_emitter/README.md) (interface, 1 function) — The interface for the noticed side of a sense you build yourself, such as smell or magic, that works by range.
- [spatial_sense_detector](spatial_sense_detector/README.md) (interface, 2 functions) — The interface for the noticing side of a sense you build yourself, such as smell or magic, that works by range.
- [touch_data](touch_data/README.md) (class) — How the contact happened. It holds a single collision_hit.
- [touch_filter](touch_filter/README.md) (type) — The type of function that decides whether to receive a touch event.
- [touch_emitter_component](touch_emitter_component/README.md) (class, 2 functions) — Component that makes an entity the touched side for touch perception.
- [touch_detector_component](touch_detector_component/README.md) (class, 6 functions) — Component that lets an entity feel touch.
- [touch_detector_handle](touch_detector_handle/README.md) (class, 1 function) — A handle to a `touch_detector_component`.
- [touch_detection_event](touch_detection_event/README.md) (class) — Event that reports touch and release. It arrives at the `OnReceive` of a receiver subscribed to a `touch_detector_component`.
