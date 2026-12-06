# vector2.LengthSquared

> Summary: Returns the squared length of `V`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Returns the squared length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)LengthSquared<public>()<reads>:float = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns the squared length of `V`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)LengthSquared<public>()<reads>:float = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.LengthSquared(...)` on a value of `vector2`
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `LengthSquared of (3,4) / (-1,-1)` → `25.000000 2.000000`

## Notes
- Using it for distance comparison (`A.LengthSquared() < R * R`) lets you omit `Sqrt`.
- `/Verse.org/SpatialMath` version: as of v43.12, `/Verse.org` has no vector2.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExLengthSquared_vector2(V:vector2)<reads>:float =
    V.LengthSquared()
```
