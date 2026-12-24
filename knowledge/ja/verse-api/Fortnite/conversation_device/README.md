# conversation_device

> 要約: 会話グラフで作った会話を始め、選ばれた選択肢をVerseで受け取るデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
依頼を受けるかどうかを選ばせる村人や、選択肢で進む物語に使います。話す内容と選択肢の分岐はコンテンツブラウザの会話グラフで作り、Verseは「選ばれた後に何が起きるか」を受け持ちます。選択肢が要らず、話しかけたことだけ分かればよいなら[character_device](../character_device/README.md)で足ります。

## 使い方
会話グラフの選択肢の先にConversation Eventノードを置き、番号を付けておきます。その番号が`OnConversationEvent`で届きます。次の例は、1番で依頼の品を渡し、2番で村の門を開けます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

quest_villager_device := class(creative_device):

    @editable
    Villager:conversation_device = conversation_device{}

    @editable
    QuestItem:item_granter_device = item_granter_device{}

    @editable
    VillageGate:barrier_device = barrier_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # 何人でも同時に話せるようにする
        set Villager.AllowedConversationCount = 16
        set Subscriptions = array{Villager.OnConversationEvent.Subscribe(OnChoice)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    # 番号は会話グラフの Conversation Event ノードと合わせる
    OnChoice(Agent:agent, EventNumber:int):void =
        case (EventNumber):
            1 => QuestItem.GrantItem(Agent)
            2 => VillageGate.Disable()
            _ => {}
```

グラフの作り方と、最初につまずきやすい所は[従来デバイスの動きのメモ](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)にあります。

### コードから話しかけさせる
`InitiateConversation(Agent)`を呼ぶと、インタラクトを待たずに会話が始まります。始められない状態の人には何も起きないので、始まらなかったときに別のことをしたい場合は、先に`CanInitiateConversation[Agent]`で調べます。

## 動きと注意点
- 同時に話せる人数は`AllowedConversationCount`で決まります。詳細パネルの「会話の上限数」（*Number of Conversations Allowed*）と同じ物で、デフォルトは1人です。例では16に上げています。下げても、始まっている会話は切れません。
- `EndEvent`は会話が終わったとき、`CancelEvent`は`EndConversation`などで途中で終わらせたときに届きます。
- 「会話のタイプ」（*Conversation Type*）のデフォルトは「放射状」（*Radial*）です。次の`HideConversation`と`CharactersPerSecond`は、「ボックス」（*Box*）か「カスタム」（*Custom*）のときだけ働きます。
- `HideConversation`は会話を終わらせず、画面だけを隠します。隠している間は選択肢を選べません。
- `CharactersPerSecond`は1秒に出る文字数で、0.25〜100です。`false`にすると、文がすぐにすべて出ます。
- `SpeakerName`や`CharactersPerSecond`を変えても、始まっている会話は変わりません。次の会話から使われます。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `OnConversationEvent` | `listenable(tuple(agent, int))` | Conversation Eventノードにつながった選択肢が選ばれたときに、人と番号を渡す。 |
| `EndEvent` | `listenable(agent)` | 会話が終わった人を渡す。 |
| `CancelEvent` | `listenable(agent)` | `EndConversation`か`EndConversationForAll`で途中で終わった人を渡す。 |
| `SpeakerName` | `message` | 話す人の名前。次に始まる会話から使われる。 |
| `ShowNameWhenNearby` | `logic` | 近づいたときに、話す人の名前を出すか。 |
| `ShowIndicatorBubble` | `logic` | 近づいたときに、話しかけられる印の吹き出しを出すか。 |
| `IndicatorBubbleRange` | `float` | 吹き出しが見える距離（0〜25）。 |
| `ShowConversationTextInWorldSpace` | `logic` | Radial UIのとき、会話の文をワールドの中に出すか。 |
| `AllowedConversationCount` | `int` | 同時に話せる人数。下げても、始まっている会話は切れない。 |
| `CharactersPerSecond` | `?float` | 1秒に出す文字の数（0.25〜100）。`false`ならすぐにすべて出す。Box UIとCustom UIで使える。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。話しかけられるようになる。 |
| `Disable` | 無効にする。会話が始まらなくなる。 |
| `IsEnabled` | 有効なら成功する。 |
| `InitiateConversation` | 渡した人との会話を始める。始められない状態なら何も起きない。 |
| `IsAgentInConversation` | 渡した人が会話中なら成功する。 |
| `CanInitiateConversation` | 渡した人が会話を始められるなら成功する。 |
| `EndConversation` | 渡した人との会話を終わらせる。 |
| `EndConversationForAll` | このデバイスの会話をすべて終わらせる。 |
| `ShowConversation` | 隠した会話の画面を出す。Box UIとCustom UIで使える。 |
| `HideConversation` | 会話の画面を隠す。隠している間は選べない。Box UIとCustom UIで使える。 |
| `GetActiveConversationsCount` | 今行われている会話の数を返す。 |
