# quest_reward_grant_event_data

> 要約: `quest_reward.GrantEvent` が届けるデータ構造体。報酬 `Reward` と受け取り手 `Recipients` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Delivered by `quest_reward.GrantEvent`.
quest_reward_grant_event_data<native><public> := struct<epic_internal>:
    # The reward that was granted.
    Reward<native><public>:quest_reward

    # The memberships the reward was issued to, which may be empty.
    Recipients<native><public>:[](/Verse.org:)Progression.quest_membership
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Reward` | `Reward<native><public>:quest_reward` | 付与された報酬。 |
| `Recipients` | `Recipients<native><public>:[](/Verse.org:)Progression.quest_membership` | 報酬が発行された membership。空の場合もある。 |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
