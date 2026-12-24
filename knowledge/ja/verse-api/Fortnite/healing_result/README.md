# healing_result

> 要約: Fortnite オブジェクトの回復イベントの結果を表す構造体。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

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
| `Target` | `Target<native><public>:healable` | 回復された対象。 |
| `Amount` | `Amount<native><public>:float` | `Target`に適用された回復量。 |
| `Instigator` | `Instigator<native><public>:?game_action_instigator = external {}` | `Target`の回復を引き起こしたプレイヤーやagentなど。ダメージがコードや環境などによって引き起こされた場合はfalseになりうる。 |
| `Source` | `Source<native><public>:?game_action_causer = external {}` | `Target`を回復したプレイヤー、武器、乗り物など。ダメージがコードや環境などによって起きた場合はfalseになりうる。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
