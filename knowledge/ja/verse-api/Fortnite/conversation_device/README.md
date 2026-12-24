# conversation_device

> 要約: Conversation Graph で作った会話を設定・開始するデバイス。`enableable` を実装し、割り当てた会話が起動する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to set and trigger conversations made via the Conversation Graph. The conversation triggered is assigned to the device.
conversation_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enables this device.
    # An enabled conversation device will listen for inputs and trigger conversations.
    Enable<override>():void = external {}

    # Disables this device.
    # A disabled conversation device will not listen for inputs and trigger conversations.
    Disable<override>():void = external {}

    # Check if the device is enabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Begins the assigned conversation with the `agent`.
    # The conversation will not start if the device or the `agent` are otherwise incapable of having a conversation.
    InitiateConversation<public>(Agent:agent):void = external {}

    # Check if an `agent` is in an active conversation.
    IsAgentInConversation<public>(Agent:agent)<transacts><decides>:void = external {}

    # Check if an `agent` can initiate a conversation.
    CanInitiateConversation<public>(Agent:agent)<transacts><decides>:void = external {}

    # Ends the assigned conversation with the `agent`.
    EndConversation<public>(Agent:agent):void = external {}

    # Ends all active conversations with this device.
    EndConversationForAll<public>():void = external {}

    # Show the conversation UI for an 'agent'. This will work with Box and Custom UI.
    ShowConversation<public>(Agent:agent):void = external {}

    # Hide the conversation UI for an 'agent'. Responses cannot be selected while the UI is hidden. This will work with Box and Custom UI.
    HideConversation<public>(Agent:agent):void = external {}

    # Signaled when a choice node tied to this event is selected by an `agent`.
    # Sends the `agent` that triggered the event, and `EventNumber` is the number specified in the Conversation Event node.
    OnConversationEvent<public>:listenable(tuple(agent, int)) = external {}

    # Signalled when a conversation has ended.
    EndEvent<public>:listenable(agent) = external {}

    # Signalled when a conversation has ended early by EndConversation or EndConversationForAll.
    CancelEvent<public>:listenable(agent) = external {}

    # Returns the count of currently-active conversations with this device.
    GetActiveConversationsCount<public>()<transacts>:int = external {}

    # The Speaker Name of the device. When the value is changed, active conversations are not updated.
    # The value of SpeakerName is the default value used when initiating a conversation.
    var SpeakerName<public>:message = external {}

    # Whether the device will show the Speaker when nearby.
    var ShowNameWhenNearby<public>:logic = external {}

    # whether the device will show the Indicator Bubble when nearby.
    var ShowIndicatorBubble<public>:logic = external {}

    # The range that the Indicator Bubble will be seen at. Clamps to range[0, 25].
    var IndicatorBubbleRange<public>:float = external {}

    # Whether the device will show conversation text in worldspace when using the Radial UI type.
    var ShowConversationTextInWorldSpace<public>:logic = external {}

    # Sets the number of conversations allowed at once with the device.
    # This will not make any conversations exit if there are more current conversations than allowed after this call.
    var AllowedConversationCount<public>:int = external {}

    # The constant rate that characters are revealed over the course of a second when a Speech node activates.
    # The exact characters in the respective speech node are revealed and do not combine into glyphs.
    # When the value is changed, active conversations are not updated. Works with the Box and Custom UI.
    # The value of CharactersPerSecond is the default value used when initiating a conversation.
    # CharactersPerSecond will be clamped between 0.25 and 100.0. If set to false all the characters will reveal instantly.
    var CharactersPerSecond<public>:?float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `OnConversationEvent` | `OnConversationEvent<public>:listenable(tuple(agent, int)) = external {}` | この event に結び付けた選択肢ノードが `agent` に選ばれたときに通知する。event を引き起こした `agent` を渡し、`EventNumber` は Conversation Event ノードで指定した番号である。 |
| `EndEvent` | `EndEvent<public>:listenable(agent) = external {}` | 会話が終了したときに通知する。 |
| `CancelEvent` | `CancelEvent<public>:listenable(agent) = external {}` | EndConversation または EndConversationForAll によって会話が途中で終了したときに通知する。 |
| `SpeakerName` | `var SpeakerName<public>:message = external {}` | device の話者名。値を変更しても、進行中の会話は更新されない。SpeakerName の値は、会話を開始するときに使う既定値である。 |
| `ShowNameWhenNearby` | `var ShowNameWhenNearby<public>:logic = external {}` | 近くにいるときに、この device が話者を表示するかどうか。 |
| `ShowIndicatorBubble` | `var ShowIndicatorBubble<public>:logic = external {}` | 近くにいるときに、この device が Indicator Bubble を表示するかどうか。 |
| `IndicatorBubbleRange` | `var IndicatorBubbleRange<public>:float = external {}` | Indicator Bubble が見える距離。range[0, 25] にクランプされる。 |
| `ShowConversationTextInWorldSpace` | `var ShowConversationTextInWorldSpace<public>:logic = external {}` | Radial UI タイプを使う場合に、この device が会話テキストをワールド空間に表示するかどうか。 |
| `AllowedConversationCount` | `var AllowedConversationCount<public>:int = external {}` | この device で同時に行える会話の数を設定する。この呼び出しの時点で進行中の会話が許可数より多くても、どの会話も終了しない。 |
| `CharactersPerSecond` | `var CharactersPerSecond<public>:?float = external {}` | Speech ノードが起動したときに、1 秒あたりに表示していく文字数（一定の速度）。該当する speech ノード内の文字はそのまま 1 文字ずつ表示され、合字にはまとまらない。値を変更しても、進行中の会話は更新されない。Box UI と Custom UI で使える。CharactersPerSecond の値は、会話を開始するときに使う既定値である。CharactersPerSecond は 0.25〜100.0 にクランプされる。false に設定すると、すべての文字が即座に表示される。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。有効の間は入力を待ち受け、会話を開始する。 |
| `Disable` | このデバイスを無効にする。無効の間は入力を待ち受けず、会話も開始しない。 |
| `IsEnabled` | 有効なら成功し、無効なら失敗する（`<decides>`）。 |
| `InitiateConversation` | `Agent` との割り当て済みの会話を開始する。デバイスや `agent` が会話できない状態なら開始されない。 |
| `IsAgentInConversation` | `Agent` が進行中の会話にいれば成功する（`<decides>`）。 |
| `CanInitiateConversation` | `Agent` が会話を開始できるか確認する。開始できなければ失敗する（`<decides>`）。 |
| `EndConversation` | `Agent` との割り当て済みの会話を終了する。 |
| `EndConversationForAll` | このデバイスでの進行中の会話をすべて終了する。 |
| `ShowConversation` | `agent` の会話UIを表示する。Box と Custom UI の両方で動作する。 |
| `HideConversation` | `agent` の会話UIを隠す。UIが隠れている間は応答を選べない。Box と Custom UI の両方で動作する。 |
| `GetActiveConversationsCount` | このデバイスで現在進行中の会話の数を返す。 |
