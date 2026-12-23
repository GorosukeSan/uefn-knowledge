# damage_amplifier_powerup_device.SetMagnitude

> 要約: パワーアップの *Magnitude* を設定する。デバイスで決めた最小・最大に丸められ、すでに適用中の効果には反映されない。Damage Amplifier Powerup ではダメージ倍率にあたる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
# Will not apply to any currently applied effects.
# For the Damage Amplifier Powerup, this is the damage multiplier.
SetMagnitude<public>(Magnitude:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `GetMagnitude → SetMagnitude(2.5)・(-1) → 読み返し → 戻す。GetDuration → SetDuration(7)・(-3) → 読み返し` → `magnitude 2.000000 -> 2.500000 -> neg 0.000000 | duration 3.000000 -> 7.000000 -> neg 0.000000`

## 注意点
- 適用中の効果には反映されない

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# パワーアップの *Magnitude* を設定する。
setmagnitude_example := class(creative_device):
    @editable
    Target:damage_amplifier_powerup_device = damage_amplifier_powerup_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetMagnitude(1.5)
```
