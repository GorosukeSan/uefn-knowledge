# vector3.Length

> Summary: Returns the length of `V`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Returns the length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)Length<public>()<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.Length(...)` on a value of `vector3`

## Specification
- Effect: `<reads>`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Length of (2,3,6) / (0,0,0)` → `7.000000 0.000000`

## Notes
- If you only compare, `LengthSquared` is enough (you can omit `Sqrt`).
- `/Verse.org/SpatialMath` version: [../../Verse/vector3/Length.md](../../Verse/vector3/Length.md)

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExLength_vector3(V:vector3)<reads>:float =
    V.Length()
```
