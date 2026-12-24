# rotation

> Summary: A value for an orientation or an amount of turning. Its contents are not directly visible: you build it with one set of functions and read angles or axes back with another.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SpatialMath`

## When to use it
It is the type of `Rotation` in a `transform` and of the orientation passed to `TeleportTo`. An orientation ("facing north") and a turn ("90 degrees to the left") are the same type.

Pick the constructor by what you know.

| What you know | How to build it |
| --- | --- |
| The axis and the angle | [MakeRotationDegrees](../SpatialMath/MakeRotationDegrees.md) |
| Left/right, up/down and tilt angles | [MakeRotationFromYawPitchRollDegrees](../SpatialMath/MakeRotationFromYawPitchRollDegrees.md) |
| The direction to face | [MakeShortestRotationBetween](../SpatialMath/MakeShortestRotationBetween.md) |
| No turn | `IdentityRotation()` |

## Which way is positive
The direction of a positive angle depends on the constructor. Turning left and right is where this goes wrong most often.

| Code | A positive angle |
| --- | --- |
| `MakeRotationDegrees(vector3{Up := 1.0}, 90.0)` | Faces left |
| `MakeRotationFromYawPitchRollDegrees(90.0, 0.0, 0.0)` | Faces right |
| `MakeRotationDegrees(vector3{Left := 1.0}, 90.0)` | Faces down |
| `MakeRotationFromYawPitchRollDegrees(0.0, 90.0, 0.0)` | Faces up |

Facing forward or backward looks the same with the wrong sign, so test by facing left and right. Within one file, stick to one of the two.

## How to use it
This component swings a door open to the left, starting from its current orientation.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# For an entity that enters the scene once. If you remove it and add it back, it opens again from wherever it is
swing_door_component<public> := class<final_super>(component):

    # A positive angle opens to the left (keep it under 180)
    @editable
    OpenDegrees:float = 90.0

    @editable
    OpenSeconds:float = 1.5

    OnSimulate<override>()<suspends>:void =
        Closed := Entity.GetLocalTransform().Rotation
        OpenTurn := MakeRotationDegrees(vector3{Up := 1.0}, OpenDegrees)
        TurnOverTime(Closed, OpenTurn * Closed)

    TurnOverTime(From:rotation, To:rotation)<suspends>:void =
        StartTime := GetSimulationElapsedTime()
        Duration := Max(OpenSeconds, 0.1)
        loop:
            Ratio := Clamp((GetSimulationElapsedTime() - StartTime) / Duration, 0.0, 1.0)
            Current := Entity.GetLocalTransform()
            NewTransform := transform:
                Translation := Current.Translation
                Rotation := Slerp(From, To, Ratio)
                Scale := Current.Scale
            Entity.SetLocalTransform(NewTransform)
            if (Ratio >= 1.0):
                break
            Sleep(0.0)
```

Rotations are combined with `*`, as in `OpenTurn * Closed`. The left one is applied first, so this means "open around the door's own axis, then turn to the original orientation". The door opens the same way whichever direction it faces in the level.

[Slerp](../SpatialMath/Slerp.md) gives the orientations in between.

## Reading values back
- For the direction it faces, call `GetForwardAxis()`. It returns a `vector3` of length 1, so multiplying by a distance gives a point in front. Left is `GetLeftAxis()`, up is `GetUpAxis()`, and right is `-GetLeftAxis()`.
- For angles, use [GetYawPitchRollDegrees](GetYawPitchRollDegrees.md).
- For the amount and the axis, use `GetAngleDegrees()` together with `GetAxis()`. The angle is 0 to 360 degrees. A rotation built with 270 stays 270 and is not turned into 90. Built with a negative angle, it returns the opposite axis and a positive angle.
- For how far apart two orientations are, use `AngularDistanceDegrees(A, B)`. It gives the shorter way, 0 to 180 degrees.

## Behavior and notes
- Do not test for the same orientation with `=`. Two rotations that look the same may not be equal if they were built differently. A 360-degree turn built from an axis and an angle does not equal `IdentityRotation()`. Compare with a tolerance: `AngularDistanceDegrees(A, B) < 1.0`.
- `Invert()` gives the opposite rotation. The rotation from A to B is `A.Invert() * B`.
- Building from a zero-length axis does not fail. It produces a rotation full of `NaN`. `GetAngleDegrees()` may still return an ordinary number for it, so the angle does not reveal the problem. When the axis is computed, make sure `Rotation.IsFinite[]` succeeds before using the result.
- In v44.00, `GetAxis()` of a rotation with no turn returned `-Forward`, while the digest describes `+Forward`. To detect "not rotated", check that `AngularDistanceDegrees(IdentityRotation(), R)` is small instead of looking at the axis.
- `GetEulerDegrees()` returns angles around the left, up and forward axes. When the up angle is exactly ±90 degrees, the other two are returned as 0. If the rotation also had an angle around the left or forward axis, rebuilding from these values does not restore the orientation. For saving or editing, choose `GetYawPitchRollDegrees()`.
- It cannot be stored directly in save data.
- The `rotation` in `/UnrealEngine.com/Temporary/SpatialMath` is a different type ([the two SpatialMath modules](../../UnrealEngine/SpatialMath/README.md)).

## Declaration
```verse
@import_as("/*.FVRotation")
# An abstract representation of an orientation change in 3d-space.
rotation<native><public> := struct<concrete><predicts><uht_comparable>:
```

Extension functions:

```verse
# Makes a unit `vector3` pointing in the *forward* rotated direction.
# This is equivalent to: `vector3{Forward:=1.0, Left:=0.0, Up:=0.0} * Rotation`.
(Rotation:rotation).GetForwardAxis<public>()<reads><predicts>:vector3 = external {}

# Makes a unit `vector3` pointing in the *left* rotated direction.
# This is equivalent to: `vector3{Forward:=0.0, Left:=1.0, Up:=0.0} * Rotation`.
(Rotation:rotation).GetLeftAxis<public>()<reads><predicts>:vector3 = external {}

# Makes a unit `vector3` pointing in the *up* rotated direction.
# This is equivalent to: `vector3{Forward:=0.0, Left:=0.0, Up:=1.0} * Rotation`.
(Rotation:rotation).GetUpAxis<public>()<reads><predicts>:vector3 = external {}

@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Degrees version of `GetYawPitchRollRadians`.
(Rotation:rotation).GetYawPitchRollDegrees<native><public>()<reads><converges><predicts>:tuple(float, float, float)

@available {MinUploadedAtFNVersion := 3600}
# Makes a `tuple(float, float, float)` with three elements:
# * *yaw* of `rotation` in radians
# * *pitch* of `rotation` in radians
# * *roll* of `rotation` in radians
# using the conventions of `MakeRotationFromYawPitchRollRadians`.
(Rotation:rotation).GetYawPitchRollRadians<public>()<reads><predicts>:tuple(float, float, float) = external {}

@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `GetEulerRadians`.
(Rotation:rotation).GetEulerDegrees<public>()<reads><predicts>:tuple(float, float, float) = external {}

@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Makes a `tuple(float, float, float)` with three elements:
# * *left axis* `rotation` in radians
# * *up axis* of `rotation` in radians
# * *forward axis* of `rotation` in radians
# using the conventions of `MakeRotationEulerRadians`.
(Rotation:rotation).GetEulerRadians<native><public>()<reads><converges><predicts>:tuple(float, float, float)

@vm_no_effect_token
# Makes a `vector3` from the axis of `rotation` for an right-handed angle.
# If `rotation` is nearly identity, this will return the +Forward axis. See also `GetAngleRadians`.
(Rotation:rotation).GetAxis<native><public>()<reads><converges><predicts>:vector3

@available {MinUploadedAtFNVersion := 3600}
# Degrees version of GetAngleRadians
(Rotation:rotation).GetAngleDegrees<public>()<reads><predicts>:float = external {}

@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Returns the radians of right-handed `rotation` around the axis of `rotation`. See also `GetAxis`.
(Rotation:rotation).GetAngleRadians<native><public>()<reads><converges><predicts>:float

@vm_no_effect_token
# Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`.
(Rotation:rotation).Invert<native><public>()<reads><converges><predicts>:rotation

# Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`.
(Rotation:rotation).(/Verse.org/SpatialMath:)IsFinite<native><public>()<decides><converges><predicts>:rotation
```

## Functions
| Function | Description |
| --- | --- |
| `GetForwardAxis`, `GetLeftAxis`, `GetUpAxis` | The forward, left and up directions after rotation, as a `vector3` of length 1. |
| [GetYawPitchRollDegrees](GetYawPitchRollDegrees.md), `GetYawPitchRollRadians` | Left/right, up/down and tilt angles. |
| `GetEulerDegrees`, `GetEulerRadians` | Angles around the left, up and forward axes. |
| `GetAxis` | The axis of the rotation. |
| `GetAngleDegrees`, `GetAngleRadians` | The angle turned around the axis (0 to 360 degrees). |
| `Invert` | The opposite rotation. |
| `IsFinite` | Returns the rotation if it has no `NaN` or `Inf`. Fails otherwise. |

## Related
- [operator'*' (order of rotations)](../SpatialMath/operator_mul.md)
- [learn: rotation](https://learn.gorosuke.net/en/verse-math/vector/rotation/)
- [A continuously rotating obstacle](../../../uefn/06_Samples/RotatingObstacle.md)
