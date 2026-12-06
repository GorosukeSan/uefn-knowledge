# vector3.LengthXY

> Summary: Returns the length of `V` as if `V.Z = 0.0`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Returns the length of `V` as if `V.Z = 0.0`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).LengthXY<public>()<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.LengthXY(...)` on a value of `vector3`

## Specification
- `<reads>` (unlike `LengthSquared`, it is not `<computes>`).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `LengthXY of (3,4,100) / (0,0,7)` → `5.000000 0.000000`

## Notes
- Horizontal distance: `DistanceXY` / `DistanceSquaredXY` ([../SpatialMath/DistanceXY.md](../SpatialMath/DistanceXY.md)) is the same as `(V2 - V1).LengthXY()`.
- `/Verse.org/SpatialMath` version: [../../Verse/vector3/LengthForwardLeft.md](../../Verse/vector3/LengthForwardLeft.md) (ignores Up; Z = Up, so it is the same plane).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExLengthXY(V:vector3)<reads>:float =
    V.LengthXY()
```
