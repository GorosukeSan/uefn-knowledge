# quest_participant_info
> 要約: 参加のしかたを表す3つのスイッチです。進める人か、見る人か、報酬を受け取る人かを、参加ごとに決めます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
普通に参加させるなら`quest_participant_info{}`のままで大丈夫です。3つとも最初から`true`です。

観戦者として加えたい、途中参加の人には報酬を渡さない、といったときに変えます。

## 使い方
報酬を受け取らない参加者として加えます。3つの値は作るときに直接書けないので、作ってから`Set`の関数で変えます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }

JoinWithoutReward(Quest:quest, Participant:quest_participant)<transacts>:void =
    Info := quest_participant_info{}
    Info.SetReceive(false)
    Joined := Quest.Join(Participant, Info)
    if (Joined.GetError[]):
        Print("Could not join")
```

## 動きと注意点
参加したあとでも、`quest_membership`の`Info`に対して同じ関数を呼べば変えられます（v44.00）。

`Contribute`を`false`にしても、`SetProgress`のような関数を呼ぶこと自体は止まりません。その人の行動で進めるかどうかは、呼ぶ前に`Info.Contribute?`で確かめます。

## 宣言
```verse
# Describes how a participant relates to a quest.
quest_participant_info<native><public> := class<castable>(member_info_interface):
    # Sets `Contribute`, enrolling or withdrawing this participant's contribution on the quest that holds this info.
    SetContribute<final><native><public>(InContribute:logic)<transacts>:void

    # Sets `Observe`, enrolling or withdrawing this participant as an observer of the quest that holds this info.
    SetObserve<final><native><public>(InObserve:logic)<transacts>:void

    # Sets `Receive`, enrolling or withdrawing this participant as a reward recipient of the quest that holds this info.
    SetReceive<final><public>(InReceive:logic)<transacts>:void = external {}

    # Whether this participant may make progress on the quest; `true` by default.
    # Write it with `SetContribute`.
    var<private> Contribute<native><public>:logic = external {}

    # Whether this participant may observe quest state; `true` by default.
    # Write it with `SetObserve`.
    var<private> Observe<native><public>:logic = external {}

    # Whether this participant may receive rewards; `true` by default.
    # Write it with `SetReceive`.
    var<private> Receive<native><public>:logic = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Contribute` | `logic` | クエストを進める人か。最初は`true`。 |
| `Observe` | `logic` | クエストの様子を見る人か。最初は`true`。 |
| `Receive` | `logic` | 報酬を受け取る人か。最初は`true`。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetContribute` | `Contribute`を変える。 |
| `SetObserve` | `Observe`を変える。 |
| `SetReceive` | `Receive`を変える。 |

## 関連
- [quest](../quest/README.md)
- [quest_membership](../quest_membership/README.md)
- [quest_participant](../quest_participant/README.md)
