# vote_group_device

> 要約: 投票1回分を受け持ち、受け付けを始めて、締め切って、勝った選択肢を決めるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
次のマップやルールを、遊ぶ人の投票で決めたいときに使います。このデバイスが質問で、答えの1つ1つは[vote_option_device](../vote_option_device/README.md)です。「投票グループ」（*Voting Group*）に同じ名前を入れた選択肢だけが、このグループの票として数えられます。元の名前はどれも同じなので、投票を2つ以上置くときは名前を分けます。

受け持つのは票の集計で、投票のためのボタンは付いていません。ボタンやUIを自分で用意し、押されたら選択肢の`CastVote`を呼びます。デバイスを使わずに全部Verseで書く形は、[投票のサンプル](../../../uefn/06_Samples/VoteSelect.md)にあります。

## 使い方
`BeginVote`で始めてから`EndVote`で締め切ります。次の例は、2つのボタンを投票箱にして、20秒後に締め切ります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

rule_vote_device := class(creative_device):

    @editable
    VoteGroup:vote_group_device = vote_group_device{}

    @editable
    NightButton:button_device = button_device{}

    # グループと同じ名前を「投票グループ」に入れた選択肢
    @editable
    NightOption:vote_option_device = vote_option_device{}

    @editable
    FogButton:button_device = button_device{}

    @editable
    FogOption:vote_option_device = vote_option_device{}

    @editable
    VoteSeconds:float = 20.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            NightButton.InteractedWithEvent.Subscribe(OnNightPressed)
            FogButton.InteractedWithEvent.Subscribe(OnFogPressed)
            NightOption.WinVoteEvent.Subscribe(OnNightWin)
            FogOption.WinVoteEvent.Subscribe(OnFogWin)
            VoteGroup.VoteTiedEvent.Subscribe(OnTied)
        VoteGroup.BeginVote()
        Sleep(VoteSeconds)
        VoteGroup.EndVote()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnNightPressed(Agent:agent):void =
        Vote(Agent, NightOption)

    OnFogPressed(Agent:agent):void =
        Vote(Agent, FogOption)

    Vote(Agent:agent, Option:vote_option_device):void =
        if (Option.CastVote[Agent]):
            Print("投票を受け付けました")
        else:
            Print("受け付けていないか、もう投票済みです")

    OnNightWin(MaybeAgent:?agent):void =
        Print("夜のルールに決定")

    OnFogWin(MaybeAgent:?agent):void =
        Print("霧のルールに決定")

    # 同数なら夜のルールにする
    OnTied():void =
        Print("同数なので夜のルールにします")
```

結果は、勝った選択肢の`WinVoteEvent`に届きます。1位が並んだときは、グループの`VoteTiedEvent`が届きます。引き分けの後に何も起きないと進まなくなるので、投票し直すか、決まった方にするかを必ず書いておきます。

`BeginVote`はサブスクライブを済ませてから呼びます。先に始めると、サブスクライブする前に終わった投票の結果を受け取れません。

## 動きと注意点
- `BeginVote`を呼ぶ前の`CastVote`は失敗します。
- 1人が投票できる回数は`GetMaxVotesPerPlayer`で読めます。0以下だと誰も投票できません。置いたままでは1回でした（v44.00）。
- `GetTimeLimit`が0なら、時間では締め切られません。置いたままでは0だったので（v44.00）、自分で`EndVote`を呼ばないと終わりません。
- 勝ちが決まる投票では、`BeginVoteEvent`、`CastVoteEvent`、`WinVoteEvent`、`EndVoteEvent`の順に届きました（v44.00）。`EndVoteEvent`を受けた時点で、勝ちの通知は済んでいます。
- 質問の文と選択肢の一覧は`GetPollQuestion`と`GetVotingOptions`で読めるので、投票の画面を作るときに、同じ文をVerseに書き直さずに済みます。

## 宣言
```verse
# Represents a poll.
# For example, in a poll “What to have for lunch?” the group represents the question and contains the possible answers.
# Owns the overall state of the poll and keeps track of available options.
# A group can have multiple options, connected via an internal ID.
vote_group_device<public> := class<concrete><final>(creative_device_base):
    # Allows votes to be cast for this group’s options, and starts a timer if applicable.
    BeginVote<final><public>():void = external {}

    # Prevents any more votes from being cast and picks a winner based on vote count.
    EndVote<final><public>():void = external {}

    # Triggered when voting begins.
    BeginVoteEvent<final><public>:listenable(tuple()) = external {}

    # Triggered when voting has completed.
    EndVoteEvent<final><public>:listenable(tuple()) = external {}

    # Triggered when voting ends and at least two options are tied for first place.
    VoteTiedEvent<final><public>:listenable(tuple()) = external {}

    # Get the list of options currently in this voting group.
    GetVotingOptions<final><public>():[]vote_option_interface = external {}

    # The amount of time this poll is available before ending, in seconds.
    #  If set to zero, the poll will not be ended by a time limit.
    GetTimeLimit<final><public>():float = external {}

    # The display text for this poll.
    #  For example the string “What to have for lunch?”
    GetPollQuestion<final><public>():message = external {}

    # The total number of times each player can vote in this poll.
    #  If zero or less, players cannot vote.
    GetMaxVotesPerPlayer<final><public>():int = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BeginVoteEvent` | `listenable(tuple())` | 投票が始まったときに届く。 |
| `EndVoteEvent` | `listenable(tuple())` | 投票が終わったときに届く。 |
| `VoteTiedEvent` | `listenable(tuple())` | 終わったときに、2つ以上の選択肢が1位で並んでいると届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `BeginVote` | 投票を受け付け始める。時間の制限があれば、数え始める。 |
| `EndVote` | 投票を締め切り、票の数で勝ちを決める。 |
| `GetVotingOptions` | 今グループに入っている選択肢の配列を返す。 |
| `GetTimeLimit` | 締め切りまでの秒数を返す。0なら時間では終わらない。 |
| `GetPollQuestion` | 質問の文を返す。 |
| `GetMaxVotesPerPlayer` | 1人が投票できる回数を返す。0以下なら投票できない。 |

## 関連
- [選択肢のvote_option_device](../vote_option_device/README.md)
- [投票でステージやルールを決める](../../../uefn/06_Samples/VoteSelect.md)
