# vehicle_mod_box_spawner_device.SpawnBox

> 要約: 箱を出す（BoxSpawnedEvent に箱の MOD 番号が届く）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawn a mod box if the device is enabled. If one is already spawned, spawn a new one without triggering `BoxDestroyEvent`.
SpawnBox<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DespawnBox → BoxSpawnedEvent を購読して SpawnBox` → `spawnedEvents=1 index=-1 spawned=true spawnCount=3`
