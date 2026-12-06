# rotation

> Summary: An abstract representation of an orientation change in 3d-space.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
@editable
@import_as("/Script/EpicGamesTemporary.FVerseRotation_Deprecated")
# An abstract representation of an orientation change in 3d-space.
(/UnrealEngine.com/Temporary/SpatialMath:)rotation<native><public> := struct<concrete>:
```

- `@editable`

## Functions
| Function | Description (digest) |
| --- | --- |
| [ApplyPitch](ApplyPitch.md) (extension) | Makes a `rotation` by applying `PitchUpRadians` of right-handed rotation around the local +Y axis to `InitialRotation`. |
| [ApplyRoll](ApplyRoll.md) (extension) | Makes a `rotation` by applying `RollClockwiseRadians` of right-handed rotation around the local +X axis to `InitialRotat |
| [ApplyYaw](ApplyYaw.md) (extension) | Makes a `rotation` by applying `YawRightRadians` of left-handed rotation around the local +Z axis to `InitialRotation`. |
| [ApplyWorldRotationX](ApplyWorldRotationX.md) (extension) | Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +X axis to `InitialRotation`. |
| [ApplyWorldRotationY](ApplyWorldRotationY.md) (extension) | Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +Y axis to `InitialRotation`. |
| [ApplyWorldRotationZ](ApplyWorldRotationZ.md) (extension) | Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +Z axis to `InitialRotation`. |
| [ApplyLocalRotationY](ApplyLocalRotationY.md) (extension) | Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the local +Y axis to `InitialRotation`. |
| [ApplyLocalRotationZ](ApplyLocalRotationZ.md) (extension) | Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the local +Z axis to `InitialRotation`. |
| [RotateBy](RotateBy.md) (extension) | Makes a `rotation` by composing `AdditionalRotation` to `InitialRotation`. |
| [UnrotateBy](UnrotateBy.md) (extension) | Makes a `rotation` by composing the inverse of `RotationToRemove` from `InitialRotation`. such that InitialRotation = Ro |
| [GetYawPitchRollDegrees](GetYawPitchRollDegrees.md) (extension) | Makes an `[]float` with three elements: * *yaw* degrees of `rotation` * *pitch* degrees of `rotation` * *roll* degrees o |
| [GetAxis](GetAxis.md) (extension) | Makes a `vector3` from the axis of `rotation`. If `rotation` is nearly identity, this will return the +X axis. See also |
| [GetAngle](GetAngle.md) (extension) | Returns the radians of `rotation` around the axis of `rotation`. See also `GetAxis`. |
| [RotateVector](RotateVector.md) (extension) | Makes a `vector3` by applying `Rotation` to `Vector`. |
| [UnrotateVector](UnrotateVector.md) (extension) | Makes a `vector3` by applying the inverse of `Rotation` to `Vector`. |
| [Invert](Invert.md) (extension) | Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`. |
| [IsFinite](IsFinite.md) (extension) | Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`. |
| [GetLocalForward](GetLocalForward.md) (extension) | Makes a unit `vector3` pointing in the local space *forward* direction in world space coordinates. This is equivalent to |
| [GetLocalRight](GetLocalRight.md) (extension) | Makes a unit `vector3` pointing in the the local space *right* direction in world space coordinates. This is equivalent |
| [GetLocalUp](GetLocalUp.md) (extension) | Makes a unit `vector3` pointing in the local space *up* direction in world space coordinates. This is equivalent to: `Ro |

## Specification
- Angle arguments and return values are in degrees only for `MakeRotationFromYawPitchRollDegrees` and `GetYawPitchRollDegrees`; the others (`Apply*`, `MakeRotation`, `GetAngle`) use radians.
### Direction of the rotating functions
- The directions of ApplyYaw/Pitch/Roll and of ApplyWorldRotationX/Z and ApplyLocalRotationY/Z match the UEFN editor record (Partially verified).
- `MakeRotation(Axis, a)` is `FQuat(normalized Axis, a)`. A positive angle around +Z turns +X → +Y (a convention described as "left-handed"). Only Pitch and Roll use the opposite convention ("right-handed", with the angle sign flipped internally).
### Composition order
| Form | Internal | Meaning |
|---|---|---|
| `A.RotateBy(B)` | `B * A` | Apply B after A, around world axes |
| `A.UnrotateBy(B)` | `B⁻¹ * A` | Applies the inverse of B after A, around world axes |
| `A.ApplyYaw(a)` etc. | `A * D` | Rotate D around A's local axis |
| `A.ApplyWorldRotationZ(a)` and others | `D * A` | D along the world axes |
### Effects
- `RotateVector`, `UnrotateVector`, `GetAxis`, `GetAngle`, `GetYawPitchRollDegrees` are `<reads>`; `IsFinite` is `<decides><converges>`.
### Correspondence with `/Verse.org/SpatialMath` ([../../Verse/rotation/README.md](../../Verse/rotation/README.md))
| This | `/Verse.org/SpatialMath` |
|---|---|
| `A.RotateBy(B)` | `A * B` (from the digest description `v * PreRotation * PostRotation`; the cross-check is unverified as of v44.00) |
| `R.RotateVector(V)` | `V * R` |
| `R.UnrotateVector(V)` | `V * R.Invert()` |
| `GetLocalForward` / `GetLocalRight` / `GetLocalUp` | `GetForwardAxis` / `-GetLeftAxis` / `GetUpAxis` |
| `GetAngle` (radians) | `GetAngleRadians` / `GetAngleDegrees` |
| `GetYawPitchRollDegrees` (`[]float`) | `GetYawPitchRollDegrees` (tuple) |
| `ApplyYaw` and others | No function with the same name as of v43.12 |

## Notes
- `ApplyLocalRotationY(a)` is the same as `ApplyPitch(-a)` (opposite sign). When mixing rotations about local axes, check the direction in the table.
- Functions to create: `IdentityRotation`, `MakeRotation`, `MakeRotationFromYawPitchRollDegrees`, `MakeShortestRotationBetween`, `Slerp[]` and others ([../SpatialMath/README.md](../SpatialMath/README.md)).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExFaceRight(R:rotation)<transacts>:vector3 =
    R.ApplyYaw(DegreesToRadians(90.0)).GetLocalForward()
```
