# vote_option_interface

> 要約: 投票における個々の選択肢を表すインターフェース。`CastVoteEvent`（投票時）と `WinVoteEvent`（勝利時）を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CastVoteEvent` | `CastVoteEvent<public>:listenable(agent)` | ‘agent’ が投票したときに発生する。 |
| `WinVoteEvent` | `WinVoteEvent<public>:listenable(?agent)` | この選択肢が投票に勝ったときに発生する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [CastVote](CastVote.md) | `Agent` の票をこの選択肢に投じようと試みる。投票グループが投票を開始していて、`Agent` に残り票があれば成功し、なければ失敗する（`<decides>`）。 |
| [GetVoteCount](GetVoteCount.md) | この選択肢に投じられた票の合計を返す。 |
| [GetVoteGroup](GetVoteGroup.md) | この選択肢に対応するグループデバイスがあれば `?vote_group_device` として返す。グループに属していない場合や、同じ ID のグループデバイスがない場合は失敗する。 |
| [HasAgentVoted](HasAgentVoted.md) | `Agent` がこの選択肢に投票済みなら成功し、していなければ失敗する。失敗することがある（`<decides>`）。 |
| [GetOptionDescription](GetOptionDescription.md) | ユーザーが選択肢を選ぶときに表示するテキスト（`message`）を返す。 |
