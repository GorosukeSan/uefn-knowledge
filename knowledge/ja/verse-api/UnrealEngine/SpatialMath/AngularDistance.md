# SpatialMath.AngularDistance

> 要約: （旧来の型）2 つの回転の間の角度（ラジアン）を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Returns the 'smallest angular distance' between `Rotation1` and `Rotation2` in radians.
AngularDistance<native><public>(Rotation1:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, Rotation2:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- 単位はラジアン。度にするには `RadiansToDegrees` を通す。
- 片側だけ確認（v43.12 実機記録）: Yaw 30 と Yaw 90 → 60 度、Identity と Pitch 90 → 90 度、同じ回転 → 0。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw30 と Yaw90 / Yaw0 と Pitch90 / 同じ回転の AngularDistance（度に直す）` → `y30-y90=60.000000 id-p90=90.000000 same=0.000000`

## 注意点
- `/Verse.org/SpatialMath` 版は名前が違う: [AngularDistanceRadians](../../Verse/SpatialMath/AngularDistanceRadians.md) / [AngularDistanceDegrees](../../Verse/SpatialMath/AngularDistanceDegrees.md)。
- 似た関数 [Distance](Distance.md)（rotation 版）は角度ではなく `1 - |q1·q2|`（0〜1）を返す。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
# 2 つの rotation の差が 5 度未満なら成功
IsNearlySameRotation(A:rotation, B:rotation)<reads><decides>:void =
    RadiansToDegrees(AngularDistance(A, B)) < 5.0
```
