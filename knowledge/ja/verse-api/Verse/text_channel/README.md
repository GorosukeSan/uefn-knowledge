# text_channel

> 要約: テキストチャットで会話できるエージェントのグループを定義するチャンネル（`chat_channel` を継承）。システムメッセージの色とメッセージスタイルを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Chat`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SystemMessageColor` | `var SystemMessageColor<public>:color = external {}` | The color of system and platform messages sent to the chat feed. For example, when a user starts writing to a chat channel, a system message tells them so, "Now |
| `MessageStyle` | `var MessageStyle<public>:text_message_style = external {}` | Message color and name presentation for the channel. A member carrying their own `MessageStyle` overrides this one. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Chat_text_channel_Variance_Inherited](Chat_text_channel_Variance_Inherited.md) |  |
| [Chat_text_channel_Variance](Chat_text_channel_Variance.md) |  |
| [Enable](Enable.md) | Allows users to communicate on the channel. |
| [Disable](Disable.md) | Disables users from communicating on the channel. |
| [IsEnabled](IsEnabled.md) | Returns if any user can communicate on the channel. |

## 例
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

using { /Verse.org/Colors }

chat_info := class(has_text_member_info):
    var CanSend<override>:logic = true
    var MessageStyle<override>:?text_message_style = false

RoomName<localizes>:message = "Room"

MakeRoom(G:agent_group(chat_info)):text_channel(chat_info) =
    text_channel(chat_info){
        Name := RoomName,
        Group := G,
        SystemMessageColor := NamedColors.Orange,
        MessageStyle := text_message_style{TextColor := NamedColors.White, ContextMessage := false}}
```
