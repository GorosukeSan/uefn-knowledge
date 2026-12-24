# healing_args

> 要約: Fortnite オブジェクトの共通回復関数に渡すパラメーターをまとめた構造体。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Parameters for common healing functions on Fortnite objects.
healing_args<native><public> := struct:
    # Player, agents, etc. that instigated the healing of the object.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that healed the object.
    Source<native><public>:?game_action_causer = external {}

    # Amount of healing to apply to the object.
    Amount<native><public>:float
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Instigator` | `Instigator<native><public>:?game_action_instigator = external {}` | 対象の回復を引き起こしたプレイヤーやagentなど。 |
| `Source` | `Source<native><public>:?game_action_causer = external {}` | 対象を回復したプレイヤー、武器、乗り物など。 |
| `Amount` | `Amount<native><public>:float` | 対象に適用する回復量。 |
