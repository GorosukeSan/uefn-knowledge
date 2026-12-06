# nitro_hoop_device.DisallowCooldown

> 要約: 使用後にデバイスがクールダウン状態に入らないようにする。`AllowCooldown`を呼ぶまで、作動させてもクールダウンは始まらない。すでにクールダウン中なら、それを終わらせてデバイスを再び有効にする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Prevent the device from entering the cooldown state after use. Until `AllowCooldown` is called, triggering the device will not begin cooldown.
# If the device is currently in the cooldown state, this ends the cooldown state and re-enables the device.
DisallowCooldown<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
