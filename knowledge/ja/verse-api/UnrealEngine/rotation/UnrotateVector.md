# rotation.UnrotateVector

> 要約: （旧来の rotation）逆回転でベクトルを回す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Makes a `vector3` by applying the inverse of `Rotation` to `Vector`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).UnrotateVector<native><public>(Vector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `rotation` の値に対して `X.UnrotateVector(...)` と呼ぶ

## 仕様
- `<reads>`。
- ワールドの向きをローカル（その回転から見た向き）に直すのに使う。
- 片側だけ確認: 実機記録（Yaw90 で Y → (1, 0, 0)、Invert → RotateVector と同じ）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw90 で Y を UnrotateVector / Invert して RotateVector` → `unrotate=(X=1.000000,Y=0.000000,Z=0.000000) invertThenRotate=(X=1.000000,Y=0.000000,Z=0.000000)`

## 注意点
- `/Verse.org/SpatialMath` には v43.12 時点で `UnrotateVector` は無い。`V * R.Invert()` で書く。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExUnrotateVector(R:rotation, WorldDir:vector3)<reads>:vector3 =
    R.UnrotateVector(WorldDir)
```
