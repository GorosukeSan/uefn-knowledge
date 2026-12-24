# fort_hud_controller.HideElementsForPlayer

> Summary: Hides a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Hides a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
HideElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v43.12: `player_hud_identifier_all: HideElementsForPlayer → ResetElementsForPlayer` → `no error`
- v44.00: screen: checked on the minimap, it disappeared / came back as specified (per-player settings are restored with `ResetElementsForPlayer`)

## Example
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# Hides HUD elements only for the given player.
hideelementsforplayer_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Playspace := GetPlayspace()
        HUD := Playspace.GetHUDController()
        if:
            Player := player[Agent]
        then:
            HUD.HideElementsForPlayer(Player, array{creative_hud_identifier_health{}, creative_hud_identifier_equipped_item{}})
```
