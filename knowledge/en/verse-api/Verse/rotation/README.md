# rotation

> Summary: An abstract representation of an orientation change in 3d-space.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@import_as("/*.FVRotation")
# An abstract representation of an orientation change in 3d-space.
rotation<native><public> := struct<concrete><predicts><uht_comparable>:
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetYawPitchRollRadians](GetYawPitchRollRadians.md) (extension) | Makes a `tuple(float, float, float)` with three elements: * *yaw* of `rotation` in radians * *pitch* of `rotation` in ra |
| [GetYawPitchRollDegrees](GetYawPitchRollDegrees.md) (extension) | Degrees version of `GetYawPitchRollRadians`. |
| [GetEulerRadians](GetEulerRadians.md) (extension) | Makes a `tuple(float, float, float)` with three elements: * *left axis* `rotation` in radians * *up axis* of `rotation` |
| [GetEulerDegrees](GetEulerDegrees.md) (extension) | Degrees version of `GetEulerRadians`. |
| [GetAxis](GetAxis.md) (extension) | Makes a `vector3` from the axis of `rotation` for an right-handed angle. If `rotation` is nearly identity, this will ret |
| [GetAngleRadians](GetAngleRadians.md) (extension) | Returns the radians of right-handed `rotation` around the axis of `rotation`. See also `GetAxis`. |
| [GetAngleDegrees](GetAngleDegrees.md) (extension) | Degrees version of GetAngleRadians |
| [Invert](Invert.md) (extension) | Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`. |
| [IsFinite](IsFinite.md) (extension) | Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`. |
| [GetForwardAxis](GetForwardAxis.md) (extension) | Makes a unit `vector3` pointing in the *forward* rotated direction. This is equivalent to: `vector3{Forward:=1.0, Left:= |
| [GetLeftAxis](GetLeftAxis.md) (extension) | Makes a unit `vector3` pointing in the *left* rotated direction. This is equivalent to: `vector3{Forward:=0.0, Left:=1.0 |
| [GetUpAxis](GetUpAxis.md) (extension) | Makes a unit `vector3` pointing in the *up* rotated direction. This is equivalent to: `vector3{Forward:=0.0, Left:=0.0, |

## Specification
### Internal representation
- The quaternion is held in UE coordinates (X=Forward, Y=Right, Z=Up). Conversion with Verse's `vector3` is `Forward=X`, `Left=-Y`, `Up=Z` (`ToDVector` / `FromDVector`).
| How it is made | At +90 degrees | Axis of rotation (right-hand rule) |
|---|---|---|
| `MakeRotationDegrees(Up, 90)` | Forward → Left | +Up |
| `MakeRotationDegrees(Left, 90)` | Forward → -Up (points down), Up → Forward | +Left |
| `MakeRotationDegrees(Forward, 90)` | Left → Up | +Forward |
| `MakeRotationFromYawPitchRollDegrees(90, 0, 0)` (Yaw) | Forward → -Left (turns right) | Down (= -Up) |
| `MakeRotationFromYawPitchRollDegrees(0, 90, 0)` (Pitch) | Forward → Up (looks up) | Right (= -Left) |
| `MakeRotationFromYawPitchRollDegrees(0, 0, 90)` (Roll) | Left → Up | +Forward |
| `MakeRotationFromEulerDegrees(L, U, F)` | Same direction as `MakeRotationDegrees` for each axis | +Left, +Up, +Forward |
- Yaw and Pitch go the opposite way to Euler (axis and angle). Yaw 90 is the same as `MakeRotationDegrees(Up, -90)`, and Pitch 90 is the same as `MakeRotationDegrees(Left, -90)`.
### Order of combining
- `MakeRotationFromYawPitchRollDegrees(Y, P, R)` = `MakeRotationDegrees(Forward, R) * MakeRotationDegrees(Left, -P) * MakeRotationDegrees(Up, -Y)` (Roll applied first, Yaw last. All around fixed axes).
- `MakeRotationFromEulerDegrees(L, U, F)` = `MakeRotationDegrees(Left, L) * MakeRotationDegrees(Up, U) * MakeRotationDegrees(Forward, F)` (Left applied first, Forward last).
- The two differ in both order and sign, so entering the same three numbers gives different rotations.
### Operators
| Form | Meaning |
|---|---|
| `V * R` (`vector3 * rotation`) | Rotates the vector V by R |
| `A * B` (`rotation * rotation`) | The rotation that applies B after A |
| `R * V` (`rotation * vector3`) | Not available as of v43.12 (3509) |
| `A = B` | Compares the four quaternion components individually (`UE::PreciseFPEqual`). q and -q are not equal even if they are the same rotation. Rotations containing NaN are equal to each other |
### Functions that make and functions that read
| Create | Read |
|---|---|
| [MakeRotationRadians](../SpatialMath/MakeRotationRadians.md) / [MakeRotationDegrees](../SpatialMath/MakeRotationDegrees.md) (axis and angle) | [GetAxis](GetAxis.md) ,  [GetAngleRadians](GetAngleRadians.md) / [GetAngleDegrees](GetAngleDegrees.md) |
| [MakeRotationFromYawPitchRollRadians](../SpatialMath/MakeRotationFromYawPitchRollRadians.md) / [Degrees](../SpatialMath/MakeRotationFromYawPitchRollDegrees.md) | [GetYawPitchRollRadians](GetYawPitchRollRadians.md) / [GetYawPitchRollDegrees](GetYawPitchRollDegrees.md) |
| [MakeRotationFromEulerRadians](../SpatialMath/MakeRotationFromEulerRadians.md) / [Degrees](../SpatialMath/MakeRotationFromEulerDegrees.md) | [GetEulerRadians](GetEulerRadians.md) / [GetEulerDegrees](GetEulerDegrees.md) |
| [IdentityRotation](../SpatialMath/IdentityRotation.md) | [GetForwardAxis](GetForwardAxis.md) , [GetLeftAxis](GetLeftAxis.md) , [GetUpAxis](GetUpAxis.md) |
| [MakeShortestRotationBetween](../SpatialMath/MakeShortestRotationBetween.md) (two vectors) | [AngularDistanceRadians](../SpatialMath/AngularDistanceRadians.md) / [Degrees](../SpatialMath/AngularDistanceDegrees.md) ,  [Distance](../SpatialMath/Distance.md) |
| [Slerp](../SpatialMath/Slerp.md) ,  [Invert](Invert.md) ,  `*` | [IsFinite](IsFinite.md) ,  [ToString](../SpatialMath/ToString.md) |
### Range when read back
| Function | Range | Special cases |
|---|---|---|
| `GetAngleDegrees` | 0 to 360 | Not reduced to 0-180 even above 180 |
| `GetYawPitchRollDegrees` | Yaw and Roll are -180 to 180, Pitch is -90 to 90 | When Pitch exceeds about ±89.92 degrees, Pitch is set to ±90 and Roll to 0 |
| `GetEulerDegrees` | Left and Forward are -180 to 180, Up is -90 to 90 | When Up is exactly ±90, Left and Forward become 0 and the original rotation cannot be restored |
### Types in another package
- `/UnrealEngine.com/Temporary/SpatialMath` also has `rotation` (X/Y/Z coordinates; see [UnrealEngine/rotation](../../UnrealEngine/rotation/README.md)). It is a different type, so for conversion use [FromRotation](../../UnrealEngine/SpatialMath/FromRotation.md) (overloaded in both directions).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `= comparison of rotations (Identity vs. YPR(0,0,0) / YPR(360,0,0)) and ToString` → `identityEq=true yaw360Eq=true str={Axis = {Forward = 0.000000, Left = 0.000000, Up = -1.000000}, Angle = 90.000000}`

## Notes
- `=` compares quaternions as they are. A rotation made by turning 360 degrees with an axis and angle (the quaternion is multiplied by -1), or one with different rounding in the calculation, gives false even if it faces the same way. Compare "same orientation" with `AngularDistanceDegrees(A, B) < tolerance`.
- `YPR` internally removes the 360-degree winding of an angle, so `YPR(360,0,0) = IdentityRotation()` is true. The axis and angle and Euler are not removed.
- `A * B` is "B after A". This is the opposite of matrix multiplication (the right side is applied first), so be careful when porting from other engines.
- `R * V` cannot be written. It must be `V * R`.
- A different type from `rotation` of `/UnrealEngine.com/Temporary/SpatialMath`. It cannot be assigned as is.

## Example
```verse
using { /Verse.org/SpatialMath }

# A を先に、B を後に当てる
ApplyAThenB(V:vector3, A:rotation, B:rotation)<reads>:vector3 = V * (A * B)

# From から To への相対回転（From * Rel = To）
RelativeRotation(From:rotation, To:rotation)<reads>:rotation = From.Invert() * To
```
