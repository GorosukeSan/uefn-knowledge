# SpatialMath.MakeComponentWiseDeltaRotation

> 要約: （旧来の型）2 つの回転をそれぞれ Pitch / Yaw / Roll（度）に直し、成分ごとに引いて -180〜180 に収めた回転を作る。2 つの回転の「相対回転」ではない。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a new `rotation` from the component wise subtraction of the Euler angle components in `RotationA` by
# the Euler angle components in `RotationB` and ensures the returned value is normalized.
MakeComponentWiseDeltaRotation<native><public>(RotationA:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, RotationB:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 仕様
- 片側だけ確認（v43.12 実機記録）: (100,10,0) - (30,5,0) → (70,5,0)。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(100,10,0) - (30,5,0)` → `delta=(70.000000,5.000000,0.000000)`

## 注意点
- 「A を B に重ねる回転」が欲しいなら [MakeShortestRotationBetween](MakeShortestRotationBetween.md)、角度の差だけなら [AngularDistance](AngularDistance.md)。
- `/Verse.org/SpatialMath` には v43.12 時点で同じ関数は無い（digest）。
- 結果を度で読むには `GetYawPitchRollDegrees()`。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
YawPitchRollDelta(A:rotation, B:rotation)<transacts>:[]float =
    MakeComponentWiseDeltaRotation(A, B).GetYawPitchRollDegrees()
```
