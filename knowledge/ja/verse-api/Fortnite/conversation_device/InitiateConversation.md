# conversation_device.InitiateConversation

> 要約: `Agent` との割り当て済みの会話を開始する。デバイスや `agent` が会話できない状態なら開始されない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Begins the assigned conversation with the `agent`.
# The conversation will not start if the device or the `agent` are otherwise incapable of having a conversation.
InitiateConversation<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
