# has_text_member_info

> 要約: [text_channel](../text_channel/README.md)のメンバー1人ずつに、書き込めるかどうかと、文字の見た目を決めるためのインターフェースです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Chat`

## 使いどころ
`text_channel`は、このインターフェースを継承したクラスをメンバー情報に使います。自分のクラスを1つ作り、`CanSend`と`MessageStyle`をオーバーライドします。点数や役割など、自分のフィールドを足してもかまいません。

## 使い方
討論会のように、発言できる人を途中で入れ替える例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

debate_member<public> := class(has_text_member_info):
    var CanSend<override>:logic = true
    var MessageStyle<override>:?text_message_style = false

# 書けるかどうかを切り替える。もう部屋にいない人には何もしない
SetCanSend<public>(Room:agent_group(debate_member), Member:agent, NewCanSend:logic):void =
    if (Current := Room.GetMemberMap()[Member]):
        NewInfo := debate_member:
            CanSend := NewCanSend
            # 色や見出しは今の物を引き継ぐ
            MessageStyle := Current.MessageStyle
        Room.AddMember(Member, NewInfo)
```

変えるときは、新しい情報を作って`AddMember`し直します。`set`で中の値を書き換えるだけでは、チャットに反映されません。もうメンバーになっている人なら、人数は増えずに情報だけが置き換わります。置き換えると前の情報は残らないので、引き継ぎたい値は自分で写します。

全員が読むだけの部屋にするなら、`CanSend`の初期値を`false`にしたクラスを作り、話す人だけ`true`で足します。

## 動きと注意点
`CanSend`が`false`の人も、部屋のメンバーと発言は見られます。その人が島の標準のチャットに書くのは止められません。

`MessageStyle`が`false`なら、チャンネルに設定した見た目になります。[text_message_style](../text_message_style/README.md)を入れると、その人だけ別の色と見出しになります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4240}
# Used to specify permissions and other settings for a `text_channel`.
has_text_member_info<native><public> := interface(member_info_interface):
    # Determines if the participant can send text messages to the channel.
    # If false, the participant can still see users and messages in the text chat widget.
    var CanSend<public>:logic = external {}

    # The text styling for this participant in the channel.
    # If false, `MessageStyle` as defined by the channel is used.
    var MessageStyle<public>:?text_message_style = external {}
```

- `@available {MinUploadedAtFNVersion := 4240}`（v42.40 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CanSend` | `logic` | 書き込めるかどうか。 |
| `MessageStyle` | `?text_message_style` | この人だけの見た目。`false`ならチャンネルの見た目を使う。 |

## 関連
- [has_voice_member_info](../has_voice_member_info/README.md)
- [agent_group](../agent_group/README.md)
