# SpatialMath（モジュール直下の関数・値）

> 要約: `/Verse.org/SpatialMath` のモジュール直下の関数（29 個）。vector3（Forward・Left・Up）の内積・外積・距離・補間・反射・比較・文字列化と演算子、transform の適用、回転を作る関数・度とラジアンの変換。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SpatialMath`

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [MakeRotationRadians](MakeRotationRadians.md) | Makes a `rotation` from `Axis` and `Angle` in radians using a right-handed sign convention (e.g. a positive rotation aro |
| [MakeRotationDegrees](MakeRotationDegrees.md) | Degrees version of `MakeRotationRadians` |
| [MakeRotationFromYawPitchRollRadians](MakeRotationFromYawPitchRollRadians.md) | Makes a `rotation` by applying a pre-rotation of `YawAngle` followed by `PitchAngle` and then `RollAngle`, in that order |
| [MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md) | Degrees version of `MakeRotationFromYawPitchRollRadians` |
| [MakeRotationFromEulerRadians](MakeRotationFromEulerRadians.md) | Makes a `rotation` by applying a post-rotation of `LeftAxisAngle` followed by `UpAxisAngle` and then `ForwardAxisAngle ` |
| [MakeRotationFromEulerDegrees](MakeRotationFromEulerDegrees.md) | Degrees version of `MakeRotationFromEulerRadians` |
| [IdentityRotation](IdentityRotation.md) | Makes the identity `rotation`. |
| [Distance](Distance.md) | Returns the distance between `Rotation1` and `Rotation2`. The result will be between: * `0.0`, representing equivalent r |
| [AngularDistanceRadians](AngularDistanceRadians.md) | Returns the smallest angular distance between `Rotation1` and `Rotation2` in radians. |
| [AngularDistanceDegrees](AngularDistanceDegrees.md) | Degrees version of `AngularDistanceRadians`. |
| [operator'*'](operator_mul.md) | Apply a `PreRotation` to `PostRotation` as `v * PreRotation * PostRotation`. |
| [MakeShortestRotationBetween](MakeShortestRotationBetween.md) | Makes the smallest angular `rotation` from `InitialVector` to `FinalVector` two vectors of arbitrary length such that: ` |
| [Slerp](Slerp.md) | Used to perform spherical linear interpolation between `From` (when `Ratio = 0.0`) and `To` (when `Ratio = 1.0`). Expect |
| [ToString](ToString.md) | Makes a `string` representation of `rotation` in axis/degrees format with a right-handed sign convention. `ToString(Make |
| [DegreesToRadians](DegreesToRadians.md) | Returns radians from `Degrees`. |
| [RadiansToDegrees](RadiansToDegrees.md) | Returns degrees from `Radians`. |
| [ReflectVector](ReflectVector.md) | Makes a `vector3` by inverting the `SurfaceNormal` component of `Direction`. |
| [DotProduct](DotProduct.md) | Returns the dot product of `V1` and `V2`. |
| [CrossProductLeftHanded](CrossProductLeftHanded.md) | Returns the left-handed cross product of `V1` and `V2`. |
| [CrossProduct](CrossProduct.md) | Returns the right-handed cross product of `V1` and `V2`. |
| [DistanceSquared](DistanceSquared.md) | Returns the squared Euclidean distance between `V1` and `V2`. |
| [DistanceForwardLeft](DistanceForwardLeft.md) | Returns the 2-D Euclidean distance between `V1` and `V2` by ignoring the difference in `Up`. |
| [DistanceSquaredForwardLeft](DistanceSquaredForwardLeft.md) | Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Up`. |
| [Lerp](Lerp.md) | Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expe |
| [prefix'-'](prefix_sub.md) | Makes a `vector3` by inverting the signs of `Operand`. |
| [operator'+'](operator_add.md) | Makes a `vector3` by component-wise addition of `Left` and `Right`. |
| [operator'-'](operator_sub.md) | Makes a `vector3` by component-wise subtraction of `Right` from `Left`. |
| [operator'/'](operator_div.md) | Makes a `vector3` by dividing the components of `Left` by `Right`. |
| [IsAlmostEqual](IsAlmostEqual.md) | Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other. |

## 座標と単位
- 成分は `Forward`（UE の X）・`Left`（UE の −Y）・`Up`（UE の Z）。→ [vector3](../vector3/README.md)
- 角度の関数は名前に `Radians` / `Degrees` が付く。変換は [DegreesToRadians](DegreesToRadians.md) / [RadiansToDegrees](RadiansToDegrees.md)。
- 外積は 2 つ: [CrossProduct](CrossProduct.md)（Forward×Left=+Up）と [CrossProductLeftHanded](CrossProductLeftHanded.md)（−Up、UE の X×Y=Z と同じ向き）。

## vector3・transform の関数（実装の要点）
- vector3 の拡張関数（`Length`・`MakeUnitVector`・`IsFinite`・`IsAlmostZero` など）は [vector3](../vector3/README.md)。
- 失敗（`<decides>`）するのは `IsAlmostEqual`・`IsAlmostZero`・`IsFinite` だけ。`MakeUnitVector`・`ReflectVector`・`/` は失敗せず NaN / Inf を返す（`/UnrealEngine.com` 版の `MakeUnitVector`・`ReflectVector` は失敗する）。

## 注意点
- `/Verse.org/SpatialMath` と `/UnrealEngine.com/Temporary/SpatialMath` は別の型。同じ名前の関数でも、成分の名前（Forward/Left/Up と X/Y/Z）、Y の符号、失敗の有無（`MakeUnitVector`・`ReflectVector`）、外積の向きが違う。
- 浮動小数の比較は `=` ではなく `IsAlmostEqual`。NaN は `=` で自分と一致するので `IsFinite` で調べる。
