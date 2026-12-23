# vector3

> Summary: 3-dimensional vector with `float` components.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@import_as("/*.FVVector3")
# 3-dimensional vector with `float` components.
vector3<native><public> := struct<concrete><computes><persistable><uht_comparable><predicts>:
    @editable
    # The Left (was -Y) component of this vector.
    Left<native><predicts><public>:float = external {}

    @editable
    # The Up (was Z) component of this vector.
    Up<native><predicts><public>:float = external {}

    @editable
    # The Forward (was X) component of this vector.
    Forward<native><predicts><public>:float = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Left` `@editable` | `Left<native><predicts><public>:float = external {}` | The Left (was -Y) component of this vector. |
| `Up` `@editable` | `Up<native><predicts><public>:float = external {}` | The Up (was Z) component of this vector. |
| `Forward` `@editable` | `Forward<native><predicts><public>:float = external {}` | The Forward (was X) component of this vector. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [MakeUnitVector](MakeUnitVector.md) (extension) | Makes a unit length `vector3` pointing in the same direction of `V`. |
| [Length](Length.md) (extension) | Returns the length of `V`. |
| [LengthSquared](LengthSquared.md) (extension) | Returns the squared length of `V`. |
| [LengthForwardLeft](LengthForwardLeft.md) (extension) | Returns the length of `V` as if `V.Up = 0.0`. |
| [LengthSquaredForwardLeft](LengthSquaredForwardLeft.md) (extension) | Returns the squared length of `V` as if `V.Up = 0.0`. |
| [IsFinite](IsFinite.md) (extension) | Returns `V` if all components are finite. Fails if any of the components are not finite. |
| [IsAlmostZero](IsAlmostZero.md) (extension) | Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`. |

## Fields and defaults
| Field | Default | Meaning |
|---|---|---|
| `Forward` | `0.0` | Forward (UE's X) |
| `Left` | `0.0` | Left (UE's −Y; UE's Y is right) |
| `Up` | `0.0` | Up (UE's Z) |
- The declaration order is Left, Up, Forward, but the order in `ToString` is Forward, Left, Up.
- The type is a struct of `<computes><persistable><uht_comparable>`. It can be compared with `=` (exact match; NaN equals NaN too). Since it is `<persistable>`, it can be stored in save data (transform is not `<persistable>`).
- The unit is cm, same as UE (when used as a distance).

## Coordinate directions (LUF)
- Values that are not directions, such as a scale, do not have their sign changed (`FromScalarFVector`). Conversion with `/UnrealEngine.com` is also split into `FromVector3` for directions and `FromScalarVector3` for scales (→ [FromVector3](../../UnrealEngine/SpatialMath/FromVector3.md), [FromScalarVector3](../../UnrealEngine/SpatialMath/FromScalarVector3.md)).
- Direction of the cross product: [CrossProduct](../SpatialMath/CrossProduct.md) is Forward×Left=+Up, and [CrossProductLeftHanded](../SpatialMath/CrossProductLeftHanded.md) is −Up (the one with the same direction as UE's X×Y=Z is LeftHanded).

## Operators (`/Verse.org/SpatialMath`)
| Operation | Left | Right | Result | Effect |
|---|---|---|---|---|
| `+` | vector3 | vector3 | Per-component sum | `<computes>` |
| `-` | vector3 | vector3 | Per-component difference | `<computes>` |
| `-` (prefix) | — | vector3 | Negates each component | `<computes>` |
| `*` | vector3 | vector3 | Component-wise product | `<computes>` |
| `*` | vector3 | float | Each component × the number | `<computes>` |
| `*` | float | vector3 | Number × each component | `<computes>` |
| `*` | vector3 | rotation | Rotates the vector | `<reads><converges>` |
| `*` | vector3 | transform | Scale → rotate → translate | `<reads>` |
| `*` | rotation | rotation | Composition of rotations | `<reads><converges>` |
| `/` | vector3 | float | Each component ÷ number | `<computes>` |
| `/` | vector3 | vector3 | Component-wise quotient | `<computes>` |
- Details: [operator'+'](../SpatialMath/operator_add.md) / [operator'-'](../SpatialMath/operator_sub.md) / [prefix'-'](../SpatialMath/prefix_sub.md) / [operator'*'](../SpatialMath/operator_mul.md) / [operator'/'](../SpatialMath/operator_div.md)

## Module functions that take a vector3
| Function | Details | Effect |
|---|---|---|
| [DotProduct](../SpatialMath/DotProduct.md) | Dot product | `<reads>` |
| [CrossProduct](../SpatialMath/CrossProduct.md) / [CrossProductLeftHanded](../SpatialMath/CrossProductLeftHanded.md) | Cross product (right-handed / left-handed) | `<reads>` |
| [Distance](../SpatialMath/Distance.md) / [DistanceSquared](../SpatialMath/DistanceSquared.md) | Distance / square of the distance | `<reads>` |
| [DistanceForwardLeft](../SpatialMath/DistanceForwardLeft.md) / [DistanceSquaredForwardLeft](../SpatialMath/DistanceSquaredForwardLeft.md) | Distance ignoring Up | `<reads>` |
| [Lerp](../SpatialMath/Lerp.md) | Linear interpolation (extrapolates) | `<reads>` |
| [ReflectVector](../SpatialMath/ReflectVector.md) | Reflection (the normal is normalized internally) | `<reads>` |
| [IsAlmostEqual](../SpatialMath/IsAlmostEqual.md) | Per-component difference ≤ tolerance | `<computes><decides>` |
| [ToString](../SpatialMath/ToString.md) | `{Forward = …, Left = …, Up = …}` | `<reads>` |
| [MakeShortestRotationBetween](../SpatialMath/MakeShortestRotationBetween.md) / [MakeRotationRadians](../SpatialMath/MakeRotationRadians.md) | Makes a rotation from vectors | `<reads>` |

## Differences from vector3 in /UnrealEngine.com
| | `/Verse.org/SpatialMath` | `/UnrealEngine.com/Temporary/SpatialMath` |
|---|---|---|
| Component | `Forward` / `Left` / `Up` | `X` / `Y` (right) / `Z` |
| `MakeUnitVector` | Called with `()`, does not fail (NaN at 0) | Called with `[]`, fails for near-zero (all components ≤ 1e-8) or non-finite |
| `ReflectVector` | Does not fail | Fails if the normal cannot be normalized |
| Horizontal length / distance | `...ForwardLeft` | `...XY` |
| Cross product | `CrossProduct` (right-handed) and `CrossProductLeftHanded` | `CrossProduct` (UE's direction) |
| Conversion | — | `FromVector3` (orientation, flips Y) / `FromScalarVector3` (scale, does not flip) |
- UE version pages: [UnrealEngine/vector3](../../UnrealEngine/vector3/README.md), [UnrealEngine/SpatialMath](../../UnrealEngine/SpatialMath/README.md).

## Notes
- `MakeUnitVector` does not fail. The zero vector becomes NaN, so remove it first with `IsAlmostZero` ([MakeUnitVector](MakeUnitVector.md)).
- `V * 2` does not pass (`vector3 * int` does not exist). `V * 2.0`.
- `rotation * V` and `transform * V` do not exist. Write the vector on the left (`V * R`, `V * T`).
- To detect NaN, use `IsFinite[]`, not `=`.

## Example
```verse
using { /Verse.org/SpatialMath }

Origin():vector3 = vector3{}                       # 全成分 0.0
UpOnly():vector3 = vector3{Up := 5.0}              # 省いた成分は 0.0
Same(A:vector3, B:vector3)<computes><decides>:void = A = B   # 完全一致の比較
```
