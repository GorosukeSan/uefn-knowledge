# vending_machine_device.CycleToNextItem

> 要約: 画面の表示を次のアイテムへ切り替える。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Cycles the screen to show the next item.
CycleToNextItem<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `CycleToNextItem → SpawnItem → Disable → Enable` → `no error`
- 片側だけ確認（v44.00 実機）: `SpawnItem → CycleToNextItem → SpawnItem → Disable → SpawnItem → Enable → SpawnItem。ItemSpawnedEvent の累計` → `| spawn: item=0 | cycle: item=0 | spawn2: item=0 | off: item=0 | on: item=0 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

cycletonextitem_example := class(creative_device):
    @editable
    Device:vending_machine_device = vending_machine_device{}

    OnBegin<override>()<suspends>:void =
        Device.CycleToNextItem()
```
