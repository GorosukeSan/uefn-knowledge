# fort_strafeable

> Summary: Sets how much slower a character moves sideways or backwards. You use it through `fort_locomotion_component` and `fort_crouch_component`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## How to use it
The values multiply the forward speed. At `1.0` the character is equally fast in every direction. This removes the slowdown for both.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

RemoveStrafeSlowdown(Agent:agent):void =
    if (Locomotion := Agent.GetFortCharacter[].GetEntity[].GetComponent[fort_locomotion_component]):
        Locomotion.SetSidewaysSpeedModifier(1.0)
        Locomotion.SetBackwardSpeedModifier(1.0)
```

The defaults are 0.8 sideways and 0.65 backwards. Lower the backward value to make shooting while retreating weaker.

## Behavior and notes
- The values stay between 0 and 1. Passing `3.0` gives `1.0`, so moving backwards can never be faster than moving forwards (v44.00).
- They apply while jogging or running. Walking has the same speed in every direction.
- Crouching has its own values, so change them on `fort_crouch_component` too.
- A respawn gives the character a new `entity`, so set the values again each time.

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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `SidewaysSpeedModifier` | `float` | Multiplier for moving sideways |
| `BackwardSpeedModifier` | `float` | Multiplier for moving backwards |

## Functions
| Function | Description |
| --- | --- |
| `SetSidewaysSpeedModifier` | Sets the sideways multiplier |
| `SetBackwardSpeedModifier` | Sets the backward multiplier |

## Related
- [fort_locomotion_component](../fort_locomotion_component/README.md)
- [fort_crouch_component](../fort_crouch_component/README.md)
