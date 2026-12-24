# fort_hud_controller

> Summary: A HUD controller that allows for showing and hiding of HUD elements.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## Declaration
```verse
# A HUD controller that allows for showing and hiding of HUD elements.
fort_hud_controller<native><public> := interface<epic_internal>:
    # Shows a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules.
    ShowElements<public>(HUDElements:[]hud_element_identifier):void

    # Hides a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules.
    HideElements<public>(HUDElements:[]hud_element_identifier):void

    # Resets the visibility for a set of HUD elements for every player. Note: This will not clear player specific rules set by the 'ForPlayer' functions which can only be reset by calling 'ResetElementsForPlayer'.
    ResetElementVisibility<public>(HUDElements:[]hud_element_identifier):void

    # Shows a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
    ShowElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void

    # Hides a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the given elements. Call 'ResetElementsForPlayer' in order to return the player to general behavior
    HideElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void

    # Resets the player-specific visibility rules of a set of HUD elements for a single player. Note: This will not reset rules that have been set by means other than the 'PerPlayer' functions.
    ResetElementsForPlayer<public>(Player:player, HUDElements:[]hud_element_identifier):void
```

## Functions
| Function | Description (digest) |
| --- | --- |
| `ShowElements` | Shows a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since player specific rules are prioritized over general rules. |
| [HideElements](HideElements.md) | Hides a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since p |
| [ResetElementVisibility](ResetElementVisibility.md) | Resets the visibility for a set of HUD elements for every player. Note: This will not clear player specific rules set by |
| [ShowElementsForPlayer](ShowElementsForPlayer.md) | Shows a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the |
| [HideElementsForPlayer](HideElementsForPlayer.md) | Hides a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the |
| [ResetElementsForPlayer](ResetElementsForPlayer.md) | Resets the player-specific visibility rules of a set of HUD elements for a single player. Note: This will not reset rule |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
