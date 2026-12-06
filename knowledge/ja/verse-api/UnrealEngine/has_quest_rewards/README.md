# has_quest_rewards

> 要約: 報酬リスト `Rewards` を持つクエストが実装するインターフェース。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Implemented by quests that carry a reward list.
has_quest_rewards<native><public> := interface:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Rewards` | `var<protected> Rewards<native><public>:[]quest_reward = external {}` | The rewards `GrantRewards` pays to eligible memberships. Write it with `SetRewards`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GrantRewards](GrantRewards.md) | Grants every reward in `Rewards`, in array order, to the memberships whose `Info` has `Receive` and that `CanReceive` ac |
| [PreviewRewards](PreviewRewards.md) | Returns what `GrantRewards` would grant right now. A reward whose `CanGrant` refuses is omitted, and an empty list is a |
| [SetRewards](SetRewards.md) | Replaces the reward list; nothing is granted and no event fires. |
| [CanReceive](CanReceive.md) | Succeeds if `Membership` may receive `Reward` from this quest; the default accepts everyone. A refusal drops that member |
