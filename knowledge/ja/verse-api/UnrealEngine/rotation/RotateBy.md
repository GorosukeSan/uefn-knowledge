# rotation.RotateBy

> 要約: （旧来の rotation）InitialRotation の後に AdditionalRotation をワールドの軸で当てた回転を返す（内部は Additional × Initial の四元数の積）。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `rotation` by composing `AdditionalRotation` to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).RotateBy<native><public>(AdditionalRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `rotation` の値に対して `X.RotateBy(...)` と呼ぶ

## 仕様
- 意味: **先に `InitialRotation`、そのあと `AdditionalRotation` をワールドの軸で**当てた回転。`A.RotateBy(B).RotateVector(V)` = `B.RotateVector(A.RotateVector(V))`。
- 実機記録（Yaw30.RotateBy(Yaw60) = Yaw 90）・（A.RotateBy(A.Invert()) = 単位回転）。

## 実機での挙動
- v44.00: `Yaw30.RotateBy(Yaw60)、UnrotateBy、AngularDistance、Distance` → `rotateBy=(90.000000,0.000000,0.000000) unrotateBy=(30.000000,0.000000,0.000000) angDist=30.000000 dist=0.034074`

## 注意点
- ローカルの軸で足したいときは `ApplyYaw` / `ApplyPitch` / `ApplyRoll` か `ApplyLocalRotation*`。`RotateBy` は足す側をワールドで解釈する。
- `/Verse.org/SpatialMath` では `operator'*'(PreRotation, PostRotation)`（digest の説明: `v * PreRotation * PostRotation` の順に当てる）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExRotateBy(A:rotation, B:rotation)<transacts>:rotation =
    A.RotateBy(B)
```
