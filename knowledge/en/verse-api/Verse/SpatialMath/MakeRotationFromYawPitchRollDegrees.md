# SpatialMath.MakeRotationFromYawPitchRollDegrees

> Summary: Builds an orientation from three angles: left/right (yaw), up/down (pitch) and tilt (roll). Use it when the angles are set in the editor or come from a view.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SpatialMath`

## When to use it
It suits things aimed by numbers, such as a cannon or a camera at "30 degrees right, 15 degrees up". If you know the position of the target, passing the direction to [MakeShortestRotationBetween](MakeShortestRotationBetween.md) is easier than computing angles.

| Parameter | A positive angle |
| --- | --- |
| `YawAngle` | Faces right |
| `PitchAngle` | Faces up |
| `RollAngle` | Raises the left side |

Left and right are the opposite of passing the up axis to [MakeRotationDegrees](MakeRotationDegrees.md).

## How to use it
This component aims by the angles set in the Details panel, relative to how the entity was placed.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

cannon_aim_component<public> := class<final_super>(component):

    # Positive is right (degrees)
    @editable
    YawDegrees:float = 30.0

    # Positive is up (degrees)
    @editable
    PitchDegrees:float = 15.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Placed := Entity.GetLocalTransform()
        Aim := MakeRotationFromYawPitchRollDegrees(YawDegrees, PitchDegrees, 0.0)
        NewTransform := transform:
            Translation := Placed.Translation
            Rotation := Aim * Placed.Rotation
            Scale := Placed.Scale
        Entity.SetLocalTransform(NewTransform)
```

With `Aim * Base`, right and up are seen from the placed orientation. `Base * Aim` turns around the world axes instead, so a turret placed at a slant would point somewhere else.

## Behavior and notes
- Yaw is applied first, then pitch, then roll. The last two turn around the object's own axes after the earlier turns, just as a turret swings sideways and then raises its barrel.
- Mind the sign when you compute yaw from a position. `ArcTan(Offset.Left, Offset.Forward)` is positive to the left, so negate it before passing it here.
- Read the angles back with [GetYawPitchRollDegrees](../rotation/GetYawPitchRollDegrees.md). Yaw and roll are brought into -180 to 180, so 200 comes back as -160.
- `MakeRotationFromEulerDegrees` follows a different convention in both axis order and sign. The same three numbers give a different orientation.

## Declaration
```verse
@vm_no_effect_token
# Degrees version of `MakeRotationFromYawPitchRollRadians`
MakeRotationFromYawPitchRollDegrees<native><public>(YawAngle:float, PitchAngle:float, RollAngle:float)<reads><converges><predicts>:rotation
```

## Related
- [rotation](../rotation/README.md)
- [The two SpatialMath modules](../../UnrealEngine/SpatialMath/README.md)
