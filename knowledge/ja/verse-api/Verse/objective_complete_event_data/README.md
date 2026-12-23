# objective_complete_event_data

> 要約: `objective.CompleteEvent` が届けるデータ構造体。`Objective` と完了理由 `Reason` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Delivered by `objective.CompleteEvent`.
objective_complete_event_data<native><public> := struct<epic_internal>:
    # The objective that completed.
    Objective<native><public>:objective

    # Why it completed.
    Reason<native><public>:complete_objective_reason
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Objective` | `Objective<native><public>:objective` | The objective that completed. |
| `Reason` | `Reason<native><public>:complete_objective_reason` | Why it completed. |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
