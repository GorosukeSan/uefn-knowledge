# UI.ResetHUDElementVisibility

> Summary: Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().ResetElementVisibility()`. Resets the visibility for a set of HUD elements.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI`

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

## Notes
- Deprecated. Use `fort_playspace.GetHUDController().ResetElementVisibility()` instead.
