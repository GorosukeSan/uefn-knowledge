# UI.ShowHUDElements

> Summary: Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().ShowElements()`. Shows a set of HUD elements.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
@deprecated {Message := "Use `fort_playspace.GetHUDController().ShowElements()` instead."}
# Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().ShowElements()`.
# Shows a set of HUD elements.
(PlayerUI:player_ui).ShowHUDElements<native><public>(HUDElements:[]hud_element_identifier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@deprecated {Message := "Use `fort_playspace.GetHUDController().ShowElements()` instead."}`: deprecated
- Extension function: call `X.ShowHUDElements(...)` on a value of `player_ui`

## Behavior in the editor
- Partially verified (v43.12, in the editor): `HideHUDElements / ShowHUDElements / ResetHUDElementVisibility of player_ui` → `no error`
