# vector2i

> 要約: `int` 成分を持つ2次元ベクトルの構造体。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# 2-dimensional vector with `int` components.
(/UnrealEngine.com/Temporary/UI:)vector2i<native><public> := struct<concrete><computes><persistable><predicts>:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `X` `@editable` | `X<native><predicts><public>:int = external {}` |  |
| `Y` `@editable` | `Y<native><predicts><public>:int = external {}` |  |

## 仕様
| 項目 | 内容 | 根拠 |
|---|---|---|
| 指定子 | `<concrete><computes><persistable>` | digest |
| 演算子 | `-V`、`V + V`、`V - V`、`V * int`、`int * V` | digest |
| モジュール関数 | `DotProduct`（int を返す）・`Equals[]`（成分がすべて等しければ成功）・`ToString`・`ToVector2`（`<transacts>`）・`ToVector2i[]` | digest |
- 拡張関数（`Length` など）は無い。長さが要るときは `ToVector2` で float にする。
### パッケージと非推奨
- v43.12: `/UnrealEngine.com/Temporary/SpatialMath`、`@deprecated` 無し。
- `/Verse.org` に対応する型は v43.12 時点で無い。

## 注意点
- 掛け算は int だけ。割り算や float 倍は `ToVector2` してから。
- 関連: [vector2](../vector2/README.md)、[../SpatialMath/DotProduct.md](../SpatialMath/DotProduct.md)、[../SpatialMath/Equals.md](../SpatialMath/Equals.md)。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExV2i(A:vector2i)<transacts>:vector2 =
    B := A * 2 + (-A)
    ToVector2(B)
```
