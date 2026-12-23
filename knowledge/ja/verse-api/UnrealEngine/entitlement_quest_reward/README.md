# entitlement_quest_reward

> 要約: 対象の各参加者に `Entitlement` を `Quantity` 個付与する `quest_reward`。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Progression`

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
| `Entitlement` | `Entitlement<native><public>:concrete_subtype(entitlement)` | The entitlement type to grant. |
| `Quantity` | `Quantity<native><public>:int = external {}` | Quantity per participant; `1` by default, not clamped or validated. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnGrant](OnGrant.md) | Skips memberships whose participant is not a player agent. |
