# SpatialMath.Distance

> 要約: Returns the distance between `Rotation1` and `Rotation2`. The result will be between: * `0.0`, representing equivalent rotations and * `1.0` representing rotations which are 180 degrees apart (i.e., the shortest rotation between them is 180 degrees around some axis).
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Returns the distance between `Rotation1` and `Rotation2`. The result will be between:
# * `0.0`, representing equivalent rotations and
# * `1.0` representing rotations which are 180 degrees apart (i.e., the shortest rotation between them is 180 degrees around some axis).
Distance<native><public>(Rotation1:rotation, Rotation2:rotation)<reads><converges><predicts>:float

# Returns the Euclidean distance between `V1` and `V2`.
Distance<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算

## 仕様
- 効果は 4 つとも `<reads>`（`Sqrt` が `<reads>` のものと、Sqrt を使わない Squared 版も `<reads>`）。
- 2 乗の合計が double の範囲を超えると Inf（成分の差が約 1e154 を超えるとき）。Inf どうしの差は NaN。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `回転 0 と 180 度の Distance、点 (0,0,0)-(3,4,0) の Distance` → `rot=1.000000 vec=5.000000`

## 注意点
- 比べるだけなら [DistanceSquared](DistanceSquared.md) と `R*R` を比べると `Sqrt` がいらない。
- 高さを無視した距離は [DistanceForwardLeft](DistanceForwardLeft.md)。
- `/UnrealEngine.com` 版は [UnrealEngine/SpatialMath/Distance](../../UnrealEngine/SpatialMath/Distance.md)（水平版の名前は `DistanceXY`）。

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
