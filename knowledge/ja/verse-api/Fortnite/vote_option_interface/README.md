# vote_option_interface

> 要約: 投票における個々の選択肢を表すインターフェース。`CastVoteEvent`（投票時）と `WinVoteEvent`（勝利時）を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Represents an individual choice in a poll.
# For example, in a poll “What to have for lunch?” an option might be “Tacos”
# Tracks how many times each agent has voted for this option.
# An option is associated with only one group device (or “poll”) via an internal ID.
vote_option_interface<public> := interface:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CastVoteEvent` | `CastVoteEvent<public>:listenable(agent)` | Triggered when a vote is cast by ‘agent’ |
| `WinVoteEvent` | `WinVoteEvent<public>:listenable(?agent)` | Triggered if this option wins the vote. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [CastVote](CastVote.md) | Attempts to cast a vote for ‘Agent’ If the voting agent has votes remaining and the voting group has started a vote, the |
| [GetVoteCount](GetVoteCount.md) | Returns the total votes cast for this option. |
| [GetVoteGroup](GetVoteGroup.md) | Returns the group device this option corresponds to, if any. Fails if the option is not in a group, or there is no corre |
| [HasAgentVoted](HasAgentVoted.md) | Succeeds if `Agent` has voted for this option, fails if not. |
| [GetOptionDescription](GetOptionDescription.md) | The string to display to the user when choosing which option to select. |
