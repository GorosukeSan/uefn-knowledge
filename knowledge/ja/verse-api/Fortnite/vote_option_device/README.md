# vote_option_device

> 要約: 投票の選択肢1つ分です。票を受け取り、数え、勝ったことを知らせます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
[vote_group_device](../vote_group_device/README.md)とセットで使い、選べる物の数だけ置いて、「投票グループ」（*Voting Group*）にグループと同じ名前を入れます。始め方と締め切り方、引き分けの扱いはグループのページにまとめています。

## 使い方
`CastVote`は失敗することがある関数なので、`if`や`logic{}`の中で呼びます。次の例は、選択肢の前のボタンで投票を受け付け、今の票数を看板に出します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

vote_booth_device := class(creative_device):

    @editable
    VoteButton:button_device = button_device{}

    @editable
    Option:vote_option_device = vote_option_device{}

    @editable
    Board:billboard_device = billboard_device{}

    CountText<localizes>(Count:int):message = "{Count} 票"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            VoteButton.InteractedWithEvent.Subscribe(OnPressed)
            Option.CastVoteEvent.Subscribe(OnVoted)
        ShowCount()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        Accepted := logic{Option.CastVote[Agent]}
        if (not Accepted?):
            Print("投票できませんでした")

    OnVoted(Voter:agent):void =
        ShowCount()

    ShowCount():void =
        Board.SetText(CountText(Option.GetVoteCount()))
        Board.UpdateDisplay()
```

`if (not Option.CastVote[Agent])`とは書かないでください。`not`の中で起きた変更は、成功してもロールバックされるので、入れたはずの票が残りません。失敗したときだけ何かをしたい場合は、例のように結果を先に受け取ってから調べます。

看板はボタンの処理ではなく`CastVoteEvent`で書き換えています。UIなど別の所から投票しても、同じように表示が変わります。

`CastVote`が失敗するのは、投票が始まっていないときか、その人の票が残っていないときです。「もう投票しました」と出したいときは、失敗した側で`HasAgentVoted`を調べると、この選択肢に入れた人かどうかを見分けられます。

`GetVoteGroup`は、同じ名前のグループが無いと中身の無い`option`を返します。投票が一度も通らないときは、これでつながりを確かめられます。

## 宣言
```verse
vote_option_device<public> := class(vote_option_interface, creative_device_base):
    CastVote<override>(Agent:agent)<transacts><decides>:void = external {}

    GetVoteCount<override>():int = external {}

    GetVoteGroup<override>():?vote_group_device = external {}

    HasAgentVoted<override>(Agent:agent)<transacts><decides>:void = external {}

    CastVoteEvent<override>:listenable(agent) = external {}

    WinVoteEvent<override>:listenable(?agent) = external {}

    GetOptionDescription<override>():message = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CastVoteEvent` | `listenable(agent)` | この選択肢に票が入ったときに届く。投票した人を渡す。 |
| `WinVoteEvent` | `listenable(?agent)` | この選択肢が勝ったときに届く。渡されるのは`?agent`で、いない場合もある。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `CastVote` | その人の票を入れる。始まっていないか、票が残っていなければ失敗する。 |
| `HasAgentVoted` | その人がこの選択肢に投票していれば成功する。 |
| `GetVoteCount` | この選択肢の票の数を返す。 |
| `GetVoteGroup` | 属しているグループを返す。無ければ空。 |
| `GetOptionDescription` | 選択肢として見せる文を返す。 |

## 関連
- [投票を始める・締め切るvote_group_device](../vote_group_device/README.md)
- [vote_option_interface](../vote_option_interface/README.md)
