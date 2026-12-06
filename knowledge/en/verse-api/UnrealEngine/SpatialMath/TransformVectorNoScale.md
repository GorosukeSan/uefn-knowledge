# SpatialMath.TransformVectorNoScale

> Summary: Makes a `vector3` by applying `InTransform` to `InVector` without applying `InTransform.Scale`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `vector3` by applying `InTransform` to `InVector` without applying `InTransform.Scale`.
TransformVectorNoScale<public>(InTransform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, InVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- Partially verified (v43.12 editor record): with translation (10,0,0), Yaw 90 and scale 3, (1,0,0) → (10,1,0) and (0,1,0) → (9,0,0). With TransformVector including scale, X → (10,3,0).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Transform (1,0,0) and (0,1,0) with a transform of translation (10,0,0), Yaw90, and scale 3` → `X->(X=10.000000,Y=1.000000,Z=0.000000) Y->(X=9.000000,Y=0.000000,Z=0.000000) withScale X->(X=10.000000,Y=3.000000,Z=0.000000)`

## Notes
- Even a transform with a negative scale (mirrored) does not produce a mirror image.
- The only difference from [TransformVector](TransformVector.md) is whether Scale is multiplied.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
LocalToWorldNoScale(T:transform, Local:vector3)<reads>:vector3 = TransformVectorNoScale(T, Local)
```
