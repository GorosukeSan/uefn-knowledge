# vector3.IsAlmostZero

> Summary: Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:vector3).(/Verse.org/SpatialMath:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides><predicts>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.IsAlmostZero(...)` on a value of `vector3`

## Specification
- The boundary is included. `Tol < 0` always fails. With `Tol = 0.0`, it succeeds only when all components are exactly 0.
- A NaN component fails with any `Tol`. It also fails if `Tol` is NaN. An Inf component succeeds only when `Tol = Inf`.
- As a length, it can succeed up to `Tol * √3`. To judge by length, use `V.LengthSquared() <= Tol * Tol`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(0.001,-0.005,0) with tolerances 0.01 / 0.001, and (0,0,0) with tolerance 0` → `tol0.01=ok tol0.001=fail zeroTol0=ok`
- Partially verified (v44.00, in the editor): `Component 0.5 with tolerance 0.5 (boundary), and (0,0,0) with tolerance -1` → `edge=ok negTol=fail`

## Notes
- Can be used for the zero check before [MakeUnitVector](MakeUnitVector.md) (the `MakeUnitVector` of the `/UnrealEngine.com` version uses `IsAlmostZero[1e-8]` internally).
- To compare two vectors, use [IsAlmostEqual](../SpatialMath/IsAlmostEqual.md).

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
