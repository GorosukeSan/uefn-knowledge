# quest_membership_complete_event_data

> 要約: `quest_participant.CompleteEvent` が届けるデータ構造体。`Membership` と `Reason` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Delivered by `quest_participant.CompleteEvent`.
quest_membership_complete_event_data<native><public> := struct<epic_internal>:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Membership` | `Membership<native><public>:quest_membership` | This participant's membership in the quest that completed. |
| `Reason` | `Reason<native><public>:complete_objective_reason` | Why the quest completed. |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
