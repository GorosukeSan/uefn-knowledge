# vector2.IsAlmostZero

> 要約: （旧来の vector2）各成分の絶対値が許容誤差以下なら成功。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides>:void = external {}

@available {MinUploadedAtFNVersion := 4400}
# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides>:void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- 拡張関数: `vector2` の値に対して `X.IsAlmostZero(...)` と呼ぶ
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 仕様
- 許容誤差の既定値は無い（毎回渡す）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(0.001,0) を許容 0.01 / 0.0001、ゼロを許容 0` → `loose=ok tight=fail zeroTol0=ok`

## 注意点
- 負の許容誤差は常に失敗する。
- 2 つのベクトルの比較は `IsAlmostEqual[V1, V2, Tol]`（[../SpatialMath/IsAlmostEqual.md](../SpatialMath/IsAlmostEqual.md)）。
- `/Verse.org/SpatialMath` 版: v43.12 時点では `/Verse.org` に vector2 は無い。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExIAZ_vector2(V:vector2)<computes><decides>:void =
    V.IsAlmostZero[0.001]
```
