# device_ai_interaction_result

> 要約: `device_event_ai_interaction` のペイロードを表す構造体。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Payload of `device_event_ai_interaction`.
device_ai_interaction_result<native><public> := struct<epic_internal>:
    # Optional agent that triggered the interaction
    Source<native><public>:?agent

    # Optional agent targeted by `Source`.
    Target<native><public>:?agent
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Source` | `Source<native><public>:?agent` | Optional agent that triggered the interaction |
| `Target` | `Target<native><public>:?agent` | Optional agent targeted by `Source`. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
