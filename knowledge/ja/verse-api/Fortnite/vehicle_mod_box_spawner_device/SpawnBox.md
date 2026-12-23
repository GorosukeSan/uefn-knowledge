# vehicle_mod_box_spawner_device.SpawnBox

> 要約: 箱を出す（BoxSpawnedEvent に箱の MOD 番号が届く）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawn a mod box if the device is enabled. If one is already spawned, spawn a new one without triggering `BoxDestroyEvent`.
SpawnBox<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DespawnBox → BoxSpawnedEvent を購読して SpawnBox` → `spawnedEvents=1 index=-1 spawned=true spawnCount=3`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

spawnbox_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.BoxSpawnedEvent.Subscribe(OnSpawned)
        Device.SpawnBox()

    OnSpawned(Index:int):void =
        Print("箱が出現 MOD 番号 {Index}")
```
