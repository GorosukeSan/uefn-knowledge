# SpatialMath.ReflectVector

> 要約: 面の法線で方向ベクトルを反射する。ゼロの法線と、長さ 1e-12 の極端に小さい法線では失敗する。単位でない法線（長さ 0.0001・0.5・2・100・斜めの √2、負の向き）は失敗せず、単位化した法線と同じ結果になる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `vector2` by inverting the `SurfaceNormal` component of `Direction`.
# Fails if `not SurfaceNormal.MakeUnitVector[]`.
(/UnrealEngine.com/Temporary/SpatialMath:)ReflectVector<public>(Direction:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, SurfaceNormal:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector3` by inverting the `SurfaceNormal` component of `Direction`.
# Fails if `not SurfaceNormal.MakeUnitVector[]`.
(/UnrealEngine.com/Temporary/SpatialMath:)ReflectVector<public>(Direction:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, SurfaceNormal:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
```verse
ReflectVector<public>(Direction:vector3, SurfaceNormal:vector3)<reads><decides>:vector3=
    Direction.X <> 0.0 or Direction.Y <> 0.0 or Direction.Z <> 0.0
    SafeNormal := SurfaceNormal.MakeUnitVector[]
    Direction - 2 * DotProduct(Direction, SafeNormal) * SafeNormal
```
- 法線は内部で単位化するので、長さは問わない。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `境界の入力: 単位でない法線を、斜めの向き (1,1,0)（長さ √2）・(3,3,0)、小さい (0,0,0.0001) と (0,0,1e-12)、負の向き (0,0,-2)、大きい (0,0,100)、0.5 で反射し、単位化した法線と比べる` → `dir(1,0,-1) | unit (1,1,0)/sqrt2=(X=-0.000000,Y=-1.000000,Z=-1.000000) | (1,1,0)=(X=0.000000,Y=-1.000000,Z=-1.000000) | (3,3,0)=(X=-0.000000,Y=-1.000000,Z=-1.000000) | (0,0,0.5)=(X=1.000000,Y=0.000000,Z=1.000000) | (0,0,0.0001)=(X=1.000000,Y=0.000000,Z=1.000000) | (0,0,1e-12)=fail | (0,0,-2)=(X=1.000000,Y=0.000000,Z=1.000000) | (0,0,100)=(X=1.000000,Y=0.000000,Z=1.000000) | zero=fail`
- 片側だけ確認（v44.00 実機）: `別の API と往復: 長さ 2 の法線で 2 回反射して元に戻るか、vector2（ゼロの法線・小さい法線）、Verse.org 側の ReflectVector で同じ法線の長さを変える` → `old SpatialMath: vector3 dir(1,2,-3) normal(0,0,2) once=(X=1.000000,Y=2.000000,Z=3.000000) twice=(X=1.000000,Y=2.000000,Z=-3.000000) | vector2 dir(1,-1) normal(0,2)=(X=1.000000,Y=1.000000) normal(0,0.001)=(X=1.000000,Y=1.000000) zero=fail | Verse.org ReflectVector dir(F=1,U=-1): normalU=1 -> (L=0.000000,U=1.000000,F=1.000000) normalU=2 -> (L=0.000000,U=1.000000,F=1.000000) normalU=0.5 -> (L=0.000000,U=1.000000,F=1.000000) normalU=0 -> (L=NaN,U=NaN,F=NaN)`
- 片側だけ確認（v44.00 実機）: `vector3 (1,0,-1) を法線 (0,0,1) / (0,0,2) / ゼロで反射` → `unitNormal=(X=1.000000,Y=0.000000,Z=1.000000) normal2=(X=1.000000,Y=0.000000,Z=1.000000) zeroNormal=fail v2=(X=1.000000,Y=1.000000)`

## 注意点
- 法線は単位ベクトルでなくてもよい。(0,0,2) の法線は (0,0,1) と同じ反射結果になる。長さ 1e-12 の法線はゼロと同じく失敗する。
- 2 つの実機記録の「食い違い」は、法線の判定が成分ごとの絶対値 1e-8 であることで説明がつく: (0,0,1e-12) は失敗、(0,0,0.0001) は成功する。最初の記録 は 1e-12 を試していないだけで、矛盾ではない（実機の記録で片側だけ確認）。
- `/Verse.org/SpatialMath` の [ReflectVector](../../Verse/SpatialMath/ReflectVector.md) は失敗しない（`<decides>` が無い）。ゼロの法線では NaN になる（実機記録）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Bounce(Velocity:vector3, Normal:vector3)<reads>:vector3 =
    if (R := ReflectVector[Velocity, Normal]) then R else Velocity
```
