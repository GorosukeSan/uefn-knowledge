# conversation_device.InitiateConversation

> 要約: `Agent` との割り当て済みの会話を開始する。デバイスや `agent` が会話できない状態なら開始されない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Begins the assigned conversation with the `agent`.
# The conversation will not start if the device or the `agent` are otherwise incapable of having a conversation.
InitiateConversation<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent` との割り当て済みの会話を開始する。デバイスや `agent` が会話できない状態なら開始されない。
initiateconversation_example := class(creative_device):
    @editable
    Target:conversation_device = conversation_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.InitiateConversation(Agent)
```
