# SpatialMath.IsAlmostEqual

> 要約: Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/Verse.org/SpatialMath:)IsAlmostEqual<public>(V1:vector3, V2:vector3, AbsoluteTolerance:float)<computes><decides><predicts>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算

## 仕様
- 境界は含む（差がちょうど `Tol` なら成功）。
- 許容差は絶対値だけ（相対誤差は見ない）。既定値は無く、毎回渡す。
- `Tol < 0` は常に失敗。`Tol = 0.0` は完全一致と同じ。
- NaN を含む成分は常に失敗（比較が成り立たない）。Inf どうしも失敗（Inf−Inf が NaN）。
- 対角方向にずれると、距離としては `Tol * √3` まで成功する（成分ごとの判定のため）。
- 効果は `<computes><decides>`（`<computes>` の関数の中から呼べる）。
- v43.12 digest の `/Verse.org/SpatialMath` の `IsAlmostEqual` は vector3 版の 1 つだけ（rotation 版は v43.12 時点では無い。回転の比較は `Distance` / `AngularDistance*` → [rotation](../rotation/README.md)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(0,1,0) と (0,1.005,0)` → `ok`

## 注意点
- 浮動小数の誤差を吸収したいときは `=` ではなくこちら（0.1+0.2 と 0.3 は `=` では一致しない）。
- 距離で判定したいときは `DistanceSquared(A, B) <= Tol * Tol`。
- NaN の入ったベクトルは `=` では自分自身と一致してしまう。値の健全さは [IsFinite](../vector3/IsFinite.md) で確かめる。
- 0 との比較は [IsAlmostZero](../vector3/IsAlmostZero.md)。`/UnrealEngine.com` 版は [UnrealEngine/SpatialMath/IsAlmostEqual](../../UnrealEngine/SpatialMath/IsAlmostEqual.md)。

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
