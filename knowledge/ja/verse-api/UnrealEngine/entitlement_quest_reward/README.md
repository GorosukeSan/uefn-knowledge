# entitlement_quest_reward

> 要約: 対象の各参加者に `Entitlement` を `Quantity` 個付与する `quest_reward`。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Entitlement` | `Entitlement<native><public>:concrete_subtype(entitlement)` | 付与する entitlement の型。 |
| `Quantity` | `Quantity<native><public>:int = external {}` | 参加者 1 人あたりの数量。デフォルトは `1` で、範囲の制限や検証はされない。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `OnGrant` | 所有者がプレイヤーエージェントでないメンバーシップをスキップして、報酬を付与する。 |
