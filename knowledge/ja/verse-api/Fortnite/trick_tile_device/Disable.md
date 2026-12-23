# trick_tile_device.Disable

> 要約: このデバイスを無効にする。無効の間は、受け取ったイベントに反応しない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables this device. While disabled this device will not react to incoming events.
Disable<public>():void = external {}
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

disable_example := class(creative_device):
    @editable
    Device:trick_tile_device = trick_tile_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
