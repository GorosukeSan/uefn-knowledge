# SpatialMath（モジュール直下の関数・値）

> 要約: SpatialMath（モジュール直下の関数・値）
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 値
| 名前 | 宣言 | digest の説明 |
| --- | --- | --- |
| `vector2` | `(/UnrealEngine.com/Temporary/SpatialMath:)vector2<public> := (/UnrealEngine.com/Temporary/UI:)vector2` | 2-dimensional vector with `float` components. |
| `vector2i` | `(/UnrealEngine.com/Temporary/SpatialMath:)vector2i<public> := (/UnrealEngine.com/Temporary/UI:)vector2i` | 2-dimensional vector with `int` components. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [MakeRotation](MakeRotation.md) | Makes a `rotation` from `Axis` and `AngleRadians` using a left-handed sign convention (e.g. a positive rotation around + |
| [MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md) | Makes a `rotation` by applying `YawRightDegrees`, `PitchUpDegrees`, and `RollClockwiseDegrees`, in that order: * first a |
| [IdentityRotation](IdentityRotation.md) | Makes the identity `rotation`. |
| [Distance](Distance.md) | Returns the 'distance' between `Rotation1` and `Rotation2`. The result will be between: * `0.0`, representing equivalent |
| [AngularDistance](AngularDistance.md) | Returns the 'smallest angular distance' between `Rotation1` and `Rotation2` in radians. |
| [MakeShortestRotationBetween](MakeShortestRotationBetween.md) | Makes the smallest angular `rotation` from `InitialRotation` to `FinalRotation` such that: `InitialRotation.RotateBy(Mak |
| [MakeComponentWiseDeltaRotation](MakeComponentWiseDeltaRotation.md) | Makes a new `rotation` from the component wise subtraction of the Euler angle components in `RotationA` by the Euler ang |
| [Slerp](Slerp.md) | Used to perform spherical linear interpolation between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`) |
| [ToString](ToString.md) | Makes a `string` representation of `rotation` in axis/degrees format with a left-handed sign convention. `ToString(MakeR |
| [DegreesToRadians](DegreesToRadians.md) | Returns radians from `Degrees`. |
| [RadiansToDegrees](RadiansToDegrees.md) | Returns degrees from `Radians`. |
| [FromVector3](FromVector3.md) | Util function for converting a translation/position `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3 |
| [FromScalarVector3](FromScalarVector3.md) | Util function for converting a scalar `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3` from /Verse. |
| [FromRotation](FromRotation.md) | Util function for converting a `rotation` from /UnrealEngine.com/Temporary/SpatialMath to a `rotation` from /Verse.org/S |
| [FromTransform](FromTransform.md) | Util function for converting a `transform` from /UnrealEngine.com/Temporary/SpatialMath to a `transform` from /Verse.org |
| [TransformVector](TransformVector.md) | Makes a `vector3` by applying `InTransform` to `InVector`. |
| [TransformVectorNoScale](TransformVectorNoScale.md) | Makes a `vector3` by applying `InTransform` to `InVector` without applying `InTransform.Scale`. |
| [ReflectVector](ReflectVector.md) | Makes a `vector2` by inverting the `SurfaceNormal` component of `Direction`. Fails if `not SurfaceNormal.MakeUnitVector[ |
| [DotProduct](DotProduct.md) | Returns the dot product of `V1` and `V2`. |
| [DistanceSquared](DistanceSquared.md) | Returns the squared Euclidean distance between `V1` and `V2`. |
| [Lerp](Lerp.md) | Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expe |
| [prefix'-'](prefix_sub.md) | Makes a `vector2` by inverting the signs of `Operand`. |
| [operator'+'](operator_add.md) | Makes a `vector2` by component-wise addition of `Left` and `Right`. |
| [operator'-'](operator_sub.md) | Makes a `vector2` by component-wise subtraction of `Right` from `Left`. |
| [operator'*'](operator_mul.md) | Makes a `vector2` by component-wise multiplication of `Left` and `Right`. |
| [operator'/'](operator_div.md) | Makes a `vector2` by dividing the components of `Left` by `Right`. |
| [ToVector2](ToVector2.md) | Makes a `vector2` by converting the components of `V` to `float`s. |
| [IsAlmostEqual](IsAlmostEqual.md) | Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other. |
| [Equals](Equals.md) | Makes a `vector2i` that is component-wise equal to `V1` and `V2`. Fails if any component of `V1` does not equal the corr |
| [ToVector2i](ToVector2i.md) | Makes a `vector2i` by component-wise truncation of `V` to `ints`s. |
| [CrossProduct](CrossProduct.md) | Returns the cross product of `V1` and `V2`. |
| [DistanceXY](DistanceXY.md) | Returns the 2-D Euclidean distance between `V1` and `V2` by ignoring the difference in `Z`. |
| [DistanceSquaredXY](DistanceSquaredXY.md) | Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Z`. |

## 宣言（変換関数の抜粋）
```verse
# Module import path: /UnrealEngine.com/Temporary/SpatialMath
@available {MinUploadedAtFNVersion := 3400}
FromVector3<public>(InVector3:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3
@available {MinUploadedAtFNVersion := 3600}
FromScalarVector3<public>(InVector3:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3
@available {MinUploadedAtFNVersion := 3400}
FromRotation<public>(InRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:(/Verse.org/SpatialMath:)rotation
@available {MinUploadedAtFNVersion := 3400}
FromTransform<public>(InTransform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<reads>:(/Verse.org/SpatialMath:)transform
@available {MinUploadedAtFNVersion := 3400}
FromVector3<public>(InVector3:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
# ほか逆向き（Verse.org → UnrealEngine.com）の FromRotation / FromTransform / FromScalarVector3
```
- 同じ名前で向きの違う 2 つずつ（オーバーロード）。引数の型で選ばれる。
- `/Verse.org/SpatialMath` の `vector3` は Left / Up / Forward、`/UnrealEngine.com/Temporary/SpatialMath` は X / Y / Z（UE の前・右・上）。

## 関数
| 関数 | 内容 |
|---|---|
| [FromVector3](FromVector3.md) | 位置ベクトルの変換（両方向）と、呼び出し時の落とし穴 |

## 使い分け
- `creative_device.GetTransform()`、`fort_character.GetTransform()`、`TeleportTo` などは UnrealEngine.com 側の型。
- Scene Graph（`entity.SetGlobalTransform`、`FindSweepHits` など）は Verse.org 側の型。

## 座標系・単位
- 軸: X = 前、Y = 右、Z = 上（UE エンジンの座標、左手系）。`/Verse.org/SpatialMath` は Left / Up / Forward（LUF）。どちらも長さの単位は cm。
- 角度: 関数ごとに違う。[MakeRotation](MakeRotation.md) はラジアン（左手系の符号: +Z まわりの正の角度で X → Y）、[MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md) は度、[AngularDistance](AngularDistance.md) はラジアンを返す、[ToString](ToString.md) は度で書く。

## 2 つの SpatialMath の変換
- 単位の変換は無い。0.0 の Y / Left は -0.0 にしない。片側だけ確認（v43.12 実機）。

## /Verse.org/SpatialMath との対応
| この module | /Verse.org/SpatialMath | 違い |
|---|---|---|
| [CrossProduct](CrossProduct.md) | [CrossProductLeftHanded](../../Verse/SpatialMath/CrossProductLeftHanded.md) | 変換後に一致するのは LeftHanded の方。/Verse.org の CrossProduct とは符号が逆 |
| [DistanceXY](DistanceXY.md) / [DistanceSquaredXY](DistanceSquaredXY.md) | [DistanceForwardLeft](../../Verse/SpatialMath/DistanceForwardLeft.md) / [DistanceSquaredForwardLeft](../../Verse/SpatialMath/DistanceSquaredForwardLeft.md) | 名前だけ |
| [AngularDistance](AngularDistance.md) | [AngularDistanceRadians](../../Verse/SpatialMath/AngularDistanceRadians.md) | 名前だけ |
| [MakeRotation](MakeRotation.md) | [MakeRotationRadians](../../Verse/SpatialMath/MakeRotationRadians.md) | 符号の約束が逆（左手系 / 右手系）。ゼロの軸はこちらが Identity、/Verse.org は NaN |
| [ReflectVector](ReflectVector.md) | [ReflectVector](../../Verse/SpatialMath/ReflectVector.md) | こちらは `<decides>`（ゼロの Direction・ほぼゼロの法線で失敗）、/Verse.org は失敗せず NaN |
| [Slerp](Slerp.md) | [Slerp](../../Verse/SpatialMath/Slerp.md) | こちらは Parameter が 0〜1 の外で失敗、/Verse.org は失敗しない |
| [MakeShortestRotationBetween](MakeShortestRotationBetween.md) | [MakeShortestRotationBetween](../../Verse/SpatialMath/MakeShortestRotationBetween.md) | こちらは rotation 版もあり `<transacts>`、/Verse.org は vector3 版だけで `<reads><converges>` |
| [MakeComponentWiseDeltaRotation](MakeComponentWiseDeltaRotation.md) | （v43.12 時点では無い） | |
| [TransformVector](TransformVector.md) | `InVector * InTransform`（[operator'*'](../../Verse/SpatialMath/operator_mul.md)） | 拡大 → 回転 → 移動の順は同じ |
| [ToString](ToString.md) | [ToString](../../Verse/SpatialMath/ToString.md) | 書式が違う（`{x=…,y=…,z=…}` と `{Forward = …, Left = …, Up = …}`） |
