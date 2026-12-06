# SpatialMath.IdentityRotation

> Summary: Makes the identity `rotation`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes the identity `rotation`.
(/UnrealEngine.com/Temporary/SpatialMath:)IdentityRotation<native><public>()<converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Specification
- Partially verified (v43.12, in the editor): YawPitchRoll = (0,0,0), angle 0, rotating X stays X.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `YawPitchRoll, angle, and the result of rotating X for IdentityRotation` → `ypr=(0.000000,0.000000,0.000000) angle=0.000000 rotateX=(X=1.000000,Y=0.000000,Z=0.000000)`

## Notes
- The same quaternion as [IdentityRotation](../../Verse/SpatialMath/IdentityRotation.md) in `/Verse.org/SpatialMath` (converting it with FromRotation gives the same).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
MoveOnly(Pos:vector3)<computes>:transform =
    transform{Translation := Pos, Rotation := IdentityRotation(), Scale := vector3{X := 1.0, Y := 1.0, Z := 1.0}}
```
