# down_but_not_out_device.Revive

> 要約: `Agent` が「ダウン状態（down but not out）」なら健康な状態に戻す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the `Agent` to the `healthy` player state if they are in the `down but not out` player state.
Revive<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent` が「ダウン状態（down but not out）」なら健康な状態に戻す。
revive_example := class(creative_device):
    @editable
    Target:down_but_not_out_device = down_but_not_out_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Revive(Agent)
```
