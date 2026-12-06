# SpatialMath.MakeRotationFromYawPitchRollDegrees

> Summary: Makes a `rotation` by applying `YawRightDegrees`, `PitchUpDegrees`, and `RollClockwiseDegrees`, in that order: * first a *yaw* about the Z axis with a positive angle indicating a clockwise rotation when viewed from above, * then a *pitch* about the new Y axis with a positive angle indicating 'nose up', * followed by a *roll* about the new X axis axis with a positive angle indicating a clockwise rotation when viewed along +X. Note that these conventions differ from `MakeRotation` but match `ApplyYaw`, `ApplyPitch`, and `ApplyRoll`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Makes a `rotation` by applying `YawRightDegrees`, `PitchUpDegrees`, and `RollClockwiseDegrees`, in that order:
# * first a *yaw* about the Z axis with a positive angle indicating a clockwise rotation when viewed from above,
# * then a *pitch* about the new Y axis with a positive angle indicating 'nose up',
# * followed by a *roll* about the new X axis axis with a positive angle indicating a clockwise rotation when viewed along +X.
# Note that these conventions differ from `MakeRotation` but match `ApplyYaw`, `ApplyPitch`, and `ApplyRoll`.
(/UnrealEngine.com/Temporary/SpatialMath:)MakeRotationFromYawPitchRollDegrees<native><public>(YawRightDegrees:float, PitchUpDegrees:float, RollClockwiseDegrees:float)<reads><converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates

## Specification
- Direction (digest description): Yaw is around the Z axis, positive clockwise seen from above (to the right). Pitch is around the new Y axis, positive for nose up. Roll is around the new X axis, positive clockwise when looking along +X. The order of application is Yaw → Pitch → Roll.
- Partially verified (v43.12, in the editor): Yaw 90 gives X → (0,1,0), angle 90, axis (0,0,1).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Rotate X by Yaw 90, angle, and axis` → `rotateX=(X=0.000000,Y=1.000000,Z=0.000000) angle=90.000000 axis=(X=0.000000,Y=0.000000,Z=1.000000)`

## Notes
- `/Verse.org/SpatialMath` also has a function with the same name, [MakeRotationFromYawPitchRollDegrees](../../Verse/SpatialMath/MakeRotationFromYawPitchRollDegrees.md). The editor record shows that the Yaw and Pitch degrees mean the same thing when converted with FromRotation ([FromRotation](FromRotation.md)).
- The explanation of the sign convention differs from [MakeRotation](MakeRotation.md) (axis and angle, radians) (a note in the digest).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
LookDownRight()<reads>:rotation = MakeRotationFromYawPitchRollDegrees(90.0, -30.0, 0.0)
```
