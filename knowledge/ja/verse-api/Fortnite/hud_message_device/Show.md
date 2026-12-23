# hud_message_device.Show

> 要約: HUD メッセージを出す（Message を渡すとその文で出す）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Shows the currently set HUD *Message* on `Agent`s screen. Will replace any previously active message.
# Use this when the device is setup to target specific `agent`s.
Show<public>(Agent:agent):void = external {}

# Shows the currently set *Message* HUD message on screen. Will replace any previously active message.
Show<public>():void = external {}

# Displays a Custom message to a specific *Agent* that you define.Setting *DisplayTime* to `0.0` will display the HUD message persistently.If not defined, or less than `0.0` the message will show for the time set on the device.
Show<public>(Agent:agent, Message:message, ?DisplayTime:float = external {}):void = external {}

# Displays a Custom message that you define for all PlayersSetting *DisplayTime* to `0.0` will display the HUD message persistently.If not defined, or less than `0.0` the message will show for the time set on the device.
Show<public>(Message:message, ?DisplayTime:float = external {}):void = external {}
```

- オーバーロード: 4 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `SetDisplayTime(2) → Show(文, 1 秒) → Hide → ClearAllMessages` → `displayTime=2.000000 (Show/Hide/Clear no error)`
- 片側だけ確認（v44.00 実機）: `SetText → Show(プレイヤー) → 0.5 秒 → Hide → ClearAllMessages` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# HUD メッセージを出す（Message を渡すとその文で出す）。
show_example := class(creative_device):
    @editable
    Target:hud_message_device = hud_message_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Show(Agent)
```
