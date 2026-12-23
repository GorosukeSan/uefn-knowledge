# vector3

> 要約: `float` 成分を持つ3次元ベクトルの構造体（`Temporary/SpatialMath` 版）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# 3-dimensional vector with `float` components.
(/UnrealEngine.com/Temporary/SpatialMath:)vector3<native><public> := struct<concrete><computes><persistable>:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `X` `@editable` | `X<native><predicts><public>:float = external {}` |  |
| `Y` `@editable` | `Y<native><predicts><public>:float = external {}` |  |
| `Z` `@editable` | `Z<native><predicts><public>:float = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [MakeUnitVector](MakeUnitVector.md)（拡張） | Makes a unit length `vector3` pointing in the same direction of `V`. Fails if `V.IsAlmostZero[] or not V.IsFinite[]`. |
| [Length](Length.md)（拡張） | Returns the length of `V`. |
| [LengthSquared](LengthSquared.md)（拡張） | Returns the squared length of `V`. |
| [LengthXY](LengthXY.md)（拡張） | Returns the length of `V` as if `V.Z = 0.0`. |
| [LengthSquaredXY](LengthSquaredXY.md)（拡張） | Returns the squared length of `V` as if `V.Z = 0.0`. |
| [IsFinite](IsFinite.md)（拡張） | Returns `V` if all components are finite. Fails if any of the components are not finite. |
| [IsAlmostZero](IsAlmostZero.md)（拡張） | Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`. |

## 仕様
| 項目 | 内容 | 根拠 |
|---|---|---|
| 演算子 | `-V`、`V + V`、`V - V`、`V * V`（成分ごと）、`V * float`、`float * V`、`V / float`、`V / V`（成分ごと） | digest |
| モジュール関数 | `DotProduct`・`CrossProduct`・`Distance`・`DistanceSquared`・`DistanceXY`・`DistanceSquaredXY`・`Lerp`・`ReflectVector[]`・`IsAlmostEqual[]`・`ToString` | digest（[../SpatialMath/README.md](../SpatialMath/README.md)） |
- 単位は cm（UE のワールド座標）。座標系は X 前・Y 右・Z 上（UE の左手系）。
### `/Verse.org/SpatialMath` との対応
| こちら | `/Verse.org/SpatialMath`（[../../Verse/vector3/README.md](../../Verse/vector3/README.md)） |
|---|---|
| X（前） | Forward |
| Y（右） | -Left（符号が逆） |
| Z（上） | Up |
| `LengthXY` / `LengthSquaredXY` | `LengthForwardLeft` / `LengthSquaredForwardLeft` |
### 非推奨

## 注意点
- `CrossProduct` は成分の式どおり（`X = V1.Y*V2.Z - V1.Z*V2.Y` …）。X 前・Y 右・Z 上の左手系では `CrossProduct(前, 右)` = 上（(1,0,0)×(0,1,0) = (0,0,1)）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExV3(A:vector3, B:vector3)<computes>:float =
    C := A * B + A * 2.0 - B / 3.0
    C.LengthSquared()
```
