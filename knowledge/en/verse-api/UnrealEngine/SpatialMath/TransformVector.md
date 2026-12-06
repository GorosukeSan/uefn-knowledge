# SpatialMath.TransformVector

> Summary: Makes a `vector3` by applying `InTransform` to `InVector`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `vector3` by applying `InTransform` to `InVector`.
TransformVector<public>(InTransform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, InVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- **It also adds the translation** (the vector is transformed as a point).
- Partially verified (v43.12, in the editor): translation X10, Yaw 90, scale 2 gives X → (10,2,0).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Transform X with a transform of translation X10, Yaw90 and scale 2` → `TransformVector=(X=10.000000,Y=2.000000,Z=0.000000) NoScale=(X=10.000000,Y=1.000000,Z=0.000000)`

## Notes
- To ignore the scale, use [TransformVectorNoScale](TransformVectorNoScale.md).
- For a direction vector (when you do not want the translation added), use `InTransform.Rotation.RotateVector(V)` directly.
- In `/Verse.org/SpatialMath`: `InVector * InTransform` ([operator'*'](../../Verse/SpatialMath/operator_mul.md), the same order, with the formula `((Scale * V) * Rotation) + Translation`).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
LocalToWorld(T:transform, Local:vector3)<reads>:vector3 = TransformVector(T, Local)
```
