# wilds_plant_device.Disable

> 要約: デバイスを無効にして、操作と成長ができないようにする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables the device to prevent interaction and growth.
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
    Device:wilds_plant_device = wilds_plant_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
