# SpatialMath.IsAlmostEqual

> Summary: Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/Verse.org/SpatialMath:)IsAlmostEqual<public>(V1:vector3, V2:vector3, AbsoluteTolerance:float)<computes><decides><predicts>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation

## Specification
- The boundary is inclusive (it succeeds when the difference is exactly `Tol`).
- The tolerance is an absolute value only (relative error is not considered). There is no default; pass it every time.
- `Tol < 0` always fails. `Tol = 0.0` is the same as an exact match.
- Components containing NaN always fail (the comparison does not hold). Inf against Inf also fails (Inf−Inf is NaN).
- When offset diagonally, it succeeds up to `Tol * √3` as a distance (because the check is per component).
- The effect is `<computes><decides>` (it can be called from inside a function with `<computes>`).
- In the v43.12 digest, `/Verse.org/SpatialMath` of `IsAlmostEqual` exists only for vector3 (there is no rotation version as of v43.12; to compare rotations use `Distance` / `AngularDistance*` → [rotation](../rotation/README.md)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(0,1,0) and (0,1.005,0)` → `ok`

## Notes
- Use this rather than `=` when you want to absorb floating-point error (0.1+0.2 and 0.3 do not match with `=`).
- When you want to decide by distance, use `DistanceSquared(A, B) <= Tol * Tol`.
- A vector containing NaN matches itself with `=`. Check the soundness of the value with [IsFinite](../vector3/IsFinite.md).
- For comparison with 0, use [IsAlmostZero](../vector3/IsAlmostZero.md). `/UnrealEngine.com` version: [UnrealEngine/SpatialMath/IsAlmostEqual](../../UnrealEngine/SpatialMath/IsAlmostEqual.md).

## Example
```verse
using { /Verse.org/SpatialMath }

# 0.01 cm 以内なら「同じ位置」とみなす
SamePlace(A:vector3, B:vector3)<computes><decides>:void =
    IsAlmostEqual[A, B, 0.01]

# ほぼ止まっているか
IsStill(Velocity:vector3)<computes><decides>:void =
    Velocity.IsAlmostZero[0.001]
```
