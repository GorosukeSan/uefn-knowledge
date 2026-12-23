# vector3.MakeUnitVector

> Summary: Makes a unit length `vector3` pointing in the same direction of `V`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Makes a unit length `vector3` pointing in the same direction of `V`.
(V:vector3).MakeUnitVector<public>()<reads><predicts>:vector3 = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.MakeUnitVector(...)` on a value of `vector3`

## Specification
- Result:
  - Zero vector → all three components are NaN with `0/0`.
  - When components are so small that the sum of squares falls to 0 (below about 1e-160) → non-zero components become ±Inf and zero components become NaN.
  - If a component is so large that the sum of squares becomes Inf (above about 1e154), the length is Inf and the result is a zero vector.
  - About 1e-12 is normalized normally.
- The effect is `<reads>` (because `Sqrt` is `<reads>`).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(3,0,4) and (0,0,0)` → `{Forward = 0.800000, Left = 0.600000, Up = 0.000000} zero={Forward = NaN, Left = NaN, Up = NaN}`

## Notes
- When normalizing a direction that can be 0 (the difference of two points, a velocity, etc.), exclude it first with `IsAlmostZero[...]` or check the result with `IsFinite[]` (example). NaN cannot be detected with `=` (the `=` of NaN with NaN succeeds).
- When porting from the `/UnrealEngine.com` version, the `MakeUnitVector[]` that was called with `[]` becomes `()`, and the branch that was guarded by failure disappears.
- For the UE versions, see [UnrealEngine/SpatialMath](../../UnrealEngine/SpatialMath/README.md) and [UnrealEngine/vector3](../../UnrealEngine/vector3/README.md).

## Example
```verse
using { /Verse.org/SpatialMath }

# 長さ 0 に近いときは失敗させてから正規化する
SafeUnit(V:vector3)<reads><decides>:vector3 =
    not V.IsAlmostZero[0.00000001]
    V.MakeUnitVector().IsFinite[]
```
