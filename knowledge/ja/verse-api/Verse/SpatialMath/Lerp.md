# SpatialMath.Lerp

> 要約: Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite. Returns `From*(1 - Parameter) + To*Parameter`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/Verse.org/SpatialMath:)Lerp<public>(From:vector3, To:vector3, Parameter:float)<reads><predicts>:vector3 = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- `Parameter` の範囲を制限しない。`P < 0` や `P > 1` は線の延長（外挿）。
- `LerpStable` の形なので `P = 1.0` でちょうど `To`、`P = 0.0` でちょうど `From` になる。
- 引数が有限であることを前提にしている（digest の説明）。`P = Inf` だと `From*(−Inf) + To*Inf` で、同じ成分どうしでも NaN になる。
- 効果は `<reads>`。
- `/Verse.org/SpatialMath` の `Lerp` は vector3 版だけ（v43.12 digest）。回転の補間は [Slerp](Slerp.md)。float 版は `/Verse.org/Verse` の `Lerp`。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(0,0,0)→(0,10,0) を 0.3` → `{Forward = 0.000000, Left = 0.000000, Up = 3.000000}`

## 注意点
- アニメーションで時間比を渡すと、遅れて 1 を超えたときに行き過ぎる。必要なら `Clamp(T, 0.0, 1.0)` してから渡す（例を参照）。
- `/UnrealEngine.com` 版は [UnrealEngine/SpatialMath/Lerp](../../UnrealEngine/SpatialMath/Lerp.md)。

## 例
```verse
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# 0〜1 の外に出ないように丸めてから補間する
LerpClamped(From:vector3, To:vector3, T:float)<reads>:vector3 =
    Lerp(From, To, Clamp(T, 0.0, 1.0))
```
