# damage_amplifier_powerup_device.SetMagnitude

> 要約: パワーアップの *Magnitude* を設定する。デバイスで決めた最小・最大に丸められ、すでに適用中の効果には反映されない。Damage Amplifier Powerup ではダメージ倍率にあたる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
# Will not apply to any currently applied effects.
# For the Damage Amplifier Powerup, this is the damage multiplier.
SetMagnitude<public>(Magnitude:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- 適用中の効果には反映されない
