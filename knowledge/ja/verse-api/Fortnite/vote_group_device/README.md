# vote_group_device

> 要約: 投票（ポール）を表すデバイス。設問を表し、回答の選択肢を持つ。投票全体の状態と選択肢を管理し、投票開始・終了・同点のイベントを持つ。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BeginVoteEvent` | `BeginVoteEvent<final><public>:listenable(tuple()) = external {}` | Triggered when voting begins. |
| `EndVoteEvent` | `EndVoteEvent<final><public>:listenable(tuple()) = external {}` | Triggered when voting has completed. |
| `VoteTiedEvent` | `VoteTiedEvent<final><public>:listenable(tuple()) = external {}` | Triggered when voting ends and at least two options are tied for first place. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [BeginVote](BeginVote.md) | Allows votes to be cast for this group’s options, and starts a timer if applicable. |
| [EndVote](EndVote.md) | Prevents any more votes from being cast and picks a winner based on vote count. |
| [GetVotingOptions](GetVotingOptions.md) | Get the list of options currently in this voting group. |
| [GetTimeLimit](GetTimeLimit.md) | The amount of time this poll is available before ending, in seconds. If set to zero, the poll will not be ended by a tim |
| [GetPollQuestion](GetPollQuestion.md) | The display text for this poll. For example the string “What to have for lunch?” |
| [GetMaxVotesPerPlayer](GetMaxVotesPerPlayer.md) | The total number of times each player can vote in this poll. If zero or less, players cannot vote. |

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: エディタのアセットから Simple Voting の group・option を置くとエラーが返るが、置かれていて動く（置いたままで option は group につながっていた）
