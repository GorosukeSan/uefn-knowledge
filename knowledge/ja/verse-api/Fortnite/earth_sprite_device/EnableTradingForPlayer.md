# earth_sprite_device.EnableTradingForPlayer

> 要約: `Agent` がトレードできるようにし、このスプライトでのトレード回数をリセットする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Allows a `agent` to trade, and will reset the `agent`'s trade count for this Sprite.
EnableTradingForPlayer<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent` がトレードできるようにし、このスプライトでのトレード回数をリセットする。
enabletradingforplayer_example := class(creative_device):
    @editable
    Target:earth_sprite_device = earth_sprite_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.EnableTradingForPlayer(Agent)
```
