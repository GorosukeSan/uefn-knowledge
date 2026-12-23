# rift_point_volume_device.Disable

> 要約: デバイスを無効にして、リフトポイントを設置できないようにする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables the device, preventing the Rift Point from being planted.
Disable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:rift_point_volume_device = rift_point_volume_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
