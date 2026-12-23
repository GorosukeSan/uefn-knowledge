# healing_args

> 要約: Fortnite オブジェクトの共通回復関数に渡すパラメーターをまとめた構造体。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`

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
| `Instigator` | `Instigator<native><public>:?game_action_instigator = external {}` | Player, agents, etc. that instigated the healing of the object. |
| `Source` | `Source<native><public>:?game_action_causer = external {}` | Player, weapon, vehicle, etc. that healed the object. |
| `Amount` | `Amount<native><public>:float` | Amount of healing to apply to the object. |
