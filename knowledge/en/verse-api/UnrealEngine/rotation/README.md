# rotation
> Summary: The older type for orientations and rotations. Use this page to read older code and to rewrite it with [rotation](../../Verse/rotation/README.md) from `/Verse.org/SpatialMath`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## When to use it
This is what `fort_character.GetViewRotation()` and `GetTransform().Rotation` return. Since v44.00, `GetGlobalViewTransform()` and `GetGlobalTransform()` give you the new type, so it does not appear in new code.

To convert a remaining value in one place, use [FromRotation](../SpatialMath/README.md).

## How to use it
Compare "30 degrees to the right of the view" in the old and the new type.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/SpatialMath }

# The old way
OldAimToRight(Character:fort_character, Degrees:float):vector3 =
    View := Character.GetViewRotation()
    View.ApplyYaw(DegreesToRadians(Degrees)).GetLocalForward()
```

The new type has no functions like `ApplyYaw`. Make the turn first and combine it with `*`.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SpatialMath }

# Returns the direction Degrees to the right of the view, with a length of 1
AimToRight(Character:fort_character, Degrees:float):vector3 =
    View := Character.GetGlobalViewTransform().Rotation
    Turn := MakeRotationFromYawPitchRollDegrees(Degrees, 0.0, 0.0)
    (Turn * View).GetForwardAxis()
```

With the turn on the left, as in `Turn * View`, it means "right as seen from the character"; on the right it means "right around the world's up axis". `ApplyYaw` is the former, so the turn goes on the left.

## Rewriting to the new type
Every angle parameter is in radians, except for `MakeRotationFromYawPitchRollDegrees`. `D` stands for a rotation made with `MakeRotationFromYawPitchRollDegrees`.

| Old type | Type in `/Verse.org` | Direction |
| --- | --- | --- |
| `A.ApplyYaw(Angle)`, `A.ApplyLocalRotationZ(Angle)` | `D * A` | Positive turns right |
| `A.ApplyPitch(Angle)` | `D * A` | Positive looks up |
| `A.ApplyRoll(Angle)` | `D * A` | Positive lowers the right side |
| `A.ApplyLocalRotationY(Angle)` | `D * A` | Positive looks **down** |
| `A.ApplyWorldRotationZ(Angle)` | `A * D` | Positive turns right |
| `A.ApplyWorldRotationY(Angle)`, `A.ApplyWorldRotationX(Angle)` | `A * D` | **Opposite sign** to pitch and roll |
| `A.RotateBy(B)` | `A * B` | |
| `A.UnrotateBy(B)` | `A * B.Invert()` | |
| `R.RotateVector(V)` | `V * R` | |
| `R.UnrotateVector(V)` | `V * R.Invert()` | |
| `GetLocalForward()` | `GetForwardAxis()` | |
| `GetLocalRight()` | `-GetLeftAxis()` | |
| `GetLocalUp()` | `GetUpAxis()` | |
| `GetAngle()` | `GetAngleRadians()` | |
| `Angles[0]` from `GetYawPitchRollDegrees()` | `Angles(0)`, same function name | |

Up and down are easy to get wrong. Positive is up for `ApplyPitch` and down for `ApplyLocalRotationY`, so `ApplyLocalRotationY(Angle)` is the same rotation as `ApplyPitch(-Angle)`. The pitch you pass to make `D` is also positive upward.

## Behavior and notes
### Reading angles back
`GetYawPitchRollDegrees()` returns a `[]float`, so reading `Angles[0]` is an expression that can fail. The new type returns a tuple that you read with `(0)`.

Yaw and roll come back within -180 to 180 and pitch within -90 to 90. A yaw of 200 came back as -160 and a pitch of 100 as (180, 80, -180) (v44.00). Do not expect the numbers you put in.

Looking almost straight up or down, with the pitch near ±90, the same orientation can be written with different pairs of yaw and roll. A tiny movement then changes the numbers a lot, so do not use angles you read back to compare or interpolate orientations.

`GetAngle()` is not limited to 0–π. A 300-degree turn around the up axis returns 300 degrees, and -60 degrees comes back as 60 degrees around the opposite axis (v44.00). To find how far apart two orientations are, use `AngularDistance` instead of subtracting.

### Inverse rotations
Make the inverse with `Invert()`. The inverse of yaw 30 and pitch 20 is yaw -31.6, pitch -17.2 and roll 10.3, not the same numbers with the sign flipped. Rebuilding a rotation from flipped angles does not bring you back.

### A rotation that does not turn
`GetAxis()` returns +X even for a rotation that does not turn. Use `GetAngle()` to check whether it turns at all.

## Declaration
```verse
@editable
@import_as("/Script/EpicGamesTemporary.FVerseRotation_Deprecated")
# An abstract representation of an orientation change in 3d-space.
(/UnrealEngine.com/Temporary/SpatialMath:)rotation<native><public> := struct<concrete>:

# Makes a `rotation` by applying `YawRightRadians` of left-handed rotation around the local +Z axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyYaw<native><public>(YawRightRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a `rotation` by applying `PitchUpRadians` of right-handed rotation around the local +Y axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyPitch<native><public>(PitchUpRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a `rotation` by applying `RollClockwiseRadians` of right-handed rotation around the local +X axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyRoll<native><public>(RollClockwiseRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the local +Y axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyLocalRotationY<public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}

# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the local +Z axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyLocalRotationZ<public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}

# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +X axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyWorldRotationX<native><public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +Y axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyWorldRotationY<native><public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +Z axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyWorldRotationZ<native><public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a `rotation` by composing `AdditionalRotation` to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).RotateBy<native><public>(AdditionalRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a `rotation` by composing the inverse of `RotationToRemove` from `InitialRotation`. such that InitialRotation = RotateBy(UnrotateBy(InitialRotation, RotationToRemove), RotationToRemove). This is equivalent to RotateBy(InitialRotation, InvertRotation(RotationToRemove))
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).UnrotateBy<native><public>(RotationToRemove:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

@vm_no_effect_token
# Makes a `vector3` by applying `Rotation` to `Vector`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).RotateVector<native><public>(Vector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3

@vm_no_effect_token
# Makes a `vector3` by applying the inverse of `Rotation` to `Vector`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).UnrotateVector<native><public>(Vector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3

# Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)Invert<native><public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a unit `vector3` pointing in the local space *forward* direction in world space coordinates.
# This is equivalent to: `RotateVector(Rotation, vector3{X:=1.0, Y:=0.0, Z:=0.0})`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).GetLocalForward<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a unit `vector3` pointing in the the local space *right* direction in world space coordinates.
# This is equivalent to: `RotateVector(Rotation, vector3{X:=0.0, Y:=1.0, Z:=0.0})`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).GetLocalRight<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a unit `vector3` pointing in the local space *up* direction in world space coordinates.
# This is equivalent to: `RotateVector(Rotation, vector3{X:=0.0, Y:=0.0, Z:=1.0})`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).GetLocalUp<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

@vm_no_effect_token
# Makes an `[]float` with three elements:
# * *yaw* degrees of `rotation`
# * *pitch* degrees of `rotation`
# * *roll* degrees of `rotation`
# using the conventions of `MakeRotationFromYawPitchRollDegrees`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)GetYawPitchRollDegrees<native><public>()<reads>:[]float

@vm_no_effect_token
# Makes a `vector3` from the axis of `rotation`.
# If `rotation` is nearly identity, this will return the +X axis. See also `GetAngle`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)GetAxis<native><public>()<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3

@vm_no_effect_token
# Returns the radians of `rotation` around the axis of `rotation`. See also `GetAxis`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).GetAngle<native><public>()<reads>:float

# Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)IsFinite<native><public>()<decides><converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Functions
| Function | Description |
| --- | --- |
| `ApplyYaw`, `ApplyPitch`, `ApplyRoll` (extension) | Return the rotation with yaw, pitch or roll added around its own axes. |
| `ApplyLocalRotationY`, `ApplyLocalRotationZ` (extension) | Add a rotation around its own right or up axis. |
| `ApplyWorldRotationX`, `ApplyWorldRotationY`, `ApplyWorldRotationZ` (extension) | Add a rotation around a world axis. |
| `RotateBy`, `UnrotateBy` (extension) | Add or remove another rotation. |
| `RotateVector`, `UnrotateVector` (extension) | Rotate a direction, or rotate it back into the direction as seen from this rotation. |
| `Invert` (extension) | Returns the inverse rotation. |
| `GetLocalForward`, `GetLocalRight`, `GetLocalUp` (extension) | Return the forward, right and up directions after rotating, with a length of 1. |
| `GetYawPitchRollDegrees` (extension) | Returns yaw, pitch and roll in degrees as an array of three. |
| `GetAxis`, `GetAngle` (extension) | Return the axis and the angle around it (radians). |
| `IsFinite` (extension) | Returns the rotation if it has no `NaN` or `Inf`. Fails otherwise. |

## Related
- [rotation (/Verse.org)](../../Verse/rotation/README.md)
- [operator'*' (order of rotations)](../../Verse/SpatialMath/operator_mul.md)
- [Converting and migrating between the two SpatialMath modules](../../../uefn/01_VerseLanguage/SpatialMathTypes.md)
