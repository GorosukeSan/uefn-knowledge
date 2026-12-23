# vector3.IsFinite

> Summary: Returns `V` if all components are finite. Fails if any of the components are not finite.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Returns `V` if all components are finite.
# Fails if any of the components are not finite.
(V:vector3).(/Verse.org/SpatialMath:)IsFinite<public>()<computes><decides><predicts>:vector3 = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.IsFinite(...)` on a value of `vector3`

## Specification
- The return value is the input itself (it is not rebuilt). You can receive the calculation result while checking it, as in `if (W := (A / B).IsFinite[])`.
- The effect is `<computes><decides>`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(0,1,0) and (0,1,0)/0` → `ok fail`

## Notes
- NaN matches itself with `=`, so use this to detect NaN.
- The rotation version is [rotation/IsFinite](../rotation/IsFinite.md).

## Example
```verse
using { /Verse.org/SpatialMath }

# 割り算の結果が NaN / Inf なら失敗させる
SafeDiv(V:vector3, D:float)<computes><decides>:vector3 = (V / D).IsFinite[]
```
