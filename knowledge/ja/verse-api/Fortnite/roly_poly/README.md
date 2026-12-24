# roly_poly

> 要約: [roly_poly_spawner_device](../roly_poly_spawner_device/README.md)が出した、ローリーポリーそのものです。体力やエネルギーを変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
自分で作る型ではなく、スポナーの`GetActiveRolyPoly[]?`で受け取ります。乗っている途中で回復させる、弱ったら合図を出すといった、「今いる1体」の操作に使います。

## 使い方
次の例は、給水所に触れるとローリーポリーのエネルギーと体力を戻します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

water_station_device := class(creative_device):

    @editable
    StationTrigger:trigger_device = trigger_device{}

    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        loop:
            StationTrigger.TriggeredEvent.Await()
            # 今いる 1 体を、その場で取り直す
            if (RolyPoly := Spawner.GetActiveRolyPoly[]?):
                set RolyPoly.Energy = 100.0
                RolyPoly.SetHealth(RolyPoly.GetMaxHealth())
```

触れるたびに`GetActiveRolyPoly`から取り直しているのは、逃げたり出し直されたりすると、別の1体になるためです。フィールドに取っておくと、もういない相手を操作することになります。

### 怯えさせる、なだめる
`SetFrightened(true, option{Agent})`で怯えさせ、`false`でなだめます。渡した人は、スポナーの`FrightenEvent`や`SootheEvent`でそのまま届きます（v44.00）。人が乗っているときは、振り落として着地してから丸まるので、イベントが届くまで数秒かかることがあります。

## 動きと注意点
- `SetHealth`では0にできません。`SetHealth(0.0)`を呼ぶと1になりました（v44.00）。去らせるには、スポナーの`Dismiss`を呼びます。
- 体力のデフォルトは800でした（v44.00）。`SetMaxHealth`で最大値を変えると、今の体力も同じ比率で変わります。
- `Damage`で与えたダメージでは、乗っている人は振り落とされません。負の値を渡しても、回復にはなりません。
- v44.00でコードから`Heal`と`Damage`を呼ぶと、体力は変わりましたが、`HealedEvent`と`DamagedEvent`は届きませんでした。コードから変えたときの演出は、呼んだ所で始めます。

## 宣言
```verse
# Roly Poly spawned from the 'roly_poly_spawner_device'
roly_poly<public> := class<concrete><final>(positional, healthful, healable, damageable):
    # Returns the transform of the Roly Poly
    GetTransform<override>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}

    # Returns the health state of the Roly Poly. This value will be between 0.0 and 'GetMaxHealth'
    GetHealth<override>()<transacts>:float = external {}

    # Sets the health state of the Roly Poly to 'Health'.
    #  * Health state will be clamped between 1.0 and 'GetMaxHealth'.
    #  * Health state cannot be directly set to 0.0. To eliminate the Roly Poly, use the 'Dismiss' function on the spawner instead.
    SetHealth<override>(Health:float)<transacts>:void = external {}

    # Returns the maximum health of the Roly Poly. This value will be between 1.0 and 9999.0.
    GetMaxHealth<override>()<transacts>:float = external {}

    # Sets the maximum health state of the Roly Poly.
    #  * MaxHealth will be clamped between 1.0 and 9999.0.
    #  * Current health state will be scaled up or down based on the scale difference between the old and new MaxHealth state.
    SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}

    # Heal the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no healing.
    # Use 'Heal(:healing_args):void' when healing is being applied from a known instigator and source.
    Heal<override>(Amount:float):void = external {}

    # Heal the Roly Poly by 'Args.Amount'. Setting 'Amount' to less than 0 will cause no healing.
    Heal<override>(Args:healing_args):void = external {}

    # Signaled when healing is applied to the Roly Poly.
    HealedEvent<override>():listenable(healing_result) = external {}

    # Damage the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no damage.
    # Use 'Damage(:damage_args):void' when damage is being applied from a known instigator and source.
    # Damage caused by events will not cause players to be bucked from the Roly Poly.
    Damage<override>(Amount:float):void = external {}

    # Damage the Roly Poly by 'Args.Amount'. Setting 'Amount' to less than 0 will cause no damage.
    # Damage caused by events will not cause players to be bucked from the Roly Poly.
    Damage<override>(Args:damage_args):void = external {}

    # Signaled when damage is applied to the Roly Poly.
    DamagedEvent<override>():listenable(damage_result) = external {}

    # Set/Get the Energy level of the spawned Roly Poly.
    # Energy will be clamped to 0 - 100.
    var Energy<public>:float = external {}

    # Set the Frightened status of the Roly Poly.
    #  * Setting to true will frighten the Roly Poly.
    #  * Setting to false will soothe the Roly Poly.
    #  * An 'agent' can be provided and will be passed back as the signaled events 'agent'.
    #  * Depending on the state the Roly Poly is in, it may take a few seconds for the FrightenedEvent to be signaled. Ex. When a player is in the Roly Poly, it will buck the player and enter the frightened state when it lands on solid ground.
    SetFrightened<public>(Frightened:logic, Agent:?agent):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Energy` | `float` | エネルギー（0〜100）。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetTransform` | 今の位置と回転を返す。 |
| `GetHealth` | 今の体力を返す。 |
| `SetHealth` | 今の体力を決める（1〜最大値）。 |
| `GetMaxHealth` | 体力の最大値を返す。 |
| `SetMaxHealth` | 体力の最大値を決める（1〜9999）。今の体力も同じ比率で変わる。 |
| `Heal` | 回復させる。回復させた人も伝えるなら`healing_args`を渡す。 |
| `HealedEvent` | 回復したときに[healing_result](../healing_result/README.md)を渡す。 |
| `Damage` | ダメージを与える。与えた人も伝えるなら`damage_args`を渡す。 |
| `DamagedEvent` | ダメージを受けたときに[damage_result](../damage_result/README.md)を渡す。 |
| `SetFrightened` | 怯えさせるか、なだめる。原因の人を渡せる。 |
