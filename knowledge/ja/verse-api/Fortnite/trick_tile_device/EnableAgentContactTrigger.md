# trick_tile_device.EnableAgentContactTrigger

> 要約: `agent` がデバイスに接触したときにトリガーされるようにする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Enables this device to trigger when an `agent` makes contact with the device.
EnableAgentContactTrigger<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }

enableagentcontacttrigger_example := class(creative_device):
    @editable
    Device:trick_tile_device = trick_tile_device{}

    OnBegin<override>()<suspends>:void =
        Device.EnableAgentContactTrigger()
```
