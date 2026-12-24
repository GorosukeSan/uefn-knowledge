# entitlement_quest_reward

> 要約: クエストの報酬として、[entitlement](../entitlement/README.md)を渡します。渡す処理は入っているので、何をいくつ渡すかを決めるだけで使えます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

## 使い方
次の例は、クエストの報酬にする回復薬などのentitlementを、3つ渡す設定で作ります。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Marketplace }
using { /UnrealEngine.com/Progression }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

MakeItemReward(Item:concrete_subtype(entitlement), RewardName:message, RewardIcon:texture):quest_reward =
    entitlement_quest_reward:
        Entitlement := Item
        Quantity := 3
        Name := RewardName
        Description := RewardName
        ShortDescription := RewardName
        Icon := RewardIcon
```

`Entitlement`に渡すのは、値ではなくクラスの名前です。そのクラスには`<concrete>`が必要です。

## 動きと注意点
- `Quantity`は確かめられずにそのまま使われます。0や負の数を入れないようにします。省略すると1つです。
- プレイヤーではない参加者（NPCなど）は飛ばされます。

## 宣言
```verse
# Grants an entitlement to each eligible participant.
entitlement_quest_reward<native><public> := class(quest_reward):
    # The entitlement type to grant.
    Entitlement<native><public>:concrete_subtype(entitlement)

    # Quantity per participant; `1` by default, not clamped or validated.
    Quantity<native><public>:int = external {}

    # Skips memberships whose participant is not a player agent.
    OnGrant<override><native><final>(Memberships:[](/Verse.org:)Progression.quest_membership)<transacts>:void
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Entitlement` | `concrete_subtype(entitlement)` | 渡すentitlementのクラス |
| `Quantity` | `int` | 1人に渡す数。省略すると1 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnGrant` | 参加者に渡す。オーバーライドはできない |

## 関連
- [quest_reward](../quest_reward/README.md)
- [entitlement](../entitlement/README.md)
