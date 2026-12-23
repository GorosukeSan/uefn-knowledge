# powerup_device.SetDuration

> 要約: このパワーアップの*Duration*を更新する。デバイスで定義された最小値・最大値の範囲に収められ、すでに適用中の効果には反映されない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Updates the *Duration* for this powerup, clamped to the Min and Max defined in the device.
# Will not apply to any currently applied effects.
SetDuration<public>(Time:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setduration_example := class(creative_device):
    @editable
    Device:health_powerup_device = health_powerup_device{}

    OnBegin<override>()<suspends>:void =
        # すでに適用中の効果には反映されない。
        Device.SetDuration(20.0)
```
