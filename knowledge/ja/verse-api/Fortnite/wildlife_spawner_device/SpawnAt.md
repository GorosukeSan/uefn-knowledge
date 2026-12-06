# wildlife_spawner_device.SpawnAt

> 要約: 位置（と向き）を指定して野生動物を出し、その agent を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawn a creature at the given position. When Rotation is not provided, it will default to the Device`s rotation.
# Returns the agent spawned or false if the device has reached its maximum spawn count.
# This function is `<suspends>` because it takes time to load the NPC before it can be returned.
SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `デバイスの前 3m に SpawnAt → 返り値・位置のずれ・イベント数` → `result=agent dist=12.150001 agents=1 spawned+forceSpawnedEvents=1`

## 注意点
- デバイスの前 3m を指定しても、出た位置は指定位置から 12.15 離れた。
