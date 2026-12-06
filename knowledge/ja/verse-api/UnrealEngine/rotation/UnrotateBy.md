# rotation.UnrotateBy

> 要約: （旧来の rotation）回転から別の回転を取り除いた回転を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `rotation` by composing the inverse of `RotationToRemove` from `InitialRotation`. such that InitialRotation = RotateBy(UnrotateBy(InitialRotation, RotationToRemove), RotationToRemove). This is equivalent to RotateBy(InitialRotation, InvertRotation(RotationToRemove))
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).UnrotateBy<native><public>(RotationToRemove:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `rotation` の値に対して `X.UnrotateBy(...)` と呼ぶ

## 仕様
- `A.UnrotateBy(B)` = `A.RotateBy(B.Invert())`。ワールド側から B の逆を当てる。`A.UnrotateBy(B).RotateBy(B)` = `A`。
- `<transacts>`。
- 片側だけ確認: 実機記録（Yaw90.UnrotateBy(Yaw30) = Yaw 60、単位回転.UnrotateBy(Pitch45) = Pitch -45）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw90.UnrotateBy(Yaw30) / 単位回転.UnrotateBy(Pitch45)` → `yaw90-yaw30=(60.000000,0.000000,0.000000) id-pitch45=(0.000000,-45.000000,0.000000)`

## 注意点
- `/Verse.org/SpatialMath` には v43.12 時点で `UnrotateBy` は無い。`Invert` と `operator'*'` で書く（[../../Verse/rotation/Invert.md](../../Verse/rotation/Invert.md)）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExUnrotateBy(A:rotation, B:rotation)<transacts>:rotation =
    A.UnrotateBy(B)
```
