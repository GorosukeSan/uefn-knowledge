# fort_hud_controller.HideElements

> Summary: Hides a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Hides a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules.
HideElements<public>(HUDElements:[]hud_element_identifier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `HideElements → ResetElementVisibility on the shield HUD` → `no error`
- Partially verified (v44.00, in the editor): screen: checked on the minimap, it disappeared / came back as specified (per-player settings are restored with `ResetElementsForPlayer`)

## Example
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# HUD の要素を全員に隠す（Show / Reset で戻す）。
hideelements_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        HUD := Playspace.GetHUDController()
        HUD.HideElements(array{creative_hud_identifier_health{}, creative_hud_identifier_equipped_item{}})
```
