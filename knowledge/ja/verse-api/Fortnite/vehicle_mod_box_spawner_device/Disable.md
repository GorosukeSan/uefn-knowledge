# vehicle_mod_box_spawner_device.Disable

> 要約: デバイスを無効にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disable the device and clear any active spawn timer. While disabled, it will be hidden and vehicle mod boxes will not spawn.
Disable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Disable → IsEnabled、無効のまま DespawnBox → SpawnBox` → `enabledAfterDisable=false spawnWhileDisabled=(spawnedEvents=0 index=-99 spawned=true)`
- 片側だけ確認（v44.00 実機）: `出ている箱を Disable し、消して SpawnModBoxByIndex(1) し、BoxSpawnedEvent と IsSpawned を見る` → `spawnedBeforeDisable=true spawnedAfterDisable=true | disabled SpawnModBoxByIndex(1): events=0 spawned=true`
- 片側だけ確認（v44.00 実機）: `無効の間の GetSpawnCount と、Enable 後に出し直したときの BoxSpawnedEvent を見る（対照）` → `disabled: spawnCount=3->3 spawned=true | afterEnable respawn=[spawnedEvents=1 index=-1] spawnCount=4`
<!-- CHK:BEGIN -->

## 注意点
- Disable だけでは、出ている箱の IsSpawned は true のままだった。
- 無効の間は GetSpawnCount が増えず、Enable のあとに出し直すと BoxSpawnedEvent が 1 回出て GetSpawnCount が増えた。
- 無効のまま DespawnBox してから SpawnBox すると IsSpawned は true になったが、BoxSpawnedEvent は出なかった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
