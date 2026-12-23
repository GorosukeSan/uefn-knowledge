# SpatialMath.RadiansToDegrees

> 要約: Returns degrees from `Radians`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Returns degrees from `Radians`.
RadiansToDegrees<public>(Radians:float)<reads><predicts>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- 範囲に丸めない（720 度 → 4π、3π → 540 度）。負の値もそのまま。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `PiFloat, 1.0, -PiFloat/2, 3PiFloat を RadiansToDegrees（範囲に丸めるか）` → `pi=180.000000 one=57.295780 negHalfPi=-90.000000 threePi=540.000000`

## 注意点
- 角度を -180〜180 に収めたいときは自分で丸める。
- `/UnrealEngine.com` 版は [UnrealEngine/SpatialMath/RadiansToDegrees](../../UnrealEngine/SpatialMath/RadiansToDegrees.md)。

## 例
```verse
using { /Verse.org/SpatialMath }

HalfTurn()<reads>:float = DegreesToRadians(180.0)      # PiFloat
AngleDeg(Rad:float)<reads>:float = RadiansToDegrees(Rad)
```
