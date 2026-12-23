# damage_result

> 要約: Fortnite オブジェクトのダメージイベントの結果を表す構造体。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Results for damage events on Fortnite objects.
damage_result<native><public> := struct<epic_internal>:
    # Object that was damaged.
    Target<native><public>:damageable

    # Amount of damage applied to `Target`.
    Amount<native><public>:float

    # Player, agent, etc. that instigated the damage to `Target`. Can be false when damage is instigated by code, the environment, etc.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that damaged `Target`. Can be false when damage is caused by code, the environment, etc.
    Source<native><public>:?game_action_causer = external {}

    # `true` if the damage hit a weakpoint, `false` otherwise.
    IsWeakpointDamage<native><public>:logic = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Target` | `Target<native><public>:damageable` | Object that was damaged. |
| `Amount` | `Amount<native><public>:float` | Amount of damage applied to `Target`. |
| `Instigator` | `Instigator<native><public>:?game_action_instigator = external {}` | Player, agent, etc. that instigated the damage to `Target`. Can be false when damage is instigated by code, the environment, etc. |
| `Source` | `Source<native><public>:?game_action_causer = external {}` | Player, weapon, vehicle, etc. that damaged `Target`. Can be false when damage is caused by code, the environment, etc. |
| `IsWeakpointDamage` | `IsWeakpointDamage<native><public>:logic = external {}` | `true` if the damage hit a weakpoint, `false` otherwise. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
