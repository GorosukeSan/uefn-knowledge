# SpatialMath.MakeShortestRotationBetween

> 要約: （旧来の型）ベクトル（または回転）A を B に向ける最小の回転。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes the smallest angular `rotation` from `InitialRotation` to `FinalRotation` such that:
# `InitialRotation.RotateBy(MakeShortestRotationBetween(InitialRotation, FinalRotation)) = FinalRotation` and
# `MakeShortestRotationBetween(InitialRotation, FinalRotation)?.GetAngle()` is as small as possible.
(/UnrealEngine.com/Temporary/SpatialMath:)MakeShortestRotationBetween<native><public>(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, FinalRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes the smallest angular `rotation` from `InitialVector` to `FinalVector` such that:
# `InitialVector.RotateBy(MakeShortestRotationBetween(InitialVector, Vector)) = FinalVector` and
# `MakeShortestRotationBetween(InitialVector, FinalVector)?.GetAngle()` is as small as possible.
(/UnrealEngine.com/Temporary/SpatialMath:)MakeShortestRotationBetween<native><public>(InitialVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, FinalVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 仕様
- 片側だけ確認（v43.12 実機記録）: X → Y の回転で X を回すと (−0,1,0)。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `X → Y` → `vec:X->Y rotateX=(X=-0.000000,Y=1.000000,Z=0.000000)`

## 注意点
- `/Verse.org/SpatialMath` の [MakeShortestRotationBetween](../../Verse/SpatialMath/MakeShortestRotationBetween.md) は vector3 版だけで、`<reads><converges>`（v43.12 digest）。
- 角度だけ欲しいなら [AngularDistance](AngularDistance.md)（内部でこの関数を使う）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
# 前（+X）を Target の方へ向ける回転
AimAt(Origin:vector3, Target:vector3)<transacts>:rotation =
    MakeShortestRotationBetween(vector3{X := 1.0}, Target - Origin)
```
