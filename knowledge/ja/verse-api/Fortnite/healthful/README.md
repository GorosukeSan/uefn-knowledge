# healthful

> 要約: 体力の状態を持ち、倒されうる Fortnite オブジェクトが実装するインターフェース。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Implemented by Fortnite objects that have health state and can be eliminated.
healthful<native><public> := interface<epic_internal>:
    # Returns the health state of the object. This value will be between 0.0 and `GetMaxHealth`
    GetHealth<public>()<transacts>:float

    # Sets the health state of the object to `Health`.
    #  * Health state will be clamped between 1.0 and `GetMaxHealth`.
    #  * Health state cannot be directly set to 0.0. To eliminate `healthful` objects use the `damageable.Damage` functions instead.
    SetHealth<public>(Health:float)<transacts>:void

    # Returns the maximum health of the object. This value will be between 1.0 and Inf.
    GetMaxHealth<public>()<transacts>:float

    # Sets the maximum health state of the object.
    #  * MaxHealth will be clamped between 1.0 and Inf.
    #  * Current health state will be scaled up or down based on the scale difference between the old and new MaxHealth state.
    SetMaxHealth<public>(MaxHealth:float)<transacts>:void
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetHealth](GetHealth.md) | オブジェクトの現在の体力を返す。値は0.0から`GetMaxHealth`の間。 |
| [SetHealth](SetHealth.md) | （fort_character など）体力を設定する。最大値を超える値・0 以下の扱いを確認。 |
| [GetMaxHealth](GetMaxHealth.md) | オブジェクトの最大体力を返す。値は1.0からInfの間。 |
| [SetMaxHealth](SetMaxHealth.md) | オブジェクトの最大体力を設定する。値は1.0以上に収められ、現在の体力は新旧の最大体力の比率に応じて増減する。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
