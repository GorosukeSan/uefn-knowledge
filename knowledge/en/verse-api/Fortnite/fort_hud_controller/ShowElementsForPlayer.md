# fort_hud_controller.ShowElementsForPlayer

> Summary: Shows a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Shows a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
ShowElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): screen: after `HideElements(all)`, `ShowElementsForPlayer` on only health and shield showed only the health bar (no number)

## Example
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# 指定したHUD要素を1人のプレイヤーに表示する。全体向けのルールを上書きし、元に戻すには `ResetElementsForPlayer` を呼ぶ。
showelementsforplayer_example := class(creative_device):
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
            HUD.ShowElementsForPlayer(Player, array{creative_hud_identifier_health{}, creative_hud_identifier_equipped_item{}})
```
