# fort_hud_controller.ResetElementVisibility

> Summary: Resets the visibility for a set of HUD elements for every player. Note: This will not clear player specific rules set by the 'ForPlayer' functions which can only be reset by calling 'ResetElementsForPlayer'.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Resets the visibility for a set of HUD elements for every player. Note: This will not clear player specific rules set by the 'ForPlayer' functions which can only be reset by calling 'ResetElementsForPlayer'.
ResetElementVisibility<public>(HUDElements:[]hud_element_identifier):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
