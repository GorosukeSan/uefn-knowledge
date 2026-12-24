# has_quest_rewards

> 要約: 報酬リスト `Rewards` を持つクエストが実装するインターフェース。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Implemented by quests that carry a reward list.
has_quest_rewards<native><public> := interface:
    # Grants every reward in `Rewards`, in array order, to the memberships whose `Info` has `Receive` and that `CanReceive` accepts for it, and returns the recipients of each reward whose `Grant` succeeded.
    # An error means not everything was granted: rewards whose `Grant` succeeded stay granted, and the errors are every failing `Grant`'s, concatenated.
    GrantRewards<final><native_callable><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:result([quest_reward][](/Verse.org:)Progression.quest_membership, []quest_reward_error) = external {}

    # Returns what `GrantRewards` would grant right now.
    # A reward whose `CanGrant` refuses is omitted, and an empty list is a reward that pays nobody.
    PreviewRewards<final><public>(Memberships:[](/Verse.org:)Progression.quest_membership)<reads>:[quest_reward][](/Verse.org:)Progression.quest_membership = external {}

    # Replaces the reward list; nothing is granted and no event fires.
    SetRewards<native_callable><public>(InRewards:[]quest_reward)<transacts>:void = external {}

    # Succeeds if `Membership` may receive `Reward` from this quest; the default accepts everyone.
    # A refusal drops that membership from that reward's list and is not an error.
    CanReceive<public>(Membership:(/Verse.org:)Progression.quest_membership, Reward:quest_reward)<reads>:result(void, []quest_reward_error) = external {}

    # The rewards `GrantRewards` pays to eligible memberships.
    # Write it with `SetRewards`.
    var<protected> Rewards<native><public>:[]quest_reward = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Rewards` | `var<protected> Rewards<native><public>:[]quest_reward = external {}` | `GrantRewards` が対象となる membership に支払う報酬。`SetRewards` で書き換える。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GrantRewards](GrantRewards.md) | `Rewards` のすべての報酬を配列の順に、`Info` が `Receive` を持ち `CanReceive` が受け入れる所属へ付与し、`Grant` が成功した報酬ごとの受取人を返す。エラーは一部が付与されなかったことを表す。 |
| [PreviewRewards](PreviewRewards.md) | いま `GrantRewards` を呼んだ場合に付与される内容を返す。`CanGrant` が拒否する報酬は含まれず、空のリストは誰にも支払われない報酬を表す。 |
| [SetRewards](SetRewards.md) | 報酬のリストを置き換える。何も付与されず、イベントも発火しない。 |
| [CanReceive](CanReceive.md) | `Membership` がこのクエストから `Reward` を受け取れるなら成功する。既定では全員を受け入れる。拒否された所属は、その報酬のリストから外れるだけでエラーにはならない。 |
