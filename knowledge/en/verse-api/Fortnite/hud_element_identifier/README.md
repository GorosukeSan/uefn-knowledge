# hud_element_identifier

> Summary: Type that points at a part of the standard HUD to show or hide. There are 39 types, one per part, such as health or the map.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## When to use it
The standard display can get in the way when you show your own screen or play a cutscene. Put the types of the parts to hide in an array and pass it to a function of [fort_hud_controller](../fort_hud_controller/README.md).

The types on this page only say which part. Who it applies to, and whether it is shown or hidden, is decided by the function: `HideElementsForPlayer` for one player, `HideElements` for everyone.

## How to use it
Add `{}` to the type names and list them in an array.

```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# Hides the map and the score from the screen of whoever pressed the button
clean_view_device<public> := class(creative_device):

    @editable
    HideButton:button_device = button_device{}

    Hidden:[]hud_element_identifier = array:
        creative_hud_identifier_minimap{}
        creative_hud_identifier_elimination_counter{}
        creative_hud_identifier_player_count{}

    OnBegin<override>()<suspends>:void =
        Subscription := HideButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            Subscription.Cancel()
            # Bring back what was hidden when the device ends
            for (Player : GetPlayspace().GetPlayers()):
                GetPlayspace().GetHUDController().ResetElementsForPlayer(Player, Hidden)
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            GetPlayspace().GetHUDController().HideElementsForPlayer(Player, Hidden)
```
(type-checked, v44.10)

To restore them, pass the same array to `ResetElementsForPlayer`. If each feature restores only what it hid itself, features do not fight each other.

## List of types
Names that start with `creative_hud_identifier_` are shortened to `…`.

| Part | Types |
| --- | --- |
| Everything | `creative_hud_identifier_all`, `player_hud_identifier_all` |
| Health and shields | `…health`, `…health_numbers`, `…shields`, `…shield_numbers` |
| Inventory | `…player_inventory`, `…equipped_item` |
| Map | `…minimap`, `…map_prompts` |
| Building and resources | `…build_menu`, `…crafting_resources` |
| Team and score | `…team_info`, `…player_count`, `…elimination_counter` |
| Rounds and storm | `…round_info`, `…round_timer`, `…storm_timer`, `…storm_notifications` |
| Experience | `…experience_level`, `…experience_supercharged`, `…experience_ui` |
| Prompts and notices | `…interaction_prompts`, `…pickup_stream`, `…hud_info` |
| World resources | `hud_identifier_world_resource_wood`, `hud_identifier_world_resource_stone`, `hud_identifier_world_resource_metal`, `hud_identifier_world_resource_permanite`, `hud_identifier_world_resource_gold_currency`, `hud_identifier_world_resource_ingredient` |
| Visual sound effects | `hud_identifier_visual_sound_effect_weapons`, `hud_identifier_visual_sound_effect_loot`, `hud_identifier_visual_sound_effect_movement`, `hud_identifier_visual_sound_effect_vehicle`, `hud_identifier_visual_sound_effect_healing`, `hud_identifier_visual_sound_effect_all` |
| Misspelled | `…mimimap`, `…shileds` |

## Behavior and notes
Hiding everything with `creative_hud_identifier_all` also removes interaction prompts such as "press to open". `player_hud_identifier_all` includes the hotbar. If anything should stay, list the parts to hide one by one.

`mimimap` and `shileds` are misspelled names that were left in. On v43.00, the correctly spelled `minimap` and `shields` were enough to hide those parts.

Player names above heads are not in this list. See [Controlling the Standard Fortnite HUD](../../../uefn/03_UI_Presentation/FortniteHUDControl.md) for detailed usage.

## Declaration
```verse
# Used to identify a HUD element.
hud_element_identifier<native><public> := class<abstract><epic_internal>:
```

You cannot make new identifiers of your own (`<epic_internal>`).
