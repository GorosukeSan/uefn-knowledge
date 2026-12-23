# fort_hud_controller.ResetElementsForPlayer

> Summary: Resets the player-specific visibility rules of a set of HUD elements for a single player. Note: This will not reset rules that have been set by means other than the 'PerPlayer' functions.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Resets the player-specific visibility rules of a set of HUD elements for a single player. Note: This will not reset rules that have been set by means other than the 'PerPlayer' functions.
ResetElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `player_hud_identifier_all: HideElementsForPlayer → ResetElementsForPlayer` → `no error`
- Partially verified (v44.00, in the editor): screen: checked on the minimap, it disappeared / came back as specified (per-player settings are restored with `ResetElementsForPlayer`)

## Example
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# 1人のプレイヤーについて、指定したHUD要素のプレイヤー別の表示ルールをリセットする。`PerPlayer` 関数以外で設定されたルールはリセットされない。
resetelementsforplayer_example := class(creative_device):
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
            HUD.ResetElementsForPlayer(Player, array{creative_hud_identifier_health{}, creative_hud_identifier_equipped_item{}})
```
