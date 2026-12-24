# shieldable

> 要約: シールドを持つ Fortnite オブジェクトが実装するインターフェース。シールドは体力状態を変えずに受けるダメージを肩代わりする防護手段。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Implemented by Fortnite objects that have shields. A shield is a method of protection that can take incoming damage while leaving the health state unchanged.
shieldable<native><public> := interface<epic_internal>:
    # Returns the shield state of the object. This value will be between 0.0 and `MaxShield`
    GetShield<public>()<transacts>:float

    # Sets the shield state of the object.
    #  * Shield state will be clamped between 0.0 and `MaxShield`.
    SetShield<public>(Shield:float)<transacts>:void

    # Returns the maximum shield state of the object. This value will be between 0.0 and Inf.
    GetMaxShield<public>()<transacts>:float

    # Sets the maximum shield state of the object.
    #  * MaxShield will be clamped between 0.0 and Inf.
    #  * Current shield state will be scaled up or down based on the scale difference between the old and new MaxShield state.
    SetMaxShield<public>(MaxShield:float)<transacts>:void

    # Signaled when the shield is damaged.
    DamagedShieldEvent<public>():listenable(damage_result)

    # Signaled when the shield is healed.
    HealedShieldEvent<public>():listenable(healing_result)
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetShield](GetShield.md) | オブジェクトのシールド量を返す。値は 0.0 から `MaxShield` の間になる。 |
| [SetShield](SetShield.md) | シールドを設定する。 |
| [GetMaxShield](GetMaxShield.md) | オブジェクトの最大シールド量を返す。値は 0.0 から無限大の間になる。 |
| [SetMaxShield](SetMaxShield.md) | オブジェクトの最大シールド量を設定する。値は 0.0 から無限大の範囲に制限され、現在のシールド量は新旧の最大値の比率に応じて増減する。 |
| [DamagedShieldEvent](DamagedShieldEvent.md) | シールドがダメージを受けたときに通知されるイベント。`damage_result` を送る。 |
| [HealedShieldEvent](HealedShieldEvent.md) | シールドが回復されたときに通知されるイベント。`healing_result` を送る。 |

## 注意点
- `<epic_internal>` のためユーザーコードからは実装できない。
