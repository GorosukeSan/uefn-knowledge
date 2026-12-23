# UI.ResetHUDElementVisibility

> Summary: Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().ResetElementVisibility()`. Resets the visibility for a set of HUD elements.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
@deprecated {Message := "Use `fort_playspace.GetHUDController().ResetElementVisibility()` instead."}
# Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().ResetElementVisibility()`.
# Resets the visibility for a set of HUD elements.
(PlayerUI:player_ui).ResetHUDElementVisibility<native><public>(HUDElements:[]hud_element_identifier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@deprecated {Message := "Use `fort_playspace.GetHUDController().ResetElementVisibility()` instead."}`: deprecated
- Extension function: call `X.ResetHUDElementVisibility(...)` on a value of `player_ui`

## Behavior in the editor
- Partially verified (v44.00, in the editor): screen: the minimap hidden with `player_ui.HideHUDElements(minimap)` came back with `ResetHUDElementVisibility`

## Notes
- Deprecated. Use `fort_playspace.GetHUDController().ResetElementVisibility()` instead.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

resethudelementvisibility_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent], PlayerUI := GetPlayerUI[Player]):
            PlayerUI.ResetHUDElementVisibility(array{creative_hud_identifier_elimination_counter{}})
```
