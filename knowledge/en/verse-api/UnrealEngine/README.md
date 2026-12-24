# UnrealEngine (`/UnrealEngine.com`) API index

> Summary: Verse types and functions for widgets, health, items, conversations and more, listed by module under `/UnrealEngine.com`.
> Applies to: UEFN v44.10 | Module:

## `/UnrealEngine.com/Progression`
- [entitlement_quest_reward](entitlement_quest_reward/README.md) (class, 1 function) — Gives an entitlement as a quest reward. The giving is already written; you only choose what and how many.
- [progress_objective](progress_objective/README.md) (class, 3 functions) — A goal that advances by a number, such as "collect 10".
- [basic_quest](basic_quest/README.md) (class, 10 functions) — The usual kind of quest: reach a goal, get a reward.
- [has_quest_rewards](has_quest_rewards/README.md) (interface, 4 functions) — The interface for quests that carry a list of rewards. basic_quest implements it, so you normally use it from there.
- `quest_reward_error` (class)
- [quest_reward_grant_event_data](quest_reward_grant_event_data/README.md) (struct) — What arrives when a reward is given: which reward, and who received it.
- [quest_reward](quest_reward/README.md) (class, 5 functions) — One reward from a quest. Extend it and write how to give it in `OnGrant`.
- [quest_category](quest_category/README.md) (class) — A heading that groups quests in the quest UI, such as "Daily" or "Story".
- [has_quest_presentation](has_quest_presentation/README.md) (interface, 3 functions) — Decides how a quest appears in Fortnite's quest UI.

## `/UnrealEngine.com/Conversations`
- [Module level](Conversations/README.md) (4 functions, 0 values) — The module for talking with AI characters by voice.
- [ai_error](ai_error/README.md) (class) — Error that tells why an AI conversation failed.
- [prompt_binding_definition](prompt_binding_definition/README.md) (struct) — The name and description of an action an AI character can pick.
- [ai_session](ai_session/README.md) (class, 3 functions) — The memory of a conversation with an AI character.
- [persona_interruption_rule](persona_interruption_rule/README.md) (enum) — What an AI character does when someone speaks to it while it is still answering.
- [persona_component](persona_component/README.md) (class, 5 functions) — The component behind an AI character that answers when spoken to: its personality, voice and way of talking.
- [voice_model](voice_model/README.md) (class) — The voice an AI character speaks with. Choose one of the ready-made voices and give it to the `persona_component`.
- [brite_bomber_voice](brite_bomber_voice/README.md) (class) — Comic, high and warm. It is reserved for Fortnite itself, so you cannot give it to characters in your island (v44.10).
- `elmira_voice` (class)
- `helsie_midnight_voice` (class)
- [mancake_voice](mancake_voice/README.md) (class) — Tough, low and gravelly. It is reserved for Fortnite itself, so you cannot give it to characters in your island (v44.10).
- `munitions_master_voice` (class)
- [peely_voice](peely_voice/README.md) (class) — Refined, medium and natural. It is reserved for Fortnite itself, so you cannot give it to characters in your island (v44.10).
- `terns_voice` (class)
- `lexa_hexbringer_voice` (class)
- `battle_gamer_mae_voice` (class)
- `halley_voice` (class)
- `aura_voice` (class)
- `brute_gunner_voice` (class)
- `field_commander_voice` (class)
- [ziggy_voice](ziggy_voice/README.md) (class) — Cinematic, high and natural. It is reserved for Fortnite itself, so you cannot give it to characters in your island (v44.10).
- [haylee_skye_voice](haylee_skye_voice/README.md) (class) — Whimsical, medium and natural. It is reserved for Fortnite itself, so you cannot give it to characters in your island (v44.10).
- `orin_voice` (class)
- `moxie_voice` (class)
- [kor_voice](kor_voice/README.md) (class) — A narrator, low and warm. It is reserved for Fortnite itself, so you cannot give it to characters in your island (v44.10).
- `clover_swift_voice` (class)
- `chase_voice` (class)
- [fishstick_voice](fishstick_voice/README.md) (class) — Cinematic, medium and natural. It is reserved for Fortnite itself, so you cannot give it to characters in your island (v44.10).
- `guild_voice` (class)
- `sunspot_voice` (class)
- [the_imagined_voice](the_imagined_voice/README.md) (class) — Tough, high and warm. It is reserved for Fortnite itself, so you cannot give it to characters in your island (v44.10).
- [red_ruin_joni_voice](red_ruin_joni_voice/README.md) (class) — Tough, high and natural. It is reserved for Fortnite itself, so you cannot give it to characters in your island (v44.10).
- `nezumi_voice` (class)
- `magnus_voice` (class)
- [ai_description_attribute](ai_description_attribute/README.md) (class) — An attribute that explains a struct field to the AI that fills it in.

## `/UnrealEngine.com/Marketplace`
- [Module level](Marketplace/README.md) (10 functions, 0 values) — The module for selling items for V-Bucks inside your island.
- [entitlement](entitlement/README.md) (class) — The right a player owns after buying a product in your island.
- [offer](offer/README.md) (class, 1 function) — The base type of everything on sale. It holds the price (`Price`) and lets each product limit the age and region of buyers.
- [entitlement_offer](entitlement_offer/README.md) (class) — A product that puts a price on one entitlement so that players can buy it.
- [bundle_offer](bundle_offer/README.md) (class) — A product that sells several products together at one price, such as "3 potions and an extra stage".
- [entitlement_change](entitlement_change/README.md) (class, 1 function) — One change in how many of an entitlement a player owns.
- [offer_interactable_component](offer_interactable_component/README.md) (class, 4 functions) — A component that opens the purchase screen when a player interacts with an object.
- [price_vbucks](price_vbucks/README.md) (class) — A price in V-Bucks. It goes into the `Price` of an `offer`.

## `/UnrealEngine.com/Itemization`
- [Item operation errors](Itemization/ItemErrors.md) (4 classes: `add_item_error`, `remove_item_error`, `equip_item_error`, `unequip_item_error`) — Four error types returned when adding, removing, equipping or unequipping an item is refused.
- [add_item_result](add_item_result/README.md) (class) — The outcome of adding an item. New entries and amounts added to an existing stack are listed separately.
- [remove_item_result](remove_item_result/README.md) (class) — The outcome of removing an item. It tells you whether the whole item left or only its count went down.
- [equip_item_result](equip_item_result/README.md) (class) — Tells you which item was equipped. It arrives on `EquipItemEvent` of an inventory.
- [unequip_item_result](unequip_item_result/README.md) (class) — Tells you which item stopped being equipped.
- [find_inventory_event](find_inventory_event/README.md) (class) — An event sent downward while `AddItemDistribute` looks for the inventory to use.
- [add_item_query_event](add_item_query_event/README.md) (class, 1 function) — An event that asks "may this go in?" right before an item is added.
- [remove_item_query_event](remove_item_query_event/README.md) (class, 1 function) — An event that asks "may this leave?" right before an item leaves an inventory.
- [inventory_component](inventory_component/README.md) (class, 12 functions) — A container component for items. A player's weapons and materials, and the contents of your own chests and bags, all go in and out through it.
- [item_category](item_category/README.md) (class) — A type that classifies items. Subclass it to add categories for your own game.
- [change_equipped_result](change_equipped_result/README.md) (class) — Tells you whether an item was drawn or put away.
- [change_inventory_result](change_inventory_result/README.md) (class) — Tells you which inventory an item moved from and to.
- [equip_item_query_event](equip_item_query_event/README.md) (class, 1 function) — An event that asks "may this be equipped?" right before an item is drawn.
- [unequip_item_query_event](unequip_item_query_event/README.md) (class, 1 function) — An event that asks "may this be put away?" right before an equipped item is stowed.
- [item_component](item_component/README.md) (class, 10 functions) — Turns an entity into an item. Only entities with this component can go into an inventory, be equipped, or be dropped.
- [item_owner_pose_modifier_component](item_owner_pose_modifier_component/README.md) (class) — The base type of the components that change how the owner holds an item.

## `/UnrealEngine.com/WebAPI`
- [Module level](WebAPI/README.md) (1 function, 0 values) — Lets an island send requests to your own server.
- `client_id` (class)
- [client](client/README.md) (class, 1 function) — The object you send requests to your server with.
- [body_response](body_response/README.md) (class, 1 function) — An answer from the server that has a body.

## `/UnrealEngine.com/Social`
- [Module level](Social/README.md) (1 function, 0 values) — Tells you who a player came with, that is, the members of their party.
- [party_member_info](party_member_info/README.md) (class) — Information about one party member. It has no contents yet and only appears in the type that `GetLocalParty()` in Social returns (v44.10).

## `/UnrealEngine.com/LootPools`
- [loot_context](loot_context/README.md) (class) — Passed to a draw: who it is for, and which chest it comes from.
- [lootable_component](lootable_component/README.md) (class, 1 function) — The base of components that return contents on request.
- [loot_pool](loot_pool/README.md) (class, 1 function) — The base type of anything loot is drawn from.
- [basic_lootable_component](basic_lootable_component/README.md) (class, 4 functions) — A component that draws the contents of a chest.
- [loot_weight_calculator](loot_weight_calculator/README.md) (class, 1 function) — Computes how likely an option is each time a draw happens.
- [loot_weight_calculator_fixed](loot_weight_calculator_fixed/README.md) (class, 1 function) — The simplest choice: always the same weight.
- [loot_roll_calculator](loot_roll_calculator/README.md) (class, 1 function) — Decides how many items one draw picks. Write it in `GetRollCount` of a subclass.
- [loot_roll_calculator_fixed](loot_roll_calculator_fixed/README.md) (class, 1 function) — Always draws the same number of items.
- [weighted_loot_entry](weighted_loot_entry/README.md) (class, 2 functions) — The base type of one option in a weighted_loot_pool.
- [weighted_loot_entry_item](weighted_loot_entry_item/README.md) (class, 1 function) — An option meaning "this item, with this weight".
- [weighted_loot_entry_pool](weighted_loot_entry_pool/README.md) (class, 1 function) — An option that, when selected, draws again from another pool inside it.
- [weighted_loot_pool](weighted_loot_pool/README.md) (class, 4 functions) — A pool whose options have weights, so some items come out often and others rarely.

## `/UnrealEngine.com/JSON`
- [Module level](JSON/README.md) (1 function, 0 values) — The module for reading JSON text. `Parse` reads it, and you take the contents out as values.
- [value](value/README.md) (class, 6 functions) — A value read by `Parse` in JSON. Decide what it should be and take it out with one of the `As…` functions.

## `/UnrealEngine.com/ControlInput`
- [Module level](ControlInput/README.md) (1 function, 0 values) — The old module for receiving player input.
- [input_events](input_events/README.md) (class, 1 function) — The older type that groups the events of one control.
- [player_input](player_input/README.md) (class, 3 functions) — The older entry point for receiving controls.

## `/UnrealEngine.com/HealthPipeline`
- [health_adjustment_tag](health_adjustment_tag/README.md) (class) — The base type of tags that classify health changes.
- [damage_tag](damage_tag/README.md) (class) — A tag that marks a health change as damage.
- [healing_tag](healing_tag/README.md) (class) — A tag that marks a health change as healing.
- [health_pool_tag](health_pool_tag/README.md) (class) — A name tag for a health pool. Make one derived class per kind.
- [health_adjustment_context](health_adjustment_context/README.md) (class) — Says who caused damage or healing. It goes into `Context` of a damage_event or healing_event.
- [health_adjustment_entry](health_adjustment_entry/README.md) (class) — An amount of health to change, paired with tags for its kind.
- [health_adjustment_result_entry](health_adjustment_result_entry/README.md) (class) — What took effect on one pool. health_adjustment_result holds one or more of these in `Results`.
- [health_adjustment_result](health_adjustment_result/README.md) (class) — What damage or healing actually did. You get it from `Event.Result` after sending, and from `OnDamaged` and `OnHealed`.
- [health_adjustment_event](health_adjustment_event/README.md) (class) — The shared contents of damage_event and healing_event.
- [damage_event](damage_event/README.md) (class) — A `scene_event` that damages an entity with a health_component.
- [healing_event](healing_event/README.md) (class) — A `scene_event` that heals an entity with a health_component.
- [health_pool_entry](health_pool_entry/README.md) (class, 1 function) — One bar of health. Make one each for health, shield, armor and so on, and add them with `AddHealthPool` of a health_component.
- [health_component](health_component/README.md) (class, 9 functions) — Gives a Scene Graph entity health. Attach it to breakable objects and enemies you build yourself.
- [health_adjustment_modifier](health_adjustment_modifier/README.md) (class, 3 functions) — A part that changes the amount of damage or healing before it reaches the health.
- [health_adjustment_modifier_stack](health_adjustment_modifier_stack/README.md) (class, 3 functions) — Holds health_adjustment_modifiers in order.

## `/UnrealEngine.com/BasicShapes`

## `/UnrealEngine.com/Characters`

## `/UnrealEngine.com/Characters/Cosmetics`
- [Module level](Cosmetics/README.md) (0 functions, 1 value) — The module with the types for changing how characters look: making outfits, putting them on and listing them in a picker.
- [cosmetic_category](cosmetic_category/README.md) (class) — A slot for something a character wears. Each slot holds one item, and putting on a new one replaces the old.
- [cosmetic_style](cosmetic_style/README.md) (class) — Lets one outfit look different depending on the kind of experience.
- [cosmetic](cosmetic/README.md) (class, 4 functions) — One item that changes how a character looks, such as an outfit.
- [cosmetic_loadout_component](cosmetic_loadout_component/README.md) (class, 2 functions) — Holds what a character is wearing. Use `SetCosmetic` to change it.
- `cosmetic_component` (class)
- [cosmetic_prefab](cosmetic_prefab/README.md) (class) — The prefab behind a cosmetic item. It brings together the components for its name, descriptions and icon.

## `/UnrealEngine.com/Characters/Cosmetics/Outfits`
- [Module level](Outfits/README.md) (0 functions, 1 value) — The module that holds `OutfitCosmeticCategory`, the slot for outfits.

## `/UnrealEngine.com/Abilities`
- [ability_context](ability_context/README.md) (class) — The data of one ability use: who used it, who helped and who was hit.
- [ability_effect](ability_effect/README.md) (class) — The effect entity created each time an ability is used.
- [ability](ability/README.md) (class, 5 functions) — The blueprint of an ability: whether it can be used, what data it passes, and which effect it produces.
- `cancel_reason` (class)
- [ability_effect_component](ability_effect_component/README.md) (class, 5 functions) — The component on an effect entity that handles its beginning, end and cancellation.

## `/UnrealEngine.com/Temporary`
- [Module level](Temporary/README.md) (1 function, 0 values) — The module that holds `SortBy` for sorting arrays.

## `/UnrealEngine.com/Temporary/SpatialMath`
- [Module level](SpatialMath/README.md) (33 functions, 2 values) — The older SpatialMath, with X, Y and Z axes.
- [rotation](rotation/README.md) (struct, 20 functions) — The older type for orientations and rotations.
- [transform](transform/README.md) (struct) — The older type that combines a position, a rotation and a scale.
- [vector3](vector3/README.md) (struct, 7 functions) — The older type for positions and directions, with X (forward), Y (right) and Z (up).

## `/UnrealEngine.com/Temporary/UI`
- [Module level](UI/README.md) (17 functions, 0 values) — The module for building screens in Verse.
- [vector2](vector2/README.md) (struct, 5 functions) — A value with two decimal numbers, `X` and `Y`.
- [vector2i](vector2i/README.md) (struct) — A pair of whole numbers, `X` and `Y`. Use it where fractions would make no sense, such as cells on a grid.
- [player_ui](player_ui/README.md) (class, 3 functions) — The screen of one player. UI built in Verse becomes visible only after you pass it to `AddWidget` here.
- [widget](widget/README.md) (class, 6 functions) — The base type of everything shown on the screen.
- [player_ui_slot](player_ui_slot/README.md) (struct) — Settings for showing a widget on the screen: its order relative to other screens, and whether it takes the player's input while shown.
- [ui_input_mode](ui_input_mode/README.md) (enum) — Chooses whether a widget on the screen takes the player's input.
- [widget_message](widget_message/README.md) (struct) — The value UI events pass to your function.
- [widget_visibility](widget_visibility/README.md) (enum) — Chooses whether a widget is shown, hidden while keeping its space, or hidden with its space closed up.
- [orientation](orientation/README.md) (enum) — Chooses whether a stack_box lines up its items across (`Horizontal`, left to right) or down (`Vertical`, top to bottom).
- [horizontal_alignment](horizontal_alignment/README.md) (enum) — Chooses whether a widget sits at the left, center or right of the space it was given, or stretches across it.
- [vertical_alignment](vertical_alignment/README.md) (enum) — Chooses whether a widget sits at the top, center or bottom of the space it was given, or stretches to its height.
- [anchors](anchors/README.md) (struct) — Decides where on the screen the reference of a widget in a `canvas` lies, as fractions from 0 to 1.
- [margin](margin/README.md) (struct) — Four lengths in one value: left, top, right and bottom.
- [button](button/README.md) (class, 4 functions) — Turns any single widget into a button that reacts wherever it is clicked.
- [button_slot](button_slot/README.md) (struct) — The content of a button and how it is placed.
- [canvas](canvas/README.md) (class, 2 functions) — A container that places widgets anywhere on the screen.
- [canvas_slot](canvas_slot/README.md) (struct) — Settings that decide where on the screen, and how large, a widget appears inside a canvas.
- [color_block](color_block/README.md) (class, 6 functions) — A rectangle filled with one color. Use it for text backgrounds, a sheet that darkens the screen, borders, and health or charge gauges.
- [image_tiling](image_tiling/README.md) (enum) — Whether an image stretches to fill its box or repeats as a pattern.
- [texture_block](texture_block/README.md) (class, 8 functions) — Shows a texture on the screen. Use it for icons, maps and picture cards.
- [material_block](material_block/README.md) (class, 6 functions) — Shows a material on the screen. Use it for looks a single image cannot give, such as a round gauge or a glowing frame.
- [overlay](overlay/README.md) (class, 2 functions) — A container that stacks widgets in the same place.
- [overlay_slot](overlay_slot/README.md) (struct) — Settings for one layer of an overlay: the padding and alignment used when text sits on a background.
- [stack_box](stack_box/README.md) (class, 2 functions) — A container that lines widgets up vertically or horizontally: menu buttons, rows of a scoreboard, a name next to its price.
- [stack_box_slot](stack_box_slot/README.md) (struct) — Settings for one item in a stack_box: its padding, its alignment and how much of the remaining space it gets.
- [text_justification](text_justification/README.md) (enum) — Chooses how the lines of a text are aligned.
- [text_overflow_policy](text_overflow_policy/README.md) (enum) — What happens to text that does not fit: cut it off, or replace the rest with an ellipsis.
- [text_wrapping_policy](text_wrapping_policy/README.md) (enum) — Where a line may be broken when text wraps.
- [text_base](text_base/README.md) (class, 12 functions) — The base type of text_block. The settings for text, color, size and wrapping all live here.

## `/UnrealEngine.com/Temporary/Curves`
- [editable_curve](editable_curve/README.md) (class, 1 function) — A number that changes over time, drawn as a graph in the editor.

## `/UnrealEngine.com/Temporary/Diagnostics`
- [debug_draw_duration_policy](debug_draw_duration_policy/README.md) (enum) — How long something drawn with debug_draw stays.
- `debug_draw_channel` (class)
- [debug_draw](debug_draw/README.md) (class, 13 functions) — A development tool that draws lines, spheres, boxes, arrows and text in the level.
- [log_level](log_level/README.md) (enum) — How important a log line is. Pass it to `Print` on a log, as in `?Level := log_level.Warning`.
- `log_channel` (class)
- [log](log/README.md) (class, 2 functions) — A class for writing logs with a channel name and a level.

## `/UnrealEngine.com/Assets`
- [Module level](Assets/README.md) (1 function, 0 values) — A module with the function that plays a particle effect anywhere you like.
