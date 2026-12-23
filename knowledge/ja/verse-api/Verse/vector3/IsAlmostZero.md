# vector3.IsAlmostZero

> 要約: Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:vector3).(/Verse.org/SpatialMath:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides><predicts>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- 拡張関数: `vector3` の値に対して `X.IsAlmostZero(...)` と呼ぶ

## 仕様
- 境界を含む。`Tol < 0` は常に失敗。`Tol = 0.0` なら全成分がちょうど 0 のときだけ成功。
- NaN の成分があると、どんな `Tol` でも失敗。`Tol` が NaN でも失敗。Inf の成分は `Tol = Inf` のときだけ成功。
- 長さとしては `Tol * √3` まで成功しうる。長さで判定したいときは `V.LengthSquared() <= Tol * Tol`。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(0.001,-0.005,0) を許容 0.01 / 0.001、(0,0,0) を許容 0` → `tol0.01=ok tol0.001=fail zeroTol0=ok`
- 片側だけ確認（v44.00 実機）: `成分 0.5 を許容 0.5（境界）、(0,0,0) を許容 -1` → `edge=ok negTol=fail`

## 注意点
- [MakeUnitVector](MakeUnitVector.md) の前の 0 チェックに使える（`/UnrealEngine.com` 版の `MakeUnitVector` は中で `IsAlmostZero[1e-8]` を使っている）。
- 2 つのベクトルの比較は [IsAlmostEqual](../SpatialMath/IsAlmostEqual.md)。

## 例
```verse
using { /Verse.org/SpatialMath }

# 0.01 cm 以内なら「同じ位置」とみなす
SamePlace(A:vector3, B:vector3)<computes><decides>:void =
    IsAlmostEqual[A, B, 0.01]

# ほぼ止まっているか
IsStill(Velocity:vector3)<computes><decides>:void =
    Velocity.IsAlmostZero[0.001]
```
