# nitro_hoop_device.SetCooldownDelay

> 要約: クールダウンの遅延時間を`Seconds`秒に設定する。クールダウンの発動からクールダウンフェーズに入るまでの遅延。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the duration of the cooldown delay to `Seconds`. This is the delay between triggering a cooldown and entering the cooldown phase.
# * The cooldown delay does not apply to cooldowns triggered by *StartCooldown* or *Disable*.
# * `Seconds` is clamped between `0.0` and `5.0`.
SetCooldownDelay<public>(Seconds:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- *StartCooldown*や*Disable*によるクールダウンには適用されない。値は`0.0`から`5.0`の範囲に収められる。
