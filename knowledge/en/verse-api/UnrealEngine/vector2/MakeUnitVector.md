# vector2.MakeUnitVector

> Summary: Makes a unit length `vector2` pointing in the same direction of `V`. Fails if `V.IsAlmostZero[] or not V.IsFinite[]`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Makes a unit length `vector2` pointing in the same direction of `V`.
# Fails if `V.IsAlmostZero[] or not V.IsFinite[]`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)MakeUnitVector<public>()<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a unit length `vector2` pointing in the same direction of `V`.
# Fails if `V.IsAlmostZero[] or not V.IsFinite[]`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)MakeUnitVector<public>()<decides><reads>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.MakeUnitVector(...)` on a value of `vector2`
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Specification
```verse
(V:vector2).MakeUnitVector<public>()<reads><decides>:vector2=
    V.IsFinite[]
    not V.IsAlmostZero[InternalTolerance]   # InternalTolerance = 0.00000001
    V / V.Length()
```
- It succeeds if even one component slightly exceeds 1e-8 ((1.5e-8, 0) → (1, 0)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeUnitVector[] of (0,5) / (3,4) / (0,0) / (1e-10,0)` → `(0,5)=(X=0.000000,Y=1.000000) (3,4)=(X=0.600000,Y=0.800000) zero=fail tiny=fail`

## Notes
- Rather than writing `Length() > 0.0` yourself to test for zero length, separating cases by this function's failure also rejects NaN and Inf.
- Even on success, a huge vector with components above about 1.3e154 returns (0, …). If you cannot tell the magnitude of the input, also check the length of the result.
- `/Verse.org/SpatialMath` version: as of v43.12, `/Verse.org` has no vector2.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExMU_vector2(V:vector2)<reads>:vector2 =
    if (U := V.MakeUnitVector[]) then U else vector2{X := 1.0}
```
