# vector3.MakeUnitVector

> Summary: Makes a unit length `vector3` pointing in the same direction of `V`. Fails if `V.IsAlmostZero[] or not V.IsFinite[]`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a unit length `vector3` pointing in the same direction of `V`.
# Fails if `V.IsAlmostZero[] or not V.IsFinite[]`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)MakeUnitVector<public>()<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.MakeUnitVector(...)` on a value of `vector3`

## Specification
```verse
(V:vector3).MakeUnitVector<public>()<reads><decides>:vector3=
    V.IsFinite[]
    not V.IsAlmostZero[InternalTolerance]   # InternalTolerance = 0.00000001
    V / V.Length()
```
- It succeeds if even one component slightly exceeds 1e-8 ((1.5e-8, 0) → (1, 0)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeUnitVector[] of (0,0,5) / (2,3,6) / (0,0,0) / (1e-10,0,0)` → `(0,0,5)=(X=0.000000,Y=0.000000,Z=1.000000) (2,3,6)=(X=0.285714,Y=0.428571,Z=0.857143) zero=fail tiny=fail`

## Notes
- Rather than writing `Length() > 0.0` yourself to test for zero length, separating cases by this function's failure also rejects NaN and Inf.
- Even on success, a huge vector with components above about 1.3e154 returns (0, …). If you cannot tell the magnitude of the input, also check the length of the result.
- `/Verse.org/SpatialMath` version: [../../Verse/vector3/MakeUnitVector.md](../../Verse/vector3/MakeUnitVector.md) (the threshold and implementation differ; read both pages when comparing)

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExMU_vector3(V:vector3)<reads>:vector3 =
    if (U := V.MakeUnitVector[]) then U else vector3{X := 1.0}
```
