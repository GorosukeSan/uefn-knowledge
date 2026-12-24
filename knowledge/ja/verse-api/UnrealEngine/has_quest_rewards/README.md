# has_quest_rewards

> 要約: 報酬の一覧を持つクエストのインターフェースです。[basic_quest](../basic_quest/README.md)が実装しているので、ふだんはそこから使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

## 使い方
次の例は、クリアの前に、もらえる報酬の名前を並べます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

ShowRewards(Quest:has_quest_rewards, Memberships:[]quest_membership):void =
    for (Reward -> Recipients : Quest.PreviewRewards(Memberships), Recipients.Length > 0):
        Print(Reward.Name)
```

`PreviewRewards`は調べるだけで、何も渡しません。今は配れない報酬は、結果に入ってきません。

## 動きと注意点
### 報酬は自動で渡る
`basic_quest`では、成功したときに自動で渡ります。自分でも`GrantRewards`を呼ぶと、二重に渡ります。

`basic_quest`を使わないクエストでは、自分で`GrantRewards`を呼びます。渡した参加の記録のうち、`Receive`が`true`の人だけが受け取ります。

### 一部だけ失敗したとき
`GrantRewards`がエラーを返しても、渡せた報酬はそのままです。エラーを見て最初からやり直すと、渡せていた分がもう一度渡ってしまいます。

### 人と報酬の組で断る
`CanReceive(参加の記録, 報酬)`をオーバーライドすると、「この人にはこの報酬だけ渡さない」ができます。断っても、ほかの人やほかの報酬には影響しません。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Rewards` | `[]quest_reward` | 報酬の一覧。変えるのは`SetRewards` |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetRewards` | 報酬の一覧を替える。この時点では何も渡らず、イベントも出ない |
| `PreviewRewards` | 今渡したら、だれが何を受け取るかを返す |
| `GrantRewards` | 全部の報酬を並び順に渡し、報酬ごとに受け取った人を返す |
| `CanReceive` | その人がその報酬を受け取ってよいか |

## 関連
- [quest_reward](../quest_reward/README.md)
- [basic_quest](../basic_quest/README.md)
