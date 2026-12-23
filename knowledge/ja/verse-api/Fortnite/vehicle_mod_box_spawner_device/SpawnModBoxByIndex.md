# vehicle_mod_box_spawner_device.SpawnModBoxByIndex

> 要約: 番号を指定して箱を出す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawn the mod box at `Index` in the device's list. If a mod box is already spawned, despawn that first without triggering `BoxDestroyEvent`.
# * The first index in the list is `0` for Custom List Mod 1.
# * Does nothing if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` is invalid.
SpawnModBoxByIndex<public>(Index:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DespawnBox → SpawnModBoxByIndex(1)` → `spawnedEvents=0 eventIndex=-99 current=-1 spawned=false`
<!-- CHK:BEGIN -->

## 注意点
- IsValidIndex が成功しない番号 1 を指定すると、箱は出ず BoxSpawnedEvent も出なかった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawnmodboxbyindex_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # 使える番号のときだけ箱を出す。使えない番号では箱が出ない。
        if (Device.IsValidIndex[1]):
            Device.SpawnModBoxByIndex(1)
```
