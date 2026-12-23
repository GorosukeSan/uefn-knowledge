# fort_hud_controller.ResetElementVisibility

> Summary: Resets the visibility for a set of HUD elements for every player. Note: This will not clear player specific rules set by the 'ForPlayer' functions which can only be reset by calling 'ResetElementsForPlayer'.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Resets the visibility for a set of HUD elements for every player. Note: This will not clear player specific rules set by the 'ForPlayer' functions which can only be reset by calling 'ResetElementsForPlayer'.
ResetElementVisibility<public>(HUDElements:[]hud_element_identifier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): screen: `HideElements(all) → ResetElementVisibility(all)` restores the HUD. The minimap too. However, a minimap hidden with `HideElementsForPlayer` was not restored with `ResetElementVisibility` and was restored with `ResetElementsForPlayer`

## Example
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# 指定したHUD要素の表示設定を全プレイヤー分リセットする。`ForPlayer` 関数で設定したプレイヤー別のルールは消えず、`ResetElementsForPlayer` でのみリセットできる。
resetelementvisibility_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        HUD := Playspace.GetHUDController()
        HUD.ResetElementVisibility(array{creative_hud_identifier_health{}, creative_hud_identifier_equipped_item{}})
```
