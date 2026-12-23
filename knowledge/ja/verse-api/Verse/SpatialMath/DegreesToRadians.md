# SpatialMath.DegreesToRadians

> 要約: Returns radians from `Degrees`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Returns radians from `Degrees`.
DegreesToRadians<public>(Degrees:float)<reads><predicts>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- 範囲に丸めない（720 度 → 4π、3π → 540 度）。負の値もそのまま。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DegreesToRadians(180), RadiansToDegrees(π)` → `3.141593 180.000000`

## 注意点
- `MakeRotationDegrees` など Degrees 版の回転関数は中でこの関数を使っている（[rotation](../rotation/README.md)）。
- `/UnrealEngine.com` 版は [UnrealEngine/SpatialMath/DegreesToRadians](../../UnrealEngine/SpatialMath/DegreesToRadians.md)。

## 例
```verse
using { /Verse.org/SpatialMath }

HalfTurn()<reads>:float = DegreesToRadians(180.0)      # PiFloat
AngleDeg(Rad:float)<reads>:float = RadiansToDegrees(Rad)
```
