# objective_device

> 要約: 壊す・守る対象になる物を置くデバイスです。体力を持ち、Verseから増減や無敵の切り替えができます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
拠点のコア、壊すと道が開く装置、守り切るゲームの防衛対象に使います。体力の扱いは`healthful`・`damageable`・`healable`と同じなので、キャラクターの体力を扱うコードと同じ書き方ができます。時間をかけて解除させる対象なら[timed_objective_device](../timed_objective_device/README.md)です。

## 使い方
次の例は、発電機を止めるまでコアを無敵にしておき、壊されたらゲームを終わらせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

base_core_device := class(creative_device):

    @editable
    Generator:button_device = button_device{}

    @editable
    Core:objective_device = objective_device{}

    @editable
    HUDMessage:hud_message_device = hud_message_device{}

    @editable
    EndGame:end_game_device = end_game_device{}

    @editable
    CoreHealth:float = 500.0

    ExposedText<localizes>:message = "コアの守りが消えました"

    OnBegin<override>()<suspends>:void =
        Core.SetMaxHealth(CoreHealth)
        Core.SetInvulnerable(true)
        Generator.InteractedWithEvent.Await()
        Core.SetInvulnerable(false)
        HUDMessage.Show(ExposedText)
        Destroyer := Core.DestroyedEvent.Await()
        EndGame.Activate(Destroyer)
```

無敵の間は、`Damage`を呼んでも体力は減りません（v44.00）。壊せるようになったことは見た目では伝わりにくいので、切り替えと一緒に知らせています。

`DestroyedEvent`は項目、`DamagedEvent()`と`HealedEvent()`は関数です。攻撃されたことを受け取るときは、`Core.DamagedEvent().Subscribe(OnDamaged)`のように括弧を付けて呼びます。受け取る[damage_result](../damage_result/README.md)の`Amount`が、受けたダメージの量です。

### 体力を決める
`SetMaxHealth`で最大値を変えます。満タンのまま最大値を2倍にすると、体力も一緒に2倍になりました（v44.00）。`SetHealth`に最大値より大きい値を渡しても、最大値までです。

### 演出で壊す
`Destroy(Agent)`は、体力や表示に関係なくすぐに壊します。`DestroyedEvent`も届くので（v44.00）、終わりの処理は1か所に書いておけます。渡した人が「壊した人」になります。

## 動きと注意点
- 置いたままの体力は100でした（v44.00）。
- 満タンのときに`Heal`を呼んでも`HealedEvent`は届きました（v44.00）。回復した回数を数える使い方では、体力が減っているかを先に確かめます。
- `Hide`で隠しても、体力は変わりませんでした（v44.00）。

## 宣言
```verse
# Provides a collection of destructible devices that you can select from to use as objectives in your game.
objective_device<public> := class<concrete><final>(creative_device_base, healthful, damageable, healable):
    GetHealth<override>()<transacts>:float = external {}

    SetHealth<override>(Health:float)<transacts>:void = external {}

    GetMaxHealth<override>()<transacts>:float = external {}

    SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}

    Damage<override>(Amount:float):void = external {}

    Damage<override>(Args:damage_args):void = external {}

    DamagedEvent<override>():listenable(damage_result) = external {}

    Heal<override>(Amount:float):void = external {}

    Heal<override>(Args:healing_args):void = external {}

    HealedEvent<override>():listenable(healing_result) = external {}

    # Signaled when this device has been destroyed by an `agent`.
    # Sends the `agent` that destroyed this device.
    DestroyedEvent<public>:listenable(agent) = external {}

    # Shows this device in the world.
    Show<public>():void = external {}

    # Hides this device from the world.
    Hide<public>():void = external {}

    # Activates an objective pulse at `Agent`'s location pointing toward this device.
    ActivateObjectivePulse<public>(Agent:agent):void = external {}

    # Deactivates the objective pulse at `Agent`'s location.
    DeactivateObjectivePulse<public>(Agent:agent):void = external {}

    # Destroys the objective item. This is done regardless of the visibility or health of the item.
    Destroy<public>(Agent:agent):void = external {}

    # Sets the device either invulnerable or damageable
    SetInvulnerable<public>(Invulnerable:logic):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DestroyedEvent` | `listenable(agent)` | 壊されたときに届く。壊した人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetHealth` | 今の体力を返す。 |
| `SetHealth` | 体力を設定する。最大値を超えない。 |
| `GetMaxHealth` | 最大の体力を返す。 |
| `SetMaxHealth` | 最大の体力を設定する。 |
| `Damage` | ダメージを与える。量だけの形と、`damage_args`で与えた人なども渡す形がある。 |
| `Heal` | 回復する。量だけの形と、`healing_args`を渡す形がある。 |
| `DamagedEvent` | ダメージを受けたときに`damage_result`を渡すイベントを返す。 |
| `HealedEvent` | 回復したときに`healing_result`を渡すイベントを返す。 |
| `SetInvulnerable` | `true`で無敵にし、`false`でダメージが通るようにする。 |
| `Destroy` | 体力や表示に関係なく壊す。 |
| `Show` | 見えるようにする。 |
| `Hide` | 見えないようにする。 |
| `ActivateObjectivePulse` | その人の位置から、この物の方向を示すパルスを出す。 |
| `DeactivateObjectivePulse` | その人のパルスを止める。 |

## 関連
- [体力とダメージの扱い](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)
- [時間で決着するtimed_objective_device](../timed_objective_device/README.md)
