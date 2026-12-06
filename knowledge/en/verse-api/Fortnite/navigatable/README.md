# navigatable

> Summary: navigatable
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component` instead."}
navigatable<public> := interface<epic_internal>:
```

- `@deprecated {Message := "Use `npc_actions_component` instead."}`: deprecated

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetCurrentDestination](GetCurrentDestination.md) | Return the current destination of the character |
| [NavigateTo](NavigateTo.md) | Navigate toward the specified target |
| [StopNavigation](StopNavigation.md) | Stop navigation |
| [Wait](Wait.md) | Wait for a specific duration |
| [SetMovementSpeedMultiplier](SetMovementSpeedMultiplier.md) | Apply a multiplier on the movement speed (Multiplier is clamped between 0.5 and 2) |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
