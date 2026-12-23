# fort_hud_controller.ShowElements

> Summary: Shows a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Shows a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules.
ShowElements<public>(HUDElements:[]hud_element_identifier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `HideElements → ShowElements → ResetElementVisibility → the three ForPlayer ones (build menu and elimination count)` → `no error`

## Example
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# 指定したHUD要素を全プレイヤーに表示する。プレイヤー別のルールが優先されるため、`ForPlayer` 関数のルールで上書きされることがある。
showelements_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        HUD := Playspace.GetHUDController()
        HUD.ShowElements(array{creative_hud_identifier_health{}, creative_hud_identifier_equipped_item{}})
```
