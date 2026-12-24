# text_channel
> 要約: 決めたメンバーだけで話せる、テキストチャットの部屋です。チームや観戦者だけの会話を作れます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Chat`

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Chat }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

spectator_text_member := class(has_text_member_info):
    var CanSend<override>:logic = true
    var MessageStyle<override>:?text_message_style = false

SpectatorRoomName<localizes>:message = "観戦席"

spectator_chat_component<public> := class<final_super>(component):
    Spectators:agent_group(spectator_text_member) = agent_group(spectator_text_member){}
    var ActiveChannel:?text_channel(spectator_text_member) = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Channel := text_channel(spectator_text_member):
            Name := SpectatorRoomName
            Group := Spectators
        Added := Entity.AddChatChannel(Channel)
        if (Added.GetSuccess[]):
            set ActiveChannel = option{Channel}
        else:
            Print("チャンネルを登録できなかった")

    OnEndSimulation<override>():void =
        if (Channel := ActiveChannel?):
            Removed := Entity.RemoveChatChannel(Channel)
            if (Removed.GetError[]):
                Print("チャンネルの登録を外せなかった")
        set ActiveChannel = false
        (super:)OnEndSimulation()

    Join<public>(Agent:agent):void =
        Spectators.AddMember(Agent, spectator_text_member{})

    Leave<public>(Agent:agent):void =
        Spectators.RemoveMember(Agent)
```

動かすには3つがそろう必要があります。メンバーの集まり（[agent_group](../agent_group/README.md)）、`AddChatChannel`での登録、そしてメンバーの追加です。作っただけのチャンネルには、誰も書けません。部屋を閉じるときは、`RemoveChatChannel`で登録を外します。

## 動きと注意点
### 書けない人を作る
メンバー情報の`CanSend`を`false`にすると、読むだけの人になります。脱落した人を「見るだけ」にするなら、その人を`CanSend := false`の情報で`AddMember`し直します。全員をしばらく黙らせるのは`Disable`です。メンバーはそのまま残ります。

ただし、止められるのはこのチャンネルだけです。島の標準のチャットには書けるので、完全に発言を止める用途には向きません。

### 届かないとき
アイランド設定の*Text Chat Scope*が*None*だと、島のテキストチャット全体が使えません。*Team*なら、同じチャンネルでも別の島チームの人には見えません。保護者設定や本人の設定でチャットを切っている人にも届きません。

人数は100人までです。送られた文章をVerseで読む関数は、v44.10のdigestにはありません。合言葉の入力のような仕組みは作れないので、ボタンなどで代えます。

色や見出しは`MessageStyle`で変えられ、メンバー側に設定があればそちらが優先されます（[作り方の全体](../../../uefn/04_Gameplay_Platform/ChatChannels.md)）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4240}
# A `text_channel` defines a group of agents who can communicate via text chat.
# An agent can be a member of more than one `text_channel`.
# Text channels can accommodate 100 members of the channel's `Group`. Agents beyond this limit are not included in the chat.
# A chat participant in a `text_channel` may be restricted from text chat based on parental controls and/or user settings.
text_channel<native><public>(member_info:subtype(has_text_member_info)) := class<final>(chat_channel(member_info)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Chat/text_channel:)Chat_text_channel_Variance_Inherited<private>():tuple(member_info) = external {}

    (/Verse.org/Chat/text_channel:)Chat_text_channel_Variance<private>(:member_info, :member_info, :member_info):tuple() = external {}

    # The color of system and platform messages sent to the chat feed.
    # For example, when a user starts writing to a chat channel, a system message tells them so, "Now chatting in Team Red."
    var SystemMessageColor<public>:color = external {}

    # Message color and name presentation for the channel.
    # A member carrying their own `MessageStyle` overrides this one.
    var MessageStyle<public>:text_message_style = external {}

    # Allows users to communicate on the channel.
    Enable<override><native>():void

    # Disables users from communicating on the channel.
    Disable<override><native>():void

    # Returns if any user can communicate on the channel.
    IsEnabled<override><native>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4240}`（v42.40 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SystemMessageColor` | `color` | 「ここで話しています」などの、システムの案内の色。 |
| `MessageStyle` | `text_message_style` | 発言の色と、名前の後ろに出す見出し。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 書けるようにする。 |
| `Disable` | メンバーを残したまま、誰も書けなくする。 |
| `IsEnabled` | 止めていなければ成功する。デフォルトは有効。 |
| `Chat_text_channel_Variance`、`Chat_text_channel_Variance_Inherited` | エンジンの内部用。呼べない。 |

## 関連
- [チャットのチャンネル](../../../uefn/04_Gameplay_Platform/ChatChannels.md)
- [voice_channel](../voice_channel/README.md)
