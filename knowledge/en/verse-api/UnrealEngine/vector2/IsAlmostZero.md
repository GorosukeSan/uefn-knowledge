# vector2.IsAlmostZero

> Summary: Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides>:void = external {}

@available {MinUploadedAtFNVersion := 4400}
# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides>:void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.IsAlmostZero(...)` on a value of `vector2`
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Specification
- There is no default tolerance (pass it every time).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(0.001,0) with tolerances 0.01 / 0.0001, and zero with tolerance 0` → `loose=ok tight=fail zeroTol0=ok`

## Notes
- A negative tolerance always fails.
- To compare two vectors, use `IsAlmostEqual[V1, V2, Tol]` ([../SpatialMath/IsAlmostEqual.md](../SpatialMath/IsAlmostEqual.md)).
- `/Verse.org/SpatialMath` version: as of v43.12, `/Verse.org` has no vector2.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExIAZ_vector2(V:vector2)<computes><decides>:void =
    V.IsAlmostZero[0.001]
```
