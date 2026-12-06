# vector3.IsFinite

> 要約: （旧来の vector3）成分がすべて有限なら成功し、そのベクトルを返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Returns `V` if all components are finite.
# Fails if any of the components are not finite.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)IsFinite<public>()<computes><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- 拡張関数: `vector3` の値に対して `X.IsFinite(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(1,2,3) と (0,-Inf,0) の IsFinite[]` → `finite=ok inf=fail`

## 注意点
- 戻り値は入力と同じ値。`if (F := V.IsFinite[])` の形で、確かめた値をそのまま使える。
- `MakeUnitVector` はこれを最初に呼ぶので、非有限のベクトルは単位化で失敗する。
- `/Verse.org/SpatialMath` 版: [../../Verse/vector3/IsFinite.md](../../Verse/vector3/IsFinite.md)。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExFin_vector3(V:vector3)<computes><decides>:vector3 =
    V.IsFinite[]
```
