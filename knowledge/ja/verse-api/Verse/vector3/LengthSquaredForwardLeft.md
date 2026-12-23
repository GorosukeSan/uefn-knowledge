# vector3.LengthSquaredForwardLeft

> 要約: Returns the squared length of `V` as if `V.Up = 0.0`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Returns the squared length of `V` as if `V.Up = 0.0`.
(V:vector3).LengthSquaredForwardLeft<public>()<reads><predicts>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `vector3` の値に対して `X.LengthSquaredForwardLeft(...)` と呼ぶ

## 仕様
- `/UnrealEngine.com` 版では水平版の名前が `LengthXY` / `LengthSquaredXY`（→ [UnrealEngine/vector3](../../UnrealEngine/vector3/README.md)）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(L=3,U=100,F=4).LengthSquaredForwardLeft()` → `25.000000`

## 注意点
- 長さの比較だけなら `LengthSquared()` と `R * R` を比べる（`Sqrt` がいらず、`<computes>` で書ける）。

## 例
```verse
using { /Verse.org/SpatialMath }

Speed(V:vector3)<reads>:float = V.Length()
SpeedSq(V:vector3)<computes>:float = V.LengthSquared()          # <computes> から呼べる
GroundSpeed(V:vector3)<reads>:float = V.LengthForwardLeft()
GroundSpeedSq(V:vector3)<reads>:float = V.LengthSquaredForwardLeft()   # こちらは <reads>
```
