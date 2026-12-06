# vector3.IsAlmostZero

> Summary: Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.IsAlmostZero(...)` on a value of `vector3`

## Specification
- There is no default tolerance (pass it every time).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Tolerance 0.01 / 0.0001 for (0,0,0.001), and tolerance 0 for zero` → `loose=ok tight=fail zeroTol0=ok`

## Notes
- A negative tolerance always fails.
- To compare two vectors, use `IsAlmostEqual[V1, V2, Tol]` ([../SpatialMath/IsAlmostEqual.md](../SpatialMath/IsAlmostEqual.md)).
- `/Verse.org/SpatialMath` version: [../../Verse/vector3/IsAlmostZero.md](../../Verse/vector3/IsAlmostZero.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExIAZ_vector3(V:vector3)<computes><decides>:void =
    V.IsAlmostZero[0.001]
```
