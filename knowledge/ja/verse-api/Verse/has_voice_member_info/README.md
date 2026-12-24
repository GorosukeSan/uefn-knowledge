# has_voice_member_info

> 要約: [voice_channel](../voice_channel/README.md)のメンバー1人ずつに、話せるかどうかを決めるためのインターフェースです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Chat`

## 使いどころ
`voice_channel`は、このインターフェースを継承したクラスをメンバー情報に使います。自分のクラスを1つ作り、`CanBroadcast`をオーバーライドします。全員が話せる部屋なら、`true`にしておくだけで済みます。

## 使い方
マイクを1本だけ回すトークショーの例です。話せるのは、いつも1人だけです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

# 入った直後は聞くだけ
stage_member<public> := class(has_voice_member_info):
    var CanBroadcast<override>:logic = false

# Speaker だけを話せるようにする。部屋にいない人なら失敗して、今の話し手はそのまま
PassMic<public>(Stage:agent_group(stage_member), Speaker:agent)<transacts><decides>:void =
    Members := Stage.GetMemberMap()
    Members[Speaker]
    for (Member -> Info : Members):
        set Info.CanBroadcast = logic{Member = Speaker}
```

呼ぶ側は`if (PassMic[Stage, Guest])`のように受けます。話し手が部屋を抜けると、話せる人はいなくなります。抜けたときに、残った人のだれかへもう一度`PassMic`を呼びます。

## 動きと注意点
`CanBroadcast`は、`set`で変えるとそのまま効きます。変えたときには、チャンネルの`CanBroadcastChangeEvent()`に本人と新しい値が届きます（v44.00）。「マイクが回ってきた」という表示は、これをサブスクライブして出せます。

`false`の人も、ほかの人の声は聞こえます。聞こえないようにしたいときは、`RemoveMember`で部屋から外します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Used to specify permissions and other settings for a voice_channel.
has_voice_member_info<native><public> := interface(member_info_interface):
    # Determines if the participant can send voice messages to the channel.
    # If false, the participant can still hear those who are broadcasting and see users in the social overlay panel.
    var CanBroadcast<public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CanBroadcast` | `logic` | 話せるかどうか。 |

## 関連
- [has_text_member_info](../has_text_member_info/README.md)
- [agent_group](../agent_group/README.md)
