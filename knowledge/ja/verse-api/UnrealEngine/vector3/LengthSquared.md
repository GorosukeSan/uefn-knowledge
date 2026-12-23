# vector3.LengthSquared

> 要約: （旧来の vector3）長さの 2 乗を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Returns the squared length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)LengthSquared<public>()<computes><predicts>:float = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算
- 拡張関数: `vector3` の値に対して `X.LengthSquared(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(2,3,6) の LengthSquared` → `49.000000`

## 注意点
- 距離の比較（`A.LengthSquared() < R * R`）に使うと `Sqrt` を省ける。
- `/Verse.org/SpatialMath` 版: [../../Verse/vector3/LengthSquared.md](../../Verse/vector3/LengthSquared.md)

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExLengthSquared_vector3(V:vector3)<computes>:float =
    V.LengthSquared()
```
