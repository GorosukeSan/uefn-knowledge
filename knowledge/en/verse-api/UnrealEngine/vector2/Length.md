# vector2.Length

> Summary: Returns the length of `V`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Returns the length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)Length<public>()<reads>:float = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns the length of `V`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)Length<public>()<reads>:float = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.Length(...)` on a value of `vector2`
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Specification
- Effect: `<reads>`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Length of (3,4) / (0,0) / (-5,12)` → `5.000000 0.000000 13.000000`

## Notes
- If you only compare, `LengthSquared` is enough (you can omit `Sqrt`).
- `/Verse.org/SpatialMath` version: as of v43.12, `/Verse.org` has no vector2.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExLength_vector2(V:vector2)<reads>:float =
    V.Length()
```
