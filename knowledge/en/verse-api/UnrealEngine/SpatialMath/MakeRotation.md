# SpatialMath.MakeRotation

> Summary: Makes a `rotation` from `Axis` and `AngleRadians` using a left-handed sign convention (e.g. a positive rotation around +Z takes +X to +Y). If `Axis.IsAlmostZero[]`, make the identity rotation.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Makes a `rotation` from `Axis` and `AngleRadians` using a left-handed sign convention (e.g. a positive rotation around +Z takes +X to +Y). If `Axis.IsAlmostZero[]`, make the identity rotation.
MakeRotation<native><public>(Axis:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, AngleRadians:float)<reads><converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates

## Specification
- Angles are in radians. Left-handed sign convention: a positive angle around +Z turns +X (forward) toward +Y (right).
- Partially verified (v43.12, in the editor): a 90-degree rotation around the Z axis gives X → (0,1,0), YawPitchRoll = (90,0,0).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Rotate X by Z axis 90 degrees` → `rotateX=(X=0.000000,Y=1.000000,Z=0.000000) ypr=(90.000000,0.000000,0.000000)`

## Notes
- The [MakeRotationRadians](../../Verse/SpatialMath/MakeRotationRadians.md) of `/Verse.org/SpatialMath` is right-handed with the opposite sign (a positive angle around Up turns Forward → Left). Also, a zero-length axis gives a NaN rotation (in-editor record on that page).
- To build from degrees, go through `DegreesToRadians` or [MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
YawRight45()<reads>:rotation = MakeRotation(vector3{Z := 1.0}, DegreesToRadians(45.0))
```
