# SpatialMath.DistanceSquaredForwardLeft

> Summary: Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Up`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Up`.
DistanceSquaredForwardLeft<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- The effect of all four is `<reads>` (the one where `Sqrt` is `<reads>`, and the Squared version that does not use Sqrt, are also `<reads>`).
- If the sum of squares exceeds the range of double, the result is Inf (when the component difference exceeds about 1e154). The difference between Infs is NaN.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `DistanceSquaredForwardLeft between the origin and (L=3,U=4,F=12)` → `153.000000`
- Partially verified (v44.00, in the editor): `Two points with a large Up difference (horizontal difference 3,4)` → `25.000000`

## Notes
- The `/UnrealEngine.com` version is [UnrealEngine/SpatialMath/DistanceSquaredXY](../../UnrealEngine/SpatialMath/DistanceSquaredXY.md).

## Example
```verse
using { /Verse.org/SpatialMath }

# 半径 R 以内か（平方根を使わない）
IsWithin(A:vector3, B:vector3, R:float)<reads><decides>:void =
    DistanceSquared(A, B) <= R * R

# 高さを無視した半径チェック
IsWithinHorizontal(A:vector3, B:vector3, R:float)<reads><decides>:void =
    DistanceSquaredForwardLeft(A, B) <= R * R

HorizontalGap(A:vector3, B:vector3)<reads>:float = DistanceForwardLeft(A, B)
Gap(A:vector3, B:vector3)<reads>:float = Distance(A, B)
```
