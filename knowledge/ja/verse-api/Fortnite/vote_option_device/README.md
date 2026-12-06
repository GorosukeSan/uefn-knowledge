# vote_option_device

> 要約: `vote_option_interface` と `creative_device_base` を実装する、投票の個々の選択肢のデバイス。投票されたとき（`CastVoteEvent`）と勝ったとき（`WinVoteEvent`）のイベントを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
vote_option_device<public> := class(vote_option_interface, creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CastVoteEvent` | `CastVoteEvent<override>:listenable(agent) = external {}` |  |
| `WinVoteEvent` | `WinVoteEvent<override>:listenable(?agent) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [CastVote](CastVote.md) |  |
| [GetVoteCount](GetVoteCount.md) |  |
| [GetVoteGroup](GetVoteGroup.md) |  |
| [HasAgentVoted](HasAgentVoted.md) |  |
| [GetOptionDescription](GetOptionDescription.md) |  |
