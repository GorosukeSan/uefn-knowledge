# fort_hud_controller

> Summary: A HUD controller that allows for showing and hiding of HUD elements.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI`

## Declaration
```verse
# A HUD controller that allows for showing and hiding of HUD elements.
fort_hud_controller<native><public> := interface<epic_internal>:
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [ShowElements](ShowElements.md) | Shows a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since p |
| [HideElements](HideElements.md) | Hides a set of HUD elements for every player. Note: This can be overridden by rules set by 'ForPlayer' functions since p |
| [ResetElementVisibility](ResetElementVisibility.md) | Resets the visibility for a set of HUD elements for every player. Note: This will not clear player specific rules set by |
| [ShowElementsForPlayer](ShowElementsForPlayer.md) | Shows a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the |
| [HideElementsForPlayer](HideElementsForPlayer.md) | Hides a set of HUD elements for a single player. Note: This overrides general rules set by non-player functions for the |
| [ResetElementsForPlayer](ResetElementsForPlayer.md) | Resets the player-specific visibility rules of a set of HUD elements for a single player. Note: This will not reset rule |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
