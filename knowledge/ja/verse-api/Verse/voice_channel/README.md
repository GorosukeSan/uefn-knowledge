# voice_channel
> 要約: 決めたメンバーだけで声が届く、ボイスチャットの部屋です。誰が話しているかもVerseから分かります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Chat`

## 使い方
無線機の例です。話している人の頭上に印を出すきっかけを、イベントで受け取ります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Chat }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

radio_member := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

RadioName<localizes>:message = "無線"

radio_component<public> := class<final_super>(component):
    Listeners:agent_group(radio_member) = agent_group(radio_member){}
    var ActiveChannel:?voice_channel(radio_member) = false
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Channel := voice_channel(radio_member):
            Name := RadioName
            Group := Listeners
        Added := Entity.AddChatChannel(Channel)
        if (Added.GetSuccess[]):
            set ActiveChannel = option{Channel}
            set Subscriptions = array:
                Channel.BeginBroadcastEvent().Subscribe(OnSpeakBegin)
                Channel.EndBroadcastEvent().Subscribe(OnSpeakEnd)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        if (Channel := ActiveChannel?):
            Removed := Entity.RemoveChatChannel(Channel)
            if (Removed.GetError[]):
                Print("チャンネルの登録を外せなかった")
        set ActiveChannel = false
        (super:)OnEndSimulation()

    PickUp<public>(Agent:agent):void =
        Listeners.AddMember(Agent, radio_member{})

    PutDown<public>(Agent:agent):void =
        Listeners.RemoveMember(Agent)

    OnSpeakBegin(Agent:agent):void =
        Print("話し始めた")

    OnSpeakEnd(Agent:agent):void =
        Print("話し終えた")
```

登録のしかたと、メンバーの足し方・外し方は[text_channel](../text_channel/README.md)と同じです。

## 動きと注意点
### 聞くだけの人
メンバー情報の`CanBroadcast`を`false`にすると、聞けるけれど話せない人になります。司会者だけが話せる場面に使えます。変えた瞬間に`CanBroadcastChangeEvent()`が届き、その人と新しい値が分かります（v44.00）。

### 話しているかの判定
`IsMemberSpeaking[Agent]`は、メンバーでない場合も、メンバーだけれど黙っている場合も失敗します。「抜けた」のか「黙っている」のかを分けたいときは、グループの`GetMemberMap()`も調べます。

イベントを返すのは関数なので、`BeginBroadcastEvent()`と`()`を付けてから`Subscribe`します。

### 人数と制限
80人までです。保護者設定や本人の設定でボイスチャットを切っている人には、メンバーにしても聞こえません。ゲームの進行に必要な情報は、声だけに頼らず画面にも出してください。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# A `voice_channel` defines a group of agents who can communicate via voice chat.
# An agent can be a member of more than one `voice_channel`.Voice channels can accommodate 80 members of the channel's `Group`. Agents beyond this limit are not included in the chat.A chat participant in a `voice_channel` may be restricted from voice chat based on parental controls and/or user settings.
voice_channel<native><public>(member_info:subtype(has_voice_member_info)) := class<final>(chat_channel(member_info)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Chat/voice_channel:)Chat_voice_channel_Variance_Inherited<private>():tuple(member_info) = external {}

    (/Verse.org/Chat/voice_channel:)Chat_voice_channel_Variance<private>(:member_info, :member_info, :member_info):tuple() = external {}

    # Allows users to communicate on the channel.
    Enable<override><native>():void

    # Disables users from communicating on the channel.
    Disable<override><native>():void

    # Returns if any user can communicate on the channel.
    IsEnabled<override><native>()<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4220}
    # Checks to see if a given member is speaking on the `voice_channel`.
    # Fails if the agent is not a member of the channel, or is not currently speaking.
    IsMemberSpeaking<native><public>(Agent:agent)<decides><reads>:void

    @available {MinUploadedAtFNVersion := 4220}
    # Signalled when a member of this channel starts speaking on it.
    # Returns a subscribable with a payload of the speaking `agent`.
    BeginBroadcastEvent<public>():listenable(agent) = external {}

    @available {MinUploadedAtFNVersion := 4220}
    # Signalled when a member of this channel stops speaking on it.
    # Returns a subscribable with a payload of the `agent` that stopped speaking.
    EndBroadcastEvent<public>():listenable(agent) = external {}

    @available {MinUploadedAtFNVersion := 4220}
    # Signalled when a member's `CanBroadcast` changes while they hold one of the channel's slots.
    # Returns a subscribable with a payload of the member and their new `CanBroadcast` value.
    CanBroadcastChangeEvent<public>():listenable(tuple(agent, logic)) = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | 説明 |
| --- | --- |
| `BeginBroadcastEvent` | メンバーが話し始めたときに届くイベントを返す。 |
| `EndBroadcastEvent` | メンバーが話し終えたときに届くイベントを返す。 |
| `CanBroadcastChangeEvent` | 話せるかどうかが変わったときに届くイベントを返す。 |
| `IsMemberSpeaking` | そのメンバーが今話していれば成功する。 |
| `Enable` | 話せるようにする。 |
| `Disable` | メンバーを残したまま、誰も話せなくする。 |
| `IsEnabled` | 止めていなければ成功する。デフォルトは有効。 |
| `Chat_voice_channel_Variance`、`Chat_voice_channel_Variance_Inherited` | エンジンの内部用。呼べない。 |

## 関連
- [チャットのチャンネル](../../../uefn/04_Gameplay_Platform/ChatChannels.md)
