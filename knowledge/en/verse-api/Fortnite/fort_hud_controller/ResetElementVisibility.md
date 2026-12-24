# fort_hud_controller.ResetElementVisibility

> Summary: Resets the visibility for a set of HUD elements for every player. Note: This will not clear player specific rules set by the 'ForPlayer' functions which can only be reset by calling 'ResetElementsForPlayer'.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Resets the visibility for a set of HUD elements for every player. Note: This will not clear player specific rules set by the 'ForPlayer' functions which can only be reset by calling 'ResetElementsForPlayer'.
ResetElementVisibility<public>(HUDElements:[]hud_element_identifier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: screen: `HideElements(all) → ResetElementVisibility(all)` restores the HUD. The minimap too. However, a minimap hidden with `HideElementsForPlayer` was not restored with `ResetElementVisibility` and was restored with `ResetElementsForPlayer`

## Example
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# Resets the visibility settings of the given HUD elements for all players. Per-player rules set by `ForPlayer` functions remain and can only be reset with `ResetElementsForPlayer`.
resetelementvisibility_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        HUD := Playspace.GetHUDController()
        HUD.ResetElementVisibility(array{creative_hud_identifier_health{}, creative_hud_identifier_equipped_item{}})
```
