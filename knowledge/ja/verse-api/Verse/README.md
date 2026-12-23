# Verse（`/Verse.org`）の API 目次

> 要約: Verse（`/Verse.org`）の API 目次
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: 
> 実機では確かめていない（根拠は digest の宣言と説明）。

### `/Verse.org/Progression`
- [quest_participant_info](quest_participant_info/README.md)（class、関数 3）
- [quest_membership](quest_membership/README.md)（class）
- [quest_error](quest_error/README.md)（class）
- [quest](quest/README.md)（class、関数 8）
- [quest_complete_event_data](quest_complete_event_data/README.md)（struct）
- [quest_collection](quest_collection/README.md)（class、関数 3）
- [quest_membership_complete_event_data](quest_membership_complete_event_data/README.md)（struct）
- [quest_participant](quest_participant/README.md)（class、関数 3）
- [agent_quest_participant](agent_quest_participant/README.md)（class）
- [has_objective](has_objective/README.md)（interface、関数 1）
- [objective_state](objective_state/README.md)（enum）
- [has_objective_contributors](has_objective_contributors/README.md)（interface、関数 2）
- [objective_error](objective_error/README.md)（class）
- [complete_objective_reason](complete_objective_reason/README.md)（class）
- [succeed_objective_reason](succeed_objective_reason/README.md)（class）
- [fail_objective_reason](fail_objective_reason/README.md)（class）
- [objective_complete_event_data](objective_complete_event_data/README.md)（struct）
- [objective](objective/README.md)（class、関数 11）

### `/Verse.org/SceneGraph`
- [モジュール直下](SceneGraph/README.md)（関数 4、値 0）
- [entity_streaming_policy](entity_streaming_policy/README.md)（enum）
- [children_streaming_policy](children_streaming_policy/README.md)（enum）
- [execution_listenable](execution_listenable/README.md)（class、関数 2）
- [easing_window](easing_window/README.md)（struct）
- [easeable](easeable/README.md)（interface、関数 1）
- [component](component/README.md)（class、関数 10）
- [scene_event](scene_event/README.md)（interface）
- [entity](entity/README.md)（class、関数 44）
- [entity_prefab](entity_prefab/README.md)（class）
- [entity_handle](entity_handle/README.md)（class、関数 1）
- [icon_component](icon_component/README.md)（class、関数 2）
- [origin](origin/README.md)（interface、関数 1）
- [entity_origin](entity_origin/README.md)（class、関数 1）
- [rarity](rarity/README.md)（class）
- [uncommon_rarity](uncommon_rarity/README.md)（class）
- [rare_rarity](rare_rarity/README.md)（class）
- [epic_rarity](epic_rarity/README.md)（class）
- [legendary_rarity](legendary_rarity/README.md)（class）
- [rarity_component](rarity_component/README.md)（class、関数 2）
- [stackable_component](stackable_component/README.md)（class、関数 7）
- [change_stack_size_result](change_stack_size_result/README.md)（class）
- [change_max_stack_size_result](change_max_stack_size_result/README.md)（class）
- [has_merge_rules](has_merge_rules/README.md)（interface、関数 2）
- [basic_stackable_component](basic_stackable_component/README.md)（class、関数 2）
- [tick_events](tick_events/README.md)（class）
- [transform_component](transform_component/README.md)（class）
- [camera_body](camera_body/README.md)（class）
- [camera_component](camera_component/README.md)（class、関数 2）
- [camera_director_component](camera_director_component/README.md)（class、関数 1）
- [camera_lens](camera_lens/README.md)（class）
- [camera_modifier_stack](camera_modifier_stack/README.md)（class、関数 1）
- [camera_modifier](camera_modifier/README.md)（class、関数 1）
- [camera_projection_mode](camera_projection_mode/README.md)（enum）
- [camera_state](camera_state/README.md)（class）
- [camera_transition_initial_orientation](camera_transition_initial_orientation/README.md)（enum）
- [camera_transition](camera_transition/README.md)（class）
- [camera_mode_blend](camera_mode_blend/README.md)（class）
- [camera_mode_blend_pop](camera_mode_blend_pop/README.md)（class）
- [camera_mode_blend_linear](camera_mode_blend_linear/README.md)（class）
- [camera_mode_blend_smoothstep](camera_mode_blend_smoothstep/README.md)（class）
- [camera_mode_blend_smootherstep](camera_mode_blend_smootherstep/README.md)（class）
- [camera_mode_blend_orbit](camera_mode_blend_orbit/README.md)（class）
- [orthographic_camera_component](orthographic_camera_component/README.md)（class）
- [perspective_camera_component](perspective_camera_component/README.md)（class）
- [physical_camera_component](physical_camera_component/README.md)（class）
- [skeletal_animation](skeletal_animation/README.md)（class、関数 1）
- [play_skeletal_animation_result](play_skeletal_animation_result/README.md)（struct）
- [skeleton](skeleton/README.md)（class）
- [basic_interactable_component](basic_interactable_component/README.md)（class、関数 4）
- [interactable_component](interactable_component/README.md)（class、関数 10）
- [interactable_cooldown](interactable_cooldown/README.md)（class）
- [interactable_cooldown_per_agent](interactable_cooldown_per_agent/README.md)（class、関数 2）
- [interactable_duration](interactable_duration/README.md)（class、関数 2）
- [interactable_success_limit](interactable_success_limit/README.md)（class、関数 1）
- [capsule_light_component](capsule_light_component/README.md)（class）
- [collision_interaction](collision_interaction/README.md)（enum）
- [collision_channel](collision_channel/README.md)（class）
- [collision_channel_to_interaction](collision_channel_to_interaction/README.md)（type）
- [collision_profile](collision_profile/README.md)（class）
- [overlap_hit](overlap_hit/README.md)（struct）
- [sweep_hit](sweep_hit/README.md)（struct）
- [contact_point](contact_point/README.md)（struct）
- [collision_hit](collision_hit/README.md)（struct）
- [collision_volume](collision_volume/README.md)（class、関数 2）
- [collision_element](collision_element/README.md)（class）
- [collision_capsule](collision_capsule/README.md)（class）
- [collision_sphere](collision_sphere/README.md)（class）
- [collision_point](collision_point/README.md)（class）
- [collision_box](collision_box/README.md)（class）
- [component_handle](component_handle/README.md)（class、関数 2）
- [directional_light_component](directional_light_component/README.md)（class）
- [light_component](light_component/README.md)（class、関数 3）
- [mesh_component](mesh_component/README.md)（class、関数 3）
- [mesh_part_handle](mesh_part_handle/README.md)（class）
- [occupancy_component](occupancy_component/README.md)（class、関数 6）
- [particle_system_component](particle_system_component/README.md)（class、関数 5）
- [possessable_component](possessable_component/README.md)（class、関数 1）
- [rect_light_component](rect_light_component/README.md)（class）
- [sound_component](sound_component/README.md)（class、関数 5）
- [sphere_light_component](sphere_light_component/README.md)（class）
- [spot_light_component](spot_light_component/README.md)（class）
- [float_range](float_range/README.md)（struct）

### `/Verse.org/SceneGraph/CollisionChannels`

### `/Verse.org/SceneGraph/CollisionProfiles`
- [モジュール直下](CollisionProfiles/README.md)（関数 0、値 8）

### `/Verse.org/SceneGraph/KeyframedMovement`
- [easing_function](easing_function/README.md)（class、関数 1）
- [cubic_bezier_easing_function](cubic_bezier_easing_function/README.md)（class、関数 1）
- [linear_easing_function](linear_easing_function/README.md)（class）
- [ease_cubic_bezier_easing_function](ease_cubic_bezier_easing_function/README.md)（class）
- [ease_in_cubic_bezier_easing_function](ease_in_cubic_bezier_easing_function/README.md)（class）
- [ease_out_cubic_bezier_easing_function](ease_out_cubic_bezier_easing_function/README.md)（class）
- [ease_in_out_cubic_bezier_easing_function](ease_in_out_cubic_bezier_easing_function/README.md)（class）
- [keyframed_movement_playback_mode](keyframed_movement_playback_mode/README.md)（class）
- [oneshot_keyframed_movement_playback_mode](oneshot_keyframed_movement_playback_mode/README.md)（class）
- [loop_keyframed_movement_playback_mode](loop_keyframed_movement_playback_mode/README.md)（class）
- [pingpong_keyframed_movement_playback_mode](pingpong_keyframed_movement_playback_mode/README.md)（class）
- [keyframed_movement_delta](keyframed_movement_delta/README.md)（class）
- [keyframed_movement_component](keyframed_movement_component/README.md)（class、関数 7）

### `/Verse.org/Assets`
- [input_action](input_action/README.md)（class、関数 1）
- [has_icon](has_icon/README.md)（interface）

### `/Verse.org/Simulation`
- [モジュール直下](Simulation/README.md)（関数 4、値 0）
- [session](session/README.md)（class、関数 1）
- [session_environment](session_environment/README.md)（enum）
- [agent](agent/README.md)（class、関数 2）
- [player](player/README.md)（class、関数 3）
- [editable](editable/README.md)（class）
- [editable_text_box](editable_text_box/README.md)（class）
- [editable_slider](editable_slider/README.md)（class、関数 1）
- [editable_number](editable_number/README.md)（class、関数 1）
- [editable_vector_slider](editable_vector_slider/README.md)（class、関数 1）
- [editable_vector_number](editable_vector_number/README.md)（class、関数 1）
- [editable_container](editable_container/README.md)（class）

### `/Verse.org/Simulation/Tags`
- [has_tags](has_tags/README.md)（interface、関数 7）
- [tag](tag/README.md)（class）
- [tag_key](tag_key/README.md)（struct）
- [tag_search_sort_type](tag_search_sort_type/README.md)（enum）
- [tag_search_criteria](tag_search_criteria/README.md)（class）
- [tag_view](tag_view/README.md)（interface、関数 3）

### `/Verse.org/Predicts`
- [モジュール直下](Predicts/README.md)（関数 2、値 0）

### `/Verse.org/Native`
- [モジュール直下](Native/README.md)（関数 1、値 0）

### `/Verse.org/Concurrency`
- [モジュール直下](Concurrency/README.md)（関数 1、値 0）
- [awaitable](awaitable/README.md)（interface、関数 2）
- [task](task/README.md)（class、関数 3）

### `/Verse.org/Diagnostics`
- [export_metadata](export_metadata/README.md)（class）

### `/Verse.org/Verse`
- [モジュール直下](Verse/README.md)（関数 48、値 2）
- [cancelable](cancelable/README.md)（interface、関数 1）
- [classifiable_subset](classifiable_subset/README.md)（class、関数 6）
- [clock](clock/README.md)（interface、関数 1）
- [diagnostic](diagnostic/README.md)（class）
- [disposable](disposable/README.md)（interface、関数 1）
- [enableable](enableable/README.md)（interface、関数 3）
- [event](event/README.md)（class、関数 5）
- [invalidatable](invalidatable/README.md)（interface、関数 1）
- [listenable](listenable/README.md)（interface、関数 1）
- [locale](locale/README.md)（struct）
- [message](message/README.md)（class）
- [result](result/README.md)（interface、関数 3）
- [showable](showable/README.md)（interface）
- [signalable](signalable/README.md)（interface、関数 2）
- [subscribable](subscribable/README.md)（interface、関数 2）
- [playable_stop_reason](playable_stop_reason/README.md)（enum）
- [playable](playable/README.md)（interface、関数 4）
- [proxy_listenable](proxy_listenable/README.md)（class、関数 4）
- [timer_event_anchor](timer_event_anchor/README.md)（enum）
- [timer_event](timer_event/README.md)（class、関数 1）
- [timer](timer/README.md)（class、関数 9）
- [modifier](modifier/README.md)（interface、関数 2）
- [modifier_stack](modifier_stack/README.md)（class、関数 4）
- [array](array/README.md)（builtin、関数 12）
- [float](float/README.md)（builtin、関数 2）

### `/Verse.org/Verse/Easing`
- [モジュール直下](Easing/README.md)（関数 6、値 0）

### `/Verse.org/Random`
- [モジュール直下](Random/README.md)（関数 3、値 0）

### `/Verse.org/Timeline`
- [timeline_finish_reason](timeline_finish_reason/README.md)（class）
- [timeline_update_interrupt](timeline_update_interrupt/README.md)（class）
- [timeline_reentrant_update_interrupt](timeline_reentrant_update_interrupt/README.md)（class）
- [timeline_end_in_progress_update_interrupt](timeline_end_in_progress_update_interrupt/README.md)（class）
- [timeline_update_range](timeline_update_range/README.md)（struct）
- [timeline_element](timeline_element/README.md)（class）
- [timeline_element_point](timeline_element_point/README.md)（class、関数 2）
- [timeline_element_span](timeline_element_span/README.md)（class、関数 4）
- [timeline](timeline/README.md)（class、関数 4）

### `/Verse.org/Colors`
- [モジュール直下](Colors/README.md)（関数 13、値 0）
- [color](color/README.md)（struct）
- [color_alpha](color_alpha/README.md)（struct）

### `/Verse.org/Colors/NamedColors`
- [モジュール直下](NamedColors/README.md)（関数 0、値 147）

### `/Verse.org/SpatialMath`
- [モジュール直下](SpatialMath/README.md)（関数 29、値 0）
- [rotation](rotation/README.md)（struct、関数 12）
- [transform](transform/README.md)（struct）
- [vector3](vector3/README.md)（struct、関数 7）

### `/Verse.org/Presentation`
- [description_component](description_component/README.md)（class、関数 2）
- [has_description](has_description/README.md)（interface）

### `/Verse.org/Navigation`
- [navigation_path](navigation_path/README.md)（class、関数 1）
- [navigation_path_error](navigation_path_error/README.md)（class）
- [navigation_path_invalid_instigator_error](navigation_path_invalid_instigator_error/README.md)（class）
- [navigation_path_start_non_navigable_error](navigation_path_start_non_navigable_error/README.md)（class）
- [navigation_path_destination_non_navigable_error](navigation_path_destination_non_navigable_error/README.md)（class）
- [navigation_point](navigation_point/README.md)（class）
- [navigation_path_segment](navigation_path_segment/README.md)（class）

### `/Verse.org/AgentGroup`
- [member_info_interface](member_info_interface/README.md)（interface）
- [agent_group_interface](agent_group_interface/README.md)（interface、関数 2）
- [agent_group](agent_group/README.md)（class、関数 5）
- [add_member_error](add_member_error/README.md)（class）
- [remove_member_error](remove_member_error/README.md)（class）

### `/Verse.org/Input`
- [モジュール直下](Input/README.md)（関数 1、値 0）
- [input_method](input_method/README.md)（enum）
- [available_input_devices](available_input_devices/README.md)（struct）
- [input_events](input_events/README.md)（class、関数 1）
- [input_evaluation_phase](input_evaluation_phase/README.md)（enum）
- [input_event](input_event/README.md)（class、関数 1）
- [logic_input_event](logic_input_event/README.md)（class）
- [float_input_event](float_input_event/README.md)（class）
- [vector_input_event](vector_input_event/README.md)（class）
- [player_input](player_input/README.md)（class、関数 5）
- [deproject_results](deproject_results/README.md)（struct）

### `/Verse.org/Input/Gameplay`
- [モジュール直下](Gameplay/README.md)（関数 0、値 1）

### `/Verse.org/Input/InputPriorities`
- [モジュール直下](InputPriorities/README.md)（関数 0、値 4）

### `/Verse.org/Input/UI`
- [モジュール直下](UI/README.md)（関数 0、値 26）

### `/Verse.org/Chat`
- [chat_channel](chat_channel/README.md)（class、関数 4）
- [has_voice_member_info](has_voice_member_info/README.md)（interface）
- [has_text_member_info](has_text_member_info/README.md)（interface）
- [text_message_style](text_message_style/README.md)（class）
- [voice_channel](voice_channel/README.md)（class、関数 9）
- [text_channel](text_channel/README.md)（class、関数 5）
- [add_channel_error](add_channel_error/README.md)（class）
- [remove_channel_error](remove_channel_error/README.md)（class）

### `/Verse.org/Perception`
- [sense_detection_event](sense_detection_event/README.md)（class）
- [sense_detection_state](sense_detection_state/README.md)（enum）
- [hearing_data](hearing_data/README.md)（class）
- [hearing_filter](hearing_filter/README.md)（type）
- [hearing_emitter_component](hearing_emitter_component/README.md)（class、関数 5）
- [hearing_detector_component](hearing_detector_component/README.md)（class、関数 5）
- [hearing_detector_handle](hearing_detector_handle/README.md)（class、関数 1）
- [hearing_detection_event](hearing_detection_event/README.md)（class）
- [sight_data](sight_data/README.md)（class）
- [sight_filter](sight_filter/README.md)（type）
- [sight_emitter_component](sight_emitter_component/README.md)（class、関数 4）
- [sight_detector_component](sight_detector_component/README.md)（class、関数 4）
- [sight_detector_handle](sight_detector_handle/README.md)（class、関数 1）
- [sight_detection_event](sight_detection_event/README.md)（class）
- [spatial_sense_emitter](spatial_sense_emitter/README.md)（interface、関数 1）
- [spatial_sense_detector](spatial_sense_detector/README.md)（interface、関数 2）
- [touch_data](touch_data/README.md)（class）
- [touch_filter](touch_filter/README.md)（type）
- [touch_emitter_component](touch_emitter_component/README.md)（class、関数 2）
- [touch_detector_component](touch_detector_component/README.md)（class、関数 6）
- [touch_detector_handle](touch_detector_handle/README.md)（class、関数 1）
- [touch_detection_event](touch_detection_event/README.md)（class）
