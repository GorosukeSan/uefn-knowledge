# SpatialMath.IsAlmostEqual

> 要約: （旧来の型）2 つのベクトルの各成分の差が許容誤差以内なら成功。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostEqual<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, AbsoluteTolerance:float)<computes><decides>:void = external {}

# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostEqual<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, AbsoluteTolerance:float)<computes><decides>:void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算

## 仕様
- 許容誤差の既定値は無い（必ず渡す）。
- 片側だけ確認（v43.12 実機）: 差 0.001 は許容 0.01 で成功、0.0001 で失敗（vector2 / vector3 とも）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `差 0.001 を許容 0.01 / 0.0001 で、vector2 と vector3` → `v3loose=ok v3tight=fail v2loose=ok v2tight=fail`

## 注意点
- 成分ごとの判定なので、斜めの差は最大で許容誤差の √3 倍（vector3）まで通る。距離で判定したいなら `DistanceSquared(A, B) <= Tol * Tol`。
- vector2i には無い（int は [Equals](Equals.md) か `=`）。
- `/Verse.org/SpatialMath` の [IsAlmostEqual](../../Verse/SpatialMath/IsAlmostEqual.md) も同じ形（成分ごと、絶対誤差）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Arrived(Pos:vector3, Goal:vector3)<computes><decides>:void =
    IsAlmostEqual[Pos, Goal, 1.0]
```
