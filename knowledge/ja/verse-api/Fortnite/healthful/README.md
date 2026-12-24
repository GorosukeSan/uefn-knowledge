# healthful

> 要約: 体力の今の値と上限を、読んだり直接決めたりするインターフェースです。`fort_character`が持っています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 使いどころ
体力バーを自作する、ラウンド開始時に全員を同じ体力にそろえる、体力200の役を作る、といったときに使います。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ボタンを押した人を、体力の多い役にする
tank_role_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    TankHealth:float = 200.0

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Character.SetMaxHealth(TankHealth)
            Character.SetHealth(TankHealth)
```

体力バーの長さは`GetHealth() / GetMaxHealth()`で出せます。

## 動きと注意点
`SetHealth(0.0)`では倒せません。1.0より下にはならないためで、倒すときは[damageable](../damageable/README.md)の`Damage`を使います。

`SetMaxHealth`は、今の体力も同じ割合で動かします。体力100のときに上限を50にすると体力も50になり、100に戻すと体力も100に戻りました（v44.00）。上限を変えた後に、必要な値を`SetHealth`で入れ直すと確実です。

復帰すると新しいキャラクターになります。上限は`GetMaxHealth()`で確かめ、違っていれば設定し直します。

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
| 関数 | 説明 |
| --- | --- |
| `GetHealth` | 今の体力。 |
| `SetHealth` | 体力を決めます。1.0〜上限に収まります。 |
| `GetMaxHealth` | 体力の上限。 |
| `SetMaxHealth` | 上限を変えます。今の体力も同じ割合で変わります。 |
