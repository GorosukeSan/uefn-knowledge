# vote_option_interface

> 要約: 投票グループから選択肢をまとめて取り出したときの、1つ分の型です。票を入れる、数える、選択肢の文を読む、ができます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
[vote_group_device](../vote_group_device/README.md)の`GetVotingOptions`が、この型の配列を返します。選択肢を1つずつ`@editable`でつながなくても、グループを1つ渡すだけで全部の選択肢を扱えるので、投票の画面や集計の表示に向いています。

選択肢ごとに違うボタンや処理を割り当てるなら、[vote_option_device](../vote_option_device/README.md)を`@editable`で直接つなぐ方が簡単です。持っている関数とイベントは同じです。

## 使い方
投票が始まるたびに選択肢を集め、「選択肢の文: 票数」を看板に並べる例です。選択肢を増やしても、足すのは看板だけで済みます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

vote_board_device := class(creative_device):

    @editable
    VoteGroup:vote_group_device = vote_group_device{}

    # 選択肢の数だけ並べる
    @editable
    Boards:[]billboard_device = array{}

    LineText<localizes>(Name:message, Count:int):message = "{Name}: {Count}"

    var Options:[]vote_option_interface = array{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        loop:
            VoteGroup.BeginVoteEvent.Await()
            StopListening()
            set Options = VoteGroup.GetVotingOptions()
            for (Option : Options):
                set Subscriptions += array{Option.CastVoteEvent.Subscribe(OnVoted)}
            ShowCounts()

    OnEnd<override>():void =
        StopListening()

    StopListening():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnVoted(Voter:agent):void =
        ShowCounts()

    ShowCounts():void =
        for (Index -> Option : Options, Board := Boards[Index]):
            Board.SetText(LineText(Option.GetOptionDescription(), Option.GetVoteCount()))
            Board.UpdateDisplay()
```

このデバイスがするのは表示だけです。投票を始める`BeginVote`と、票を入れる`CastVote`は別の所で呼びます。`BeginVote`は、このデバイスの`OnBegin`が動いた後に呼んでください。先に始まると`BeginVoteEvent`を受け取れず、その回は表示されません。

選択肢の文は、`vote_option_device`の詳細パネルの「投票オプションのテキスト」に入れた物が出ます。置いたままだと空でした（v44.00）。看板と選択肢の組み合わせは配列の順番で決まるので、看板の前で投票させる作りには使わず、集計の表示だけにします。

## 動きと注意点
- `CastVote`は、投票が始まっていないときと、その人の票が残っていないときに失敗します。v44.00では、`BeginVote`の前は失敗して票数は0のまま、始めた後は成功して1になりました。
- 1人が2票以上入れられる設定にしても、同じ選択肢に入れられるのは1人1票までです。
- 投票済みかを先に調べる必要はありません。`CastVote`の成否で分かります。`HasAgentVoted`は、その人が「この選択肢に」入れたかどうかなので、選んだ項目に印を付けるときに使います。
- `if (not Option.CastVote[Agent])`と書くと、入れた票がロールバックされます。正しい書き方は[vote_option_device](../vote_option_device/README.md)にあります。
- `GetVoteCount`・`GetVoteGroup`・`GetOptionDescription`は、`if`や`for`の条件の中では呼べません。先に変数へ受けてから比べます。

## 宣言
```verse
# Represents an individual choice in a poll.
# For example, in a poll “What to have for lunch?” an option might be “Tacos”
# Tracks how many times each agent has voted for this option.
# An option is associated with only one group device (or “poll”) via an internal ID.
vote_option_interface<public> := interface:
    # Attempts to cast a vote for ‘Agent’
    #  If the voting agent has votes remaining and the voting group has started a vote, the vote will be cast successfully.
    #  Fails if Agent does not have votes remaining or voting group has not started.
    CastVote<public>(Agent:agent)<transacts><decides>:void

    # Returns the total votes cast for this option.
    GetVoteCount<public>():int

    # Returns the group device this option corresponds to, if any.
    #  Fails if the option is not in a group, or there is no corresponding group device with the same ID.
    GetVoteGroup<public>():?vote_group_device

    # Succeeds if `Agent` has voted for this option, fails if not.
    HasAgentVoted<public>(Agent:agent)<transacts><decides>:void

    # Triggered when a vote is cast by ‘agent’
    CastVoteEvent<public>:listenable(agent)

    # Triggered if this option wins the vote.
    WinVoteEvent<public>:listenable(?agent)

    # The string to display to the user when choosing which option to select.
    GetOptionDescription<public>():message
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CastVoteEvent` | `listenable(agent)` | この選択肢に票が入ったときに届く。投票した人を渡す。 |
| `WinVoteEvent` | `listenable(?agent)` | この選択肢が勝ったときに届く。渡される`agent`は空の場合もある。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `CastVote` | その人の票を入れる。始まっていないか、票が残っていなければ失敗する。 |
| `HasAgentVoted` | その人がこの選択肢に投票していれば成功する。 |
| `GetVoteCount` | この選択肢の票の数を返す。 |
| `GetVoteGroup` | 属しているグループを`?vote_group_device`で返す。同じ名前のグループが無ければ空。 |
| `GetOptionDescription` | 選択肢として見せる文を返す。 |

## 関連
- [vote_group_device](../vote_group_device/README.md)
- [vote_option_device](../vote_option_device/README.md)
- [投票でステージやルールを決める](../../../uefn/06_Samples/VoteSelect.md)
