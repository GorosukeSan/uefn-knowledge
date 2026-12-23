# vector3.LengthSquared

> Summary: Returns the squared length of `V`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Returns the squared length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)LengthSquared<public>()<computes><predicts>:float = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation
- Extension function: call `X.LengthSquared(...)` on a value of `vector3`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `LengthSquared of (2,3,6)` → `49.000000`

## Notes
- Using it for distance comparison (`A.LengthSquared() < R * R`) lets you omit `Sqrt`.
- `/Verse.org/SpatialMath` version: [../../Verse/vector3/LengthSquared.md](../../Verse/vector3/LengthSquared.md)

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExLengthSquared_vector3(V:vector3)<computes>:float =
    V.LengthSquared()
```
