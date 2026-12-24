# テキストチャット・ボイスチャットのチャンネルを Verse から作る

> 要約: 部屋やチームだけで話せるチャットを作りたいのに、チャンネルを作っただけでは何も届かない。そんなときの組み立て方と注意点を紹介します。
> 対象: UEFN v44.00

## 組み立て方

### 1. 組み立ての順番

次は、部屋のcomponentがチャンネルを1つ開いて、入った人を足し、抜けた人を外す例です（型チェック済み・v44.00）。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }

room_text_member := class(has_text_member_info):
    var CanSend<override>:logic = true
    var MessageStyle<override>:?text_message_style = false

room_chat_component<public> := class<final_super>(component):

    RoomName<localizes>:message = "Room"

    var Group:?agent_group(room_text_member) = false
    var Channel:?text_channel(room_text_member) = false
    var ChatHost:?entity = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        NewGroup := agent_group(room_text_member){}
        NewChannel := text_channel(room_text_member){Name := RoomName, Group := NewGroup}
        if (Simulation := Entity.GetSimulationEntity[]):
            Added := Simulation.AddChatChannel(NewChannel)
            if (Added.GetSuccess[]):
                NewChannel.Enable()
                set Group = option{NewGroup}
                set Channel = option{NewChannel}
                set ChatHost = option{Simulation}
            else:
                Print("AddChatChannel failed")

    # 部屋を閉じるときは、登録も外す
    OnEndSimulation<override>():void =
        if (Host := ChatHost?, RoomChannel := Channel?):
            Removed := Host.RemoveChatChannel(RoomChannel)
            if (not Removed.GetSuccess[]):
                Print("RemoveChatChannel failed")
        set Group = false
        set Channel = false
        set ChatHost = false
        (super:)OnEndSimulation()

    Join<public>(Member:agent):void =
        if (RoomGroup := Group?):
            Added := RoomGroup.AddMember(Member, room_text_member{})
            if (not Added.GetSuccess[]):
                Print("AddMember failed")

    Leave<public>(Member:agent):void =
        if (RoomGroup := Group?):
            Removed := RoomGroup.RemoveMember(Member)
            if (not Removed.GetSuccess[]):
                Print("RemoveMember failed")
```

チャンネルは`/Verse.org/Chat`の`text_channel` / `voice_channel`です。作っただけでは働かず、メンバーの集まりの`agent_group`、`AddChatChannel`での登録、`Enable`がそろって動きます。メンバー情報は`has_text_member_info` / `has_voice_member_info`というinterfaceなので、実装したクラスを自分で作ります。

人数の上限は、テキストが100人、ボイスが80人です。`AddChatChannel`は、登録する時点でグループの人数が上限を超えていると失敗し、登録済みのときも失敗します。戻り値は`result`なので、結果を見ずにつながったとみなさず、失敗はログに出しましょう。

抜けるときは`Group.RemoveMember(Agent)`を呼びます。部屋を閉じるときは、`RemoveChatChannel`までやります。ちなみに、チャンネルの名前は`message`型なので、文字列は入れられません。

### 2. 発言の可否と見た目は、メンバーごとに変える

発言できるかどうかは、テキストが`CanSend`、ボイスが`CanBroadcast`です。falseでも、読んだり聞いたりすることはできます。

色と見出しは、`text_message_style`の`TextColor`と`ContextMessage`で指定します。`ContextMessage`は、名前の後ろに`[ ]`付きで表示されます。メンバーの`MessageStyle`はチャンネルの`MessageStyle`より優先され、変更は新しいメッセージからだけ効きます。

同じagentに`AddMember`をもう一度呼ぶと、メンバー情報が置き換わります。役割が変わったときや、`CanSend`を変えたいときは、この方法で反映してあげます。

### 3. 誰が話しているかを拾う

`voice_channel`の`BeginBroadcastEvent()` / `EndBroadcastEvent()`は、話し始めと話し終わりのagentを返します。発言可否の変化は`CanBroadcastChangeEvent()`、今話しているかは`IsMemberSpeaking[Agent]`で分かります。

話し始めと話し終わりを確かめるときは、2台目の端末も入れてください。

### 4. できないこと（v44.00時点のdigest）

送られたメッセージの文字列を、Verseから読むAPIはありません。そのため、合言葉やコマンドの入力には使えません。

### 5. 島の設定・範囲・後始末

先に、Island Settingsの`Text Chat Scope`を確認してください。

| 値 | Verseのチャンネル |
|---|---|
| `All` | 「誰が誰のメッセージを見るか」をチャンネルが決めます |
| `Team` | 同じチャンネルでも、同じ島チームでなければ見えません |
| `None` | 島のテキストチャット全体が止まり、使えません |

Verseのチャンネルは、パーティーチャット、ささやき、プレイヤーのプラットフォームやアカウントの設定を上書きできません。保護者設定でチャットが止められている人には、登録しても届きません。

また、`CanSend`をfalseにした人も、島の標準のGame Chatには書けます。`Disable`で止まるのもVerseのチャンネルだけです。完全に黙らせる用途には向きません。

参加し直したときと倒されたときは、新しいメンバー情報になります。リーダーの色のような個人のスタイルは、付け直してください。

一時停止と削除は別モノです。`Disable` / `Enable`は、メンバーを残したまま誰も送れなくするので、カットシーンやロビーに向いています。島のVerseチャンネルは、`GetTextChannels`で全部取れます。

`RemoveChatChannel`は登録を外す操作で、プレイヤーは島のデフォルトのGame Chatに戻ります。作り直す場合は、先にエージェントグループを空にしてから登録してください。空にしないと、新しいチャンネルが同じグループを使い、全員が元の部屋に戻ってしまいます。

途中参加にも気を付けます。脱落を拾うサブスクライブは、遅れて入った人にも付けてあげましょう。付けないと、脱落したのにチームのチャットに残ります。

## 関連
- [ConversationsAndPersonaNpc](ConversationsAndPersonaNpc.md)（AIのNPCと話すためのvoice_channel）
- 公式ドキュメント（2026-12-17時点）: [Text Channels](https://dev.epicgames.com/documentation/fortnite/text-channels)
