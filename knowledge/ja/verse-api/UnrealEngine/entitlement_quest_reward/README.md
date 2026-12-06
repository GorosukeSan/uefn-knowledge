# entitlement_quest_reward

> 要約: 対象の各参加者に `Entitlement` を `Quantity` 個付与する `quest_reward`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Grants an entitlement to each eligible participant.
entitlement_quest_reward<native><public> := class(quest_reward):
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
