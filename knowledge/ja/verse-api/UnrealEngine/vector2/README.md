# vector2

> 要約: `float` 成分を持つ2次元ベクトルの構造体。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# 2-dimensional vector with `float` components.
(/UnrealEngine.com/Temporary/UI:)vector2<native><public> := struct<concrete><computes><persistable><predicts>:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `X` `@editable` | `X<native><predicts><public>:float = external {}` |  |
| `Y` `@editable` | `Y<native><predicts><public>:float = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [MakeUnitVector](MakeUnitVector.md)（拡張） | Makes a unit length `vector2` pointing in the same direction of `V`. Fails if `V.IsAlmostZero[] or not V.IsFinite[]`. |
| [Length](Length.md)（拡張） | Returns the length of `V`. |
| [LengthSquared](LengthSquared.md)（拡張） | Returns the squared length of `V`. |
| [IsFinite](IsFinite.md)（拡張） | Returns `V` if all components are finite. Fails if any of the components are not finite. |
| [IsAlmostZero](IsAlmostZero.md)（拡張） | Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`. |

## 仕様
| 項目 | 内容 | 根拠 |
|---|---|---|
| 指定子 | `<concrete><computes><persistable>` | digest |
| 演算子 | `-V`、`V + V`、`V - V`、`V * float`、`float * V`、`V / float`、`V / V`（成分ごと） | digest |
| モジュール関数 | `DotProduct`・`Distance`・`DistanceSquared`・`Lerp`・`ReflectVector[]`・`IsAlmostEqual[]`・`ToString`・`ToVector2(vector2i)`（`<transacts>`）・`ToVector2i[]` | digest |
- 主に UI（`canvas_slot` の位置・大きさなど）で使う 2 次元ベクトル。座標の意味（X が右か前か）は使う API が決める。
### パッケージと非推奨
- v43.12: `/UnrealEngine.com/Temporary/SpatialMath` にあり、digest に `@deprecated` は無い。
- `/Verse.org/SpatialMath` には v43.12 時点で vector2 は無い（Verse digest に無い）。

## 注意点
- 長さ系の効果が vector3 と違う: `vector2.LengthSquared` は `<reads>`（`<computes>` の関数から呼べない）、`vector3.LengthSquared` は `<computes>`。
- 整数版は [vector2i](../vector2i/README.md)。変換は `ToVector2`（[../SpatialMath/ToVector2.md](../SpatialMath/ToVector2.md)）・`ToVector2i[]`（[../SpatialMath/ToVector2i.md](../SpatialMath/ToVector2i.md)）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExV2Ops(A:vector2, B:vector2)<reads>:float =
    C := A + B * 2.0 - A / B
    C.Length() + DotProduct(A, B)
```
