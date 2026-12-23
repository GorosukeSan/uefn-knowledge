# vehicle_mod_box_spawner_device.SetNextModIndex

> 要約: 次に出す箱の MOD 番号を決める。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the next mod box to spawn to be the one at `Index` in the device's list.
# * The first index in the list is `0` for Custom List Mod 1.
# * Does nothing if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` is invalid.
SetNextModIndex<public>(Index:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetNextModIndex(2) → GetCurrentIndex → 出し直し` → `indexAfterSet=-1 respawn=(spawnedEvents=1 index=-1) indexAfterSpawn=-1`
<!-- CHK:BEGIN -->

## 注意点
- SetNextModIndex(2) の後も GetCurrentIndex は -1 のままで、出し直した箱の番号も -1 だった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setnextmodindex_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetNextModIndex(2)
        Device.DespawnBox()
        Device.SpawnBox()
```
