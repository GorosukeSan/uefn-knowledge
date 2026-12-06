# stat_powerup_device.SetMagnitude

> 要約: パワーアップの *Magnitude* を設定する。値はデバイスで定義された最小・最大の範囲に制限される。Stat Powerup では、拾ったプレイヤーに加減算されるステート値にあたる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
# Will not apply to any currently applied effects.
# For the Stat Powerup, this is the value of the stat that the powerup will add or remove to a player that picks up the powerup.
SetMagnitude<public>(Magnitude:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- すでに適用されている効果には反映されない。
