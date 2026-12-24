# damage_args

> 要約: Fortnite オブジェクトの共通ダメージ関数に渡すパラメーターをまとめた構造体。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Parameters for common damage functions on Fortnite objects.
damage_args<native><public> := struct:
    # Player, agent, etc. that instigated the damage to the object.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that damaged the object.
    Source<native><public>:?game_action_causer = external {}

    # Amount of damage to apply to the object.
    Amount<native><public>:float
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Instigator` | `Instigator<native><public>:?game_action_instigator = external {}` | 対象へのダメージを引き起こしたプレイヤーや agent など。 |
| `Source` | `Source<native><public>:?game_action_causer = external {}` | 対象にダメージを与えたプレイヤー、武器、乗り物など。 |
| `Amount` | `Amount<native><public>:float` | 対象に与えるダメージ量。 |
