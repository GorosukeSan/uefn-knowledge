# health_powerup_device.SetMagnitude

> 要約: パワーアップの*Magnitude*を設定する。デバイスで定義された最小値・最大値の範囲に収められ、すでに適用中の効果には反映されない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
# Will not apply to any currently applied effects.
# For the Health Powerup, this is the amount of health or shield that the powerup will add or remove,
SetMagnitude<public>(Magnitude:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# パワーアップの*Magnitude*を設定する。
setmagnitude_example := class(creative_device):
    @editable
    Target:health_powerup_device = health_powerup_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetMagnitude(25.0)
```
