# end_game_device.Activate

> 要約: ラウンド／ゲームを終了する。*Activating Team* が有効な場合は `Agent` のチームで終了するか判定する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Ends the round/game. Uses `Agent`'s team to determine if the round/game ends when *Activating Team* is enabled.
Activate<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ラウンド／ゲームを終了する。
activate_example := class(creative_device):
    @editable
    Target:end_game_device = end_game_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Activate(Agent)
```
