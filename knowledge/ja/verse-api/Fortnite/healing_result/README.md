# healing_result

> 要約: Fortnite オブジェクトの回復イベントの結果を表す構造体。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Results for healing events on Fortnite objects.
healing_result<native><public> := struct<epic_internal>:
    # Object that was healed.
    Target<native><public>:healable

    # Amount of healing applied to `Target`.
    Amount<native><public>:float

    # Player, agent, etc. that instigated healing of the `Target`. Can be false when damage is instigated by code, the environment, etc.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that healed `Target`. Can be false when damage is caused by code, the environment, etc.
    Source<native><public>:?game_action_causer = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Target` | `Target<native><public>:healable` | Object that was healed. |
| `Amount` | `Amount<native><public>:float` | Amount of healing applied to `Target`. |
| `Instigator` | `Instigator<native><public>:?game_action_instigator = external {}` | Player, agent, etc. that instigated healing of the `Target`. Can be false when damage is instigated by code, the environment, etc. |
| `Source` | `Source<native><public>:?game_action_causer = external {}` | Player, weapon, vehicle, etc. that healed `Target`. Can be false when damage is caused by code, the environment, etc. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
