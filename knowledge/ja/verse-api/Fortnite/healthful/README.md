# healthful

> 要約: 体力の状態を持ち、倒されうる Fortnite オブジェクトが実装するインターフェース。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`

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
| [GetHealth](GetHealth.md) | Returns the health state of the object. This value will be between 0.0 and `GetMaxHealth` |
| [SetHealth](SetHealth.md) | Sets the health state of the object to `Health`. * Health state will be clamped between 1.0 and `GetMaxHealth`. * Health |
| [GetMaxHealth](GetMaxHealth.md) | Returns the maximum health of the object. This value will be between 1.0 and Inf. |
| [SetMaxHealth](SetMaxHealth.md) | Sets the maximum health state of the object. * MaxHealth will be clamped between 1.0 and Inf. * Current health state wil |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
