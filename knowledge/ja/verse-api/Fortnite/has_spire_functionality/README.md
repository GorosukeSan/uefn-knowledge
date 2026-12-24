# has_spire_functionality

> 要約: 大小のスパイアに共通する、出現・起動・破壊の操作をまとめたinterfaceです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
[overlord_spire_device](../overlord_spire_device/README.md)（ボス級）と[scout_spire_device](../scout_spire_device/README.md)（レーザーで撃つ小型）が実装しています。自分のクラスには付けられません（`<epic_internal>`）が、関数の引数の型に書くと、どちらのスパイアも同じ関数で扱えます。

[spire_spike_device](../spire_spike_device/README.md)は名前が似ていますが、このinterfaceを持たない別の仕掛けです。

## 使い方
スパイアには、次の4つの状態が別々にあります。

| 状態 | 意味 | 調べる関数 |
| --- | --- | --- |
| 有効 | 近づく人に反応できる | `IsEnabled[]` |
| 出現 | 見えていて、当たり判定がある | `IsSpawned[]` |
| 起動 | 人が`ActivationDistance`に入り、戦っている | `IsActivated[]` |
| 破壊 | 体力が0になった | `IsDestroyed[]` |

`Spawn`しただけでは戦いは始まりません。有効な状態で、誰かが近づくと起動します。次の例は、部屋のスパイアを順番に出し、1体壊すたびに次へ進みます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spire_rush_device := class(creative_device):

    @editable
    StartTrigger:trigger_device = trigger_device{}

    @editable
    Scouts:[]scout_spire_device = array{}

    @editable
    Boss:overlord_spire_device = overlord_spire_device{}

    @editable
    ExitDoor:barrier_device = barrier_device{}

    OnBegin<override>()<suspends>:void =
        StartTrigger.TriggeredEvent.Await()
        for (Scout : Scouts):
            Fight(Scout)
        Fight(Boss)
        ExitDoor.Disable()

    # 出して、壊されるまで待つ
    Fight(Spire:has_spire_functionality)<suspends>:void =
        Spire.Reset()
        Spire.Enable()
        Spire.Spawn()
        Spire.DestroyEvent.Await()
```

`Fight`の引数がinterfaceなので、小型の次にボスを出す流れも同じ関数で書けます。

`Reset`から始めているのは、壊れたスパイアには`Spawn`が効かないためです。何度も遊べる部屋にする場合は、出す前に毎回呼びます。

## 動きと注意点
- **壊れたかどうかは`IsDestroyed[]`で調べます。** ほかの値は、種類によって違いました。v44.00で`Destroy`を呼ぶと、小型の`IsSpawned[]`は失敗し、ボスの方は成功のままでした。`Health`も0にはならず、小型は壊す直前の50、ボスは最大値の3000を返しました。
- 壊れた後に`Spawn`を呼んでも、どちらも壊れたままでした（v44.00）。
- `Reset`の後の状態も違います。体力はどちらも最大値に戻りましたが、小型は出現した状態、ボスは出現していない状態になりました（v44.00）。例のように`Reset`の後で`Spawn`も呼べば、どちらでも出現します。すでに出ているときの`Spawn`は何もしません。

## 宣言
```verse
# An interface for shared functionality between different spire devices
has_spire_functionality<public> := interface<epic_internal>(enableable):
    # Determines the distance where approaching players activate the Spire.
    var ActivationDistance<public>:float

    # If this Spire is currently activated.
    #  * Succeeds if activated. Fails if deactivated
    #  * An activated will react to enemies and take damage
    #  * Becomes activated from being enabled and players entering the `Activation Distance`
    IsActivated<public>()<transacts><decides>:void

    # Triggers when the Spire becomes activated from players entering the `Activation Distance`
    ActivateEvent<public>:listenable(?agent)

    # Triggers when the Spire becomes deactivated, either from players leaving the `Activation Distance`
    DeactivateEvent<public>:listenable(tuple())

    # Spawns the Spire, causing it to become visible and enabling collision
    #  *  Does nothing if the Spire is already spawned or destroyed
    Spawn<public>():void

    # Succeeds if this Spire is in a spawned state. Fails if the Spire is destroyed or has not spawned.
    IsSpawned<public>()<transacts><decides>:void

    # Sets the Spire’s health to zero, destroying it.
    Destroy<public>():void

    # Succeeds if this Spire’s health has reached 0. Fails otherwise
    IsDestroyed<public>()<transacts><decides>:void

    # Triggers when the Spire is destroyed from damage or events
    DestroyEvent<public>:listenable(?agent)

    # Resets the Spire to its initial state.
    (/Fortnite.com/Devices/has_spire_functionality:)Reset<public>():void

    # The maximum health of this Spire.
    var<private> MaxHealth<public>:float

    # The Spire's current health. Clamped between 0 and `MaxHealth`.
    #  * Setting this value does nothing if the Spire is destroyed.
    var Health<public>:float

    # Determines if a Spire-specific icon should be displayed on the map while the Spire is spawned
    var ShowMapIcon<public>:logic
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ActivationDistance` | `float` | この距離まで近づくと起動する（cm）。大小どちらも500〜10000。 |
| `ActivateEvent` | `listenable(?agent)` | 人が近づいて起動したときに届く。 |
| `DeactivateEvent` | `listenable(tuple())` | 人が離れるなどして止まったときに届く。 |
| `DestroyEvent` | `listenable(?agent)` | 壊れたときに届く。壊した人がいれば渡す。 |
| `MaxHealth` | `float` | 体力の最大値。 |
| `Health` | `float` | 今の体力。壊れた後に入れても何も起きない。 |
| `ShowMapIcon` | `logic` | 出現している間、マップにアイコンを出すか。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `IsActivated` | 起動していれば成功する。 |
| `Spawn` | 出現させる。すでに出現しているか、壊れた後なら何もしない。 |
| `IsSpawned` | 出現していれば成功する。 |
| `Destroy` | 壊す。 |
| `IsDestroyed` | 壊れていれば成功する。 |
| `Reset` | 最初の状態に戻す。壊れた後も使える。 |
