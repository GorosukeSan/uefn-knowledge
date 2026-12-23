# patchwork_device.Disable

> 要約: このデバイスを無効にする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/Patchwork`

## 宣言
```verse
# Disables this device.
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
using { /Fortnite.com/Devices/Patchwork }

disable_example := class(creative_device):
    @editable
    Device:patchwork_device = patchwork_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
