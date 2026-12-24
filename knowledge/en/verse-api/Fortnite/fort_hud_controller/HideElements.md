# fort_hud_controller.HideElements

> Summary: Hides a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Hides a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules.
HideElements<public>(HUDElements:[]hud_element_identifier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v43.12: `HideElements → ResetElementVisibility on the shield HUD` → `no error`
- v44.00: screen: checked on the minimap, it disappeared / came back as specified (per-player settings are restored with `ResetElementsForPlayer`)

## Example
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# Hides HUD elements for everyone (restore with Show / Reset).
hideelements_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        HUD := Playspace.GetHUDController()
        HUD.HideElements(array{creative_hud_identifier_health{}, creative_hud_identifier_equipped_item{}})
```
