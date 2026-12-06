# SpatialMath.Equals

> 要約: （旧来の vector2i）2 つの各成分が等しければ成功し、その値を返す。違えば失敗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `vector2i` that is component-wise equal to `V1` and `V2`.
# Fails if any component of `V1` does not equal the corresponding component of `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)Equals<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算

## 仕様
- 等しいときに成功することは片側だけ確認（v43.12 実機）。
- この module に vector3 / vector2 用の `Equals` は無い（v43.12 digest）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `vector2i の Dot / Equals / ToVector2 / ToString` → `dot=23 eq=ok toF={x=2.000000,y=3.000000} str={x=2,y=3}`

## 注意点
- float の vector3 / vector2 を `=` で比べると完全一致になるので、誤差を許すなら [IsAlmostEqual](IsAlmostEqual.md) を使う。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
SameCell(A:vector2i, B:vector2i)<computes><decides>:void =
    Equals[A, B]
```
