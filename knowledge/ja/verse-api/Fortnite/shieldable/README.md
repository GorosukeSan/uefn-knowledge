# shieldable

> 要約: シールドの今の値と上限を、読んだり決めたりするインターフェースです。`fort_character`が持っています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 使いどころ
シールドだけを配る、シールド無しのルールにする、割れた瞬間に音を鳴らす、といったときに使います。

```verse
# シールドが割れるまで待つ
WaitForBreak(Character:fort_character)<suspends>:void =
    loop:
        Character.DamagedShieldEvent().Await()
        if (Character.GetShield() <= 0.0):
            break
```

シールド無しにするなら`SetMaxShield(0.0)`です。上限が0の間は、シールドも0のままです。

## 動きと注意点
上限を超える値は切り詰められます。`SetMaxShield(30.0)`の後に`SetShield(80.0)`とすると30になりました（v44.00）。両方を増やすときは、上限を先に変えます。

1回の攻撃でシールドが割れて体力まで減ると、`DamagedShieldEvent`にはシールドの分だけ、[damageable](../damageable/README.md)の`DamagedEvent`には体力の分だけが届きます（v44.00）。合計のダメージは2つを足して求めます。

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
| 関数 | 説明 |
| --- | --- |
| `GetShield` | 今のシールド。 |
| `SetShield` | シールドを決めます。0〜上限に収まります。 |
| `GetMaxShield` | シールドの上限。 |
| `SetMaxShield` | 上限を変えます。digestでは、今のシールドも同じ割合で変わるとされています。 |
| `DamagedShieldEvent` | シールドが減ると[damage_result](../damage_result/README.md)が届きます。 |
| `HealedShieldEvent` | シールドが回復すると[healing_result](../healing_result/README.md)が届きます。 |
