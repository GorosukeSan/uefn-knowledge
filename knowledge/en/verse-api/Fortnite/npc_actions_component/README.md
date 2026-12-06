# npc_actions_component

> Summary: Fortnite NPC AI actions management
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite NPC AI actions management
npc_actions_component<native><public> := class<final_super><epic_internal>(component):
```

- `@available {MinUploadedAtFNVersion := 3900}` (usable in projects uploaded with v39.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DefaultMovementType` | `var<private> DefaultMovementType<native><protected>:movement_type = external {}` |  |
| `MovementSpeedMultiplier` | `var MovementSpeedMultiplier<public>:float = external {}` | Multiplier on the movement speed (value is clamped between 0.5 and 2). |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetCurrentDestination](GetCurrentDestination.md) | Return the current destination of the character. |
| [NavigateTo](NavigateTo.md) | Navigate toward the specified navigation target. |
| [StopNavigation](StopNavigation.md) | Stop navigation. |
| [Idle](Idle.md) | Stay idle for a specific duration. |
| [Focus](Focus.md) | Look at the specified location. If LockFocus is false, the action stops once the NPC is facing the position. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
