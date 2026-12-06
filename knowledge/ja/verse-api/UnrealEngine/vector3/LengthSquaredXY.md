# vector3.LengthSquaredXY

> 要約: （旧来の vector3）Z を無視した長さの 2 乗を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Returns the squared length of `V` as if `V.Z = 0.0`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).LengthSquaredXY<public>()<reads>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `vector3` の値に対して `X.LengthSquaredXY(...)` と呼ぶ

## 仕様
- `<reads>`（`LengthSquared` と違い `<computes>` ではない）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(3,4,100) の LengthSquaredXY` → `25.000000`

## 注意点
- 水平距離は `DistanceXY` / `DistanceSquaredXY`（[../SpatialMath/DistanceXY.md](../SpatialMath/DistanceXY.md)）が `(V2 - V1).LengthSquaredXY()` と同じ。
- `/Verse.org/SpatialMath` 版: [../../Verse/vector3/LengthSquaredForwardLeft.md](../../Verse/vector3/LengthSquaredForwardLeft.md)（Up を無視する。Z = Up なので同じ平面）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExLengthSquaredXY(V:vector3)<reads>:float =
    V.LengthSquaredXY()
```
