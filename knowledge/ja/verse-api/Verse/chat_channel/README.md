# chat_channel

> 要約: テキストとボイスのチャンネルに共通する親のクラスです。どちらの部屋でも同じように止めたり、再開したりする関数を書くときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Chat`

## 使いどころ
この型は自分で作ることも継承することもできません。部屋を作るときは[text_channel](../text_channel/README.md)か[voice_channel](../voice_channel/README.md)を使います。`chat_channel`は、できた部屋の種類を問わずに受け取る引数や配列の型です。

`AddChatChannel`と`RemoveChatChannel`もこの型で受け取るので、テキストとボイスのどちらも同じ関数で登録できます。

## 使い方
カットシーンの間だけ、渡した部屋の会話を全部止める関数です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

# Seconds 秒だけ会話を止める。途中で打ち切られても、必ず元に戻す
HoldTalk<public>(Channels:[]chat_channel(member_info_interface), Seconds:float)<suspends>:void =
    # もともと止まっていた部屋は、勝手に開けないように外しておく
    Paused := for (Channel : Channels, Channel.IsEnabled[]):
        Channel
    for (Channel : Paused):
        Channel.Disable()
    defer:
        for (Channel : Paused):
            Channel.Enable()
    Sleep(Seconds)
```

`HoldTalk(array{TextRoom, VoiceRoom}, 8.0)`のように、テキストとボイスを混ぜて渡せます。型の引数を`member_info_interface`にしておくと、メンバー情報のクラスが違う部屋も並べられます。

同じ部屋に、時間が重なるように2回呼ぶと、先に呼んだ分が終わった所で会話が再開します。後の呼び出しは、もう止まっている部屋を外すためです。続けて止めたいときは、1回の呼び出しにまとめます。

## 動きと注意点
作った直後のチャンネルは有効です。`Disable`してもメンバーは名簿に残るので、`Enable`だけで元の会話に戻れます。

`chat_channel`型の変数から`Disable`しても、`voice_channel`型の変数から見た`IsEnabled[]`は失敗に変わります（v44.00）。どちらの型で持っていても、同じ部屋です。

止まるのは、渡したチャンネルだけです。島の標準のチャットには影響しません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
chat_channel<native><public>(member_info:subtype(member_info_interface)) := class<unique><abstract><internal>(enableable):
    (/Verse.org/Chat/chat_channel:)Chat_chat_channel_Variance<private>():tuple(member_info) = external {}

    Name<public>:message

    @available {MinUploadedAtFNVersion := 4000}
    Group<public>:agent_group_interface(member_info)

    Enable<override>():void = external {}

    Disable<override>():void = external {}

    IsEnabled<override>()<transacts><decides>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Name` | `message` | 部屋の名前。作るときに渡す。 |
| `Group` | `agent_group_interface(member_info)` | 部屋のメンバー。ここからは読むだけで、出し入れは元の`agent_group`で行う。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 会話できるようにする。 |
| `Disable` | メンバーを残したまま、会話を止める。 |
| `IsEnabled` | 止めていなければ成功する。`[]`で呼ぶ。 |

## 関連
- [agent_group_interface](../agent_group_interface/README.md)
- [チャットのチャンネル](../../../uefn/04_Gameplay_Platform/ChatChannels.md)
