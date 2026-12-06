# creature_spawner_device.SpawnAt

> 要約: 指定位置にクリーチャーをスポーンし、スポーンした `agent` を返す。最大スポーン数に達していれば false を返す。回転を省略するとデバイスの回転を使う。ロードに時間がかかるため待機する（`<suspends>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Spawn a creature at the given position. When Rotation is not provided, it will default to the Device's rotation.
# Returns the agent spawned or false if the device has reached its maximum spawn count.
# This function is `<suspends>` because it takes time to load the creature before it can be returned.
SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
