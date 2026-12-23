# SpatialMath.Distance

> Summary: Returns the distance between `Rotation1` and `Rotation2`. The result will be between: * `0.0`, representing equivalent rotations and * `1.0` representing rotations which are 180 degrees apart (i.e., the shortest rotation between them is 180 degrees around some axis).
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Returns the distance between `Rotation1` and `Rotation2`. The result will be between:
# * `0.0`, representing equivalent rotations and
# * `1.0` representing rotations which are 180 degrees apart (i.e., the shortest rotation between them is 180 degrees around some axis).
Distance<native><public>(Rotation1:rotation, Rotation2:rotation)<reads><converges><predicts>:float

# Returns the Euclidean distance between `V1` and `V2`.
Distance<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates

## Specification
- The effect of all four is `<reads>` (the one where `Sqrt` is `<reads>`, and the Squared version that does not use Sqrt, are also `<reads>`).
- If the sum of squares exceeds the range of double, the result is Inf (when the component difference exceeds about 1e154). The difference between Infs is NaN.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Distance of rotation 0 and 180 degrees, and Distance of the points (0,0,0)-(3,4,0)` → `rot=1.000000 vec=5.000000`

## Notes
- To only compare, compare [DistanceSquared](DistanceSquared.md) with `R*R`, which avoids `Sqrt`.
- For the distance ignoring height, see [DistanceForwardLeft](DistanceForwardLeft.md).
- The `/UnrealEngine.com` version is [UnrealEngine/SpatialMath/Distance](../../UnrealEngine/SpatialMath/Distance.md) (the horizontal version is named `DistanceXY`).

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
