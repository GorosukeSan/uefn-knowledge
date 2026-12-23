# UI.HideHUDElements

> Summary: Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().HideElements()`. Hides a set of HUD elements.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## Declaration
```verse
@deprecated {Message := "Use `fort_playspace.GetHUDController().HideElements()` instead."}
# Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().HideElements()`.
# Hides a set of HUD elements.
(PlayerUI:player_ui).HideHUDElements<native><public>(HUDElements:[]hud_element_identifier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@deprecated {Message := "Use `fort_playspace.GetHUDController().HideElements()` instead."}`: deprecated
- Extension function: call `X.HideHUDElements(...)` on a value of `player_ui`

## Behavior in the editor
- v44.00: `HideHUDElements → ResetHUDElementVisibility` → `no error`
- v44.00: screen: only the minimap disappeared

## Notes
- Deprecated. Use `fort_playspace.GetHUDController().HideElements()` instead.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

hidehudelements_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent], PlayerUI := GetPlayerUI[Player]):
            PlayerUI.HideHUDElements(array{creative_hud_identifier_elimination_counter{}})
```
