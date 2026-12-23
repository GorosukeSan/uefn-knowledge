# SpatialMath.DistanceSquaredForwardLeft

> 要約: Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Up`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Up`.
DistanceSquaredForwardLeft<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- 効果は 4 つとも `<reads>`（`Sqrt` が `<reads>` のものと、Sqrt を使わない Squared 版も `<reads>`）。
- 2 乗の合計が double の範囲を超えると Inf（成分の差が約 1e154 を超えるとき）。Inf どうしの差は NaN。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `原点と (L=3,U=4,F=12) の DistanceSquaredForwardLeft` → `153.000000`
- 片側だけ確認（v44.00 実機）: `Up が大きく違う 2 点（水平差 3,4）` → `25.000000`

## 注意点
- `/UnrealEngine.com` 版は [UnrealEngine/SpatialMath/DistanceSquaredXY](../../UnrealEngine/SpatialMath/DistanceSquaredXY.md)。

## 例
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
