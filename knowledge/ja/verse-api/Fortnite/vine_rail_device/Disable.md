# vine_rail_device.Disable

> 要約: このデバイスを無効にして、プレイヤーがつたの上でグラインドできないようにする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables this device, preventing players from grinding on the vines.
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

disable_example := class(creative_device):
    @editable
    Device:vine_rail_device = vine_rail_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
