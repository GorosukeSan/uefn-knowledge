# SpatialMath.RadiansToDegrees

> 要約: ラジアンを度に変える。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Returns degrees from `Radians`.
(/UnrealEngine.com/Temporary/SpatialMath:)RadiansToDegrees<public>(Radians:float)<reads>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- v43.12: π → 180、π/2 → 90、-2π → -360。

## 実機での挙動
- v44.00: `Pi / Pi/2 / -2Pi` → `pi=180.000000 halfPi=90.000000 -2pi=-360.000000`

## 注意点
- `/Verse.org/SpatialMath` にも同名の [RadiansToDegrees](../../Verse/SpatialMath/RadiansToDegrees.md) がある。
- 角度を -180〜180 などに収めることはしない。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
AngleDegrees(A:rotation, B:rotation)<reads>:float = RadiansToDegrees(AngularDistance(A, B))
```
