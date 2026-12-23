# vending_machine_device.SpawnItem

> 要約: アイテムをスポーンする。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawns an item.
SpawnItem<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- v44.00: `CycleToNextItem → SpawnItem → Disable → Enable` → `no error`
- v44.00: `SpawnItem → CycleToNextItem → SpawnItem → Disable → SpawnItem → Enable → SpawnItem。ItemSpawnedEvent の累計` → `| spawn: item=0 | cycle: item=0 | spawn2: item=0 | off: item=0 | on: item=0 `
- v44.00: Verse の SpawnItem では ItemSpawnedEvent は出なかった（このイベントは買った agent を渡すもの）。商品を設定していない既定の状態で確かめた。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawnitem_example := class(creative_device):
    @editable
    Device:vending_machine_device = vending_machine_device{}

    OnBegin<override>()<suspends>:void =
        Device.SpawnItem()
```
