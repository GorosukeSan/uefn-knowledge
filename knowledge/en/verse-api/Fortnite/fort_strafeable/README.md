# fort_strafeable

> Summary: Implemented by movement components whose ground speed depends on the angle between the movement direction and the character's facing. Applies while jogging or running; walking keeps full speed.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Implemented by movement components whose ground speed depends on the angle between the movement direction and the character's facing. Applies while jogging or running; walking keeps full speed.
fort_strafeable<native><public> := interface<epic_internal>:
    var<private> SidewaysSpeedModifier<public>:float

    SetSidewaysSpeedModifier<public>(NewSidewaysSpeedModifier:float)<transacts>:void

    var<private> BackwardSpeedModifier<public>:float

    SetBackwardSpeedModifier<public>(NewBackwardSpeedModifier:float)<transacts>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SidewaysSpeedModifier` | `var<private> SidewaysSpeedModifier<public>:float` |  |
| `BackwardSpeedModifier` | `var<private> BackwardSpeedModifier<public>:float` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetSidewaysSpeedModifier](SetSidewaysSpeedModifier.md) |  |
| [SetBackwardSpeedModifier](SetBackwardSpeedModifier.md) |  |

## Behavior in the editor
(Unverified)
