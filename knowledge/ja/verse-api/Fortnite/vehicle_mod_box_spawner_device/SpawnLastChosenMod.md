# vehicle_mod_box_spawner_device.SpawnLastChosenMod

> 要約: 最後に選ばれた MOD の箱を出す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawn the same mod box this device spawned before the current one. If a mod box is already spawned, despawn that first without triggering `BoxDestroyEvent`.
# * Does nothing if this device is disabled or has not spawned more than one mod box.
SpawnLastChosenMod<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SpawnModBoxByIndex(2) → DespawnBox → SpawnLastChosenMod` → `spawnedEvents=1 eventIndex=-1 spawned=true`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawnlastchosenmod_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.DespawnBox()
        Device.SpawnLastChosenMod()
```
