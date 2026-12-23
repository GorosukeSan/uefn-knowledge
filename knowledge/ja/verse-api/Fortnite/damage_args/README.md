# damage_args

> 要約: Fortnite オブジェクトの共通ダメージ関数に渡すパラメーターをまとめた構造体。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`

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
| `Instigator` | `Instigator<native><public>:?game_action_instigator = external {}` | Player, agent, etc. that instigated the damage to the object. |
| `Source` | `Source<native><public>:?game_action_causer = external {}` | Player, weapon, vehicle, etc. that damaged the object. |
| `Amount` | `Amount<native><public>:float` | Amount of damage to apply to the object. |
