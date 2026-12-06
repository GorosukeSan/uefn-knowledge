# fort_hurdle_component

> Summary: Component encapsulating traversal over low obstacles at full forward speed
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating traversal over low obstacles at full forward speed
fort_hurdle_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AutoHurdle` `@editable` | `var<private> AutoHurdle<native><public>:logic = external {}` | Whether the character automatically hurdles. |
| `HurdleOverJumpableObjects` `@editable` | `var<private> HurdleOverJumpableObjects<native><public>:logic = external {}` | Whether the character can hurdle over low obstacles when they can be jumped over. |
| `HurdleEvent` | `HurdleEvent<native><public>:listenable(entity) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetAutoHurdle](SetAutoHurdle.md) |  |
| [SetHurdleOverJumpableObjects](SetHurdleOverJumpableObjects.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Behavior in the editor
(Unverified)
