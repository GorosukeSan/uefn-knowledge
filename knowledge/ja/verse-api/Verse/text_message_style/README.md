# text_message_style

> 要約: [text_channel](../text_channel/README.md)に書かれた発言の、文字の色と、名前の後ろに付く見出しをまとめた設定です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Chat`

## 使いどころ
チームの色を付けたり、「リーダー」「観戦中」のような立場を名前の横に出したりするときに使います。入れる場所は2つです。

- 部屋の全員に使う見た目は、チャンネルの`MessageStyle`
- 1人だけ変える見た目は、メンバー情報（[has_text_member_info](../has_text_member_info/README.md)）の`MessageStyle`。こちらが優先される

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Chat }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

team_text_member<public> := class(has_text_member_info):
    var CanSend<override>:logic = true
    var MessageStyle<override>:?text_message_style = false

TeamTag<localizes>:message = "青チーム"
LeaderTag<localizes>:message = "リーダー"

# 部屋の全員に使う見た目
SetTeamStyle<public>(Channel:text_channel(team_text_member)):void =
    set Channel.MessageStyle = text_message_style:
        TextColor := NamedColors.DodgerBlue
        ContextMessage := option{TeamTag}

# リーダーだけ別の見た目にする。部屋にいない人には何もしない
MarkLeader<public>(Team:agent_group(team_text_member), Leader:agent):void =
    if (Current := Team.GetMemberMap()[Leader]):
        LeaderStyle := text_message_style:
            TextColor := NamedColors.Gold
            ContextMessage := option{LeaderTag}
        NewInfo := team_text_member:
            CanSend := Current.CanSend
            MessageStyle := option{LeaderStyle}
        Team.AddMember(Leader, NewInfo)
```

チャットには「名前 [青チーム]: こんにちは」のように出ます。角かっこは自動で付くので、`ContextMessage`には中の文字だけを入れます。

リーダーを交代するときは、前のリーダーの`MessageStyle`を`false`にして`AddMember`し直すと、チームの見た目に戻ります。

## 動きと注意点
効くのは、変えた後に書かれた発言だけです。すでに出ている発言の色は変わりません。

何も渡さずに作ると、文字は明るい灰色で、見出しは付きません（v44.00）。

中のフィールドは後から変えられません。色だけを変えたいときも、新しい`text_message_style`を作って入れ替えます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4240}
# Defines text message styling for text messages in a `text_channel`.
# Only affects new messages.
text_message_style<native><public> := class<concrete>:
    # The text color of messages sent to the chat feed.
    TextColor<native><public>:color = external {}

    # A message printed after a user's name in the chat feed.
    # This message is always wrapped in square brackets "[]".
    # If false, no extra message is added to the message.
    # For example, in the message "Jonesy [Tilted Towers]: gg", the text "Tilted Towers" would be the message provided here.
    ContextMessage<native><public>:?message = external {}
```

- `@available {MinUploadedAtFNVersion := 4240}`（v42.40 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TextColor` | `color` | 発言の文字の色。 |
| `ContextMessage` | `?message` | 名前の後ろに`[ ]`付きで出す見出し。`false`なら出さない。 |

## 関連
- [チャットのチャンネル](../../../uefn/04_Gameplay_Platform/ChatChannels.md)
