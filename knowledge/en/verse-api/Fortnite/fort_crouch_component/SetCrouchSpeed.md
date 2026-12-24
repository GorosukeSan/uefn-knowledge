# fort_crouch_component.SetCrouchSpeed

> Summary: Set the crouched movement speed with a single value, up to v43.12.
> Applies to: UEFN v43.12 | Module: `/Fortnite.com/Characters`

Removed from the digest in v44.00. Use [SetCrouchRunSpeed](SetCrouchRunSpeed.md), [SetCrouchJogSpeed](SetCrouchJogSpeed.md) and [SetCrouchWalkSpeed](SetCrouchWalkSpeed.md) instead.

## How to rewrite it
In v44.00 the single speed was split by how the character moves. The `CrouchSpeed` field also became three: `CrouchWalkSpeed`, `CrouchJogSpeed` and `CrouchRunSpeed`.

To change only the forward speed, `SetCrouchRunSpeed` is enough, because by default a character moving forward always counts as running. Other directions, such as backward, use the value of `SetCrouchJogSpeed`.

```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }

# Uses the same speed for crouching forward and in the other directions
SetAllCrouchSpeeds(Character:entity, Speed:float)<transacts>:void =
    if (Crouch := Character.GetComponent[fort_crouch_component]):
        Crouch.SetCrouchRunSpeed(Speed)
        Crouch.SetCrouchJogSpeed(Speed)
```
(type-checked, v44.10)

To slow down only sideways or backward movement, adjust the multipliers (0 to 1) with [SetSidewaysSpeedModifier](SetSidewaysSpeedModifier.md) and [SetBackwardSpeedModifier](SetBackwardSpeedModifier.md) instead of the speeds.

## Declaration up to v43.12
```verse
SetCrouchSpeed<native><public>(NewCrouchSpeed:float)<transacts>:void
```

## Related
- [fort_crouch_component](README.md)
