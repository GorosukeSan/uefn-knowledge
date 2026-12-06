# SpatialMath.Slerp

> 要約: （旧来の型）回転の球面線形補間。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Used to perform spherical linear interpolation between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that `0.0 <= Parameter <= 1.0`.
(/UnrealEngine.com/Temporary/SpatialMath:)Slerp<native><public>(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, FinalRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, Parameter:float)<transacts><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 仕様
- 0.5 での値は片側だけ確認（v43.12 実機記録: 0 と Yaw 90 → Yaw 45）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `0 と Yaw90 の 0.5` → `ypr=(45.000000,0.000000,0.000000)`

## 注意点
- `/Verse.org/SpatialMath` の [Slerp](../../Verse/SpatialMath/Slerp.md) は `<reads><converges>` で失敗しない（v43.12 digest）。こちらは範囲外で失敗するので、`Clamp` してから渡すか `else` を用意する。
- ベクトルの補間は [Lerp](Lerp.md)（外挿できる）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Blend(A:rotation, B:rotation, T:float)<transacts>:rotation =
    if (R := Slerp[A, B, Clamp(T, 0.0, 1.0)]) then R else A
```
