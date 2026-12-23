# nitro_hoop_device.StartCooldown

> 要約: `Seconds`秒間クールダウン状態に入る。すでにクールダウン中なら、`Seconds`秒後に再び有効にする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Enter the cooldown state for `Seconds` seconds. If the device is already in the cooldown state, re-enable it after `Seconds` seconds.
# `Seconds` is clamped to a minimum of `1.0`.
StartCooldown<public>(Seconds:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- `Seconds`は最小`1.0`に収められる。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

startcooldown_example := class(creative_device):
    @editable
    Device:nitro_hoop_device = nitro_hoop_device{}

    OnBegin<override>()<suspends>:void =
        # 5 秒間クールダウンに入れる。
        Device.StartCooldown(5.0)
```
