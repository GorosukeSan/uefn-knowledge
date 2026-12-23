# sentry_device.Target

> 要約: セントリーに `Agent` を標的にさせる。セントリーと同じチームのエージェントは標的にしない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the sentry to target `Agent`. The sentry will not target agents on the same team as the sentry.
Target<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

target_example := class(creative_device):
    @editable
    Device:sentry_device = sentry_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人を標的にさせる。
        Device.Target(Agent)
```
