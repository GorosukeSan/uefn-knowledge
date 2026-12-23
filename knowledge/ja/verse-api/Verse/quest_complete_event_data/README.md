# quest_complete_event_data

> 要約: `quest_collection.CompleteEvent` が届けるデータ構造体。`Quest` と完了理由 `Reason` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Delivered by `quest_collection.CompleteEvent`.
quest_complete_event_data<native><public> := struct<epic_internal>:
    # The quest that completed.
    Quest<native><public>:quest

    # Why it completed.
    Reason<native><public>:complete_objective_reason
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Quest` | `Quest<native><public>:quest` | The quest that completed. |
| `Reason` | `Reason<native><public>:complete_objective_reason` | Why it completed. |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
