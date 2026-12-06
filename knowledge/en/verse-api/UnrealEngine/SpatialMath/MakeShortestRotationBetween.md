# SpatialMath.MakeShortestRotationBetween

> Summary: Makes the smallest angular `rotation` from `InitialRotation` to `FinalRotation` such that: `InitialRotation.RotateBy(MakeShortestRotationBetween(InitialRotation, FinalRotation)) = FinalRotation` and `MakeShortestRotationBetween(InitialRotation, FinalRotation)?.GetAngle()` is as small as possible.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes the smallest angular `rotation` from `InitialRotation` to `FinalRotation` such that:
# `InitialRotation.RotateBy(MakeShortestRotationBetween(InitialRotation, FinalRotation)) = FinalRotation` and
# `MakeShortestRotationBetween(InitialRotation, FinalRotation)?.GetAngle()` is as small as possible.
(/UnrealEngine.com/Temporary/SpatialMath:)MakeShortestRotationBetween<native><public>(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, FinalRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes the smallest angular `rotation` from `InitialVector` to `FinalVector` such that:
# `InitialVector.RotateBy(MakeShortestRotationBetween(InitialVector, Vector)) = FinalVector` and
# `MakeShortestRotationBetween(InitialVector, FinalVector)?.GetAngle()` is as small as possible.
(/UnrealEngine.com/Temporary/SpatialMath:)MakeShortestRotationBetween<native><public>(InitialVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, FinalVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Specification
- Partially verified (v43.12 in-editor record): rotating X with an X → Y rotation gives (−0,1,0).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `X → Y` → `vec:X->Y rotateX=(X=-0.000000,Y=1.000000,Z=0.000000)`

## Notes
- The [MakeShortestRotationBetween](../../Verse/SpatialMath/MakeShortestRotationBetween.md) of `/Verse.org/SpatialMath` has only the vector3 version, and `<reads><converges>` (v43.12 digest).
- If you only need the angle, use [AngularDistance](AngularDistance.md) (it uses this function internally).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
# 前（+X）を Target の方へ向ける回転
AimAt(Origin:vector3, Target:vector3)<transacts>:rotation =
    MakeShortestRotationBetween(vector3{X := 1.0}, Target - Origin)
```
