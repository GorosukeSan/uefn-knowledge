# fort_hud_controller.ShowElementsForPlayer

> Summary: Shows a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Shows a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
ShowElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
