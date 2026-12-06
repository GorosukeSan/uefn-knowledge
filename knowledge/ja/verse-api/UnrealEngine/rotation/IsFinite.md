# rotation.IsFinite

> 要約: （旧来の rotation）成分がすべて有限なら成功し、その回転を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)IsFinite<native><public>()<decides><converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<converges>`: 必ず終わる純粋な計算
- 拡張関数: `rotation` の値に対して `X.IsFinite(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `単位回転 / Yaw90 の IsFinite[]` → `identity=ok yaw90=ok`

## 注意点
- `/Verse.org/SpatialMath` 版: [../../Verse/rotation/IsFinite.md](../../Verse/rotation/IsFinite.md)。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExRotFinite(R:rotation)<computes><decides>:rotation =
    R.IsFinite[]
```
