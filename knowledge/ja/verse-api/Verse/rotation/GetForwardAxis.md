# rotation.GetForwardAxis

> 要約: Makes a unit `vector3` pointing in the *forward* rotated direction. This is equivalent to: `vector3{Forward:=1.0, Left:=0.0, Up:=0.0} * Rotation`.
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Makes a unit `vector3` pointing in the *forward* rotated direction.
# This is equivalent to: `vector3{Forward:=1.0, Left:=0.0, Up:=0.0} * Rotation`.
(Rotation:rotation).GetForwardAxis<public>()<reads>:vector3 = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `rotation` の値に対して `X.GetForwardAxis(...)` と呼ぶ

## 仕様
- YPR の向き: Yaw 90 で Forward 軸は -Left（右）、Pitch 90 で Forward 軸は +Up、Roll 90 で Left 軸は +Up。
- 3 つの軸は `CrossProduct(GetForwardAxis(), GetLeftAxis()) = GetUpAxis()` の関係になる（UEFN の）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Up 90 度回転の 3 軸` → `F={Forward = 0.000000, Left = 1.000000, Up = 0.000000} L={Forward = -1.000000, Left = 0.000000, Up = 0.000000} U={Forward = 0.000000, Left = 0.000000, Up = 1.000000}`

## 例
```verse
using { /Verse.org/SpatialMath }

Axes(R:rotation)<reads>:[]vector3 = array{R.GetForwardAxis(), R.GetLeftAxis(), R.GetUpAxis()}
```
