# hud_message_device.SetText

> 要約: HUDメッセージが起動されたときに表示する*Message*を`message`で設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Message* to be displayed when the HUD message is activated. `Text` is clamped to 150 characters.
SetText<public>(Text:message):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetText → Show(プレイヤー) → 0.5 秒 → Hide → ClearAllMessages` → `no error`
<!-- CHK:BEGIN -->

## 注意点
- `Text`は150文字に切り詰められる。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

ExampleText<localizes>:message = "ラウンド開始"

# HUDメッセージが起動されたときに表示する*Message*を`message`で設定する。
settext_example := class(creative_device):
    @editable
    Target:hud_message_device = hud_message_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetText(ExampleText)
```
