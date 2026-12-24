# scout_spire_device

> 要約: 近づいた人をレーザーで撃つ、小型のスパイアです。無敵のシールドをVerseから切り替えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
通路をふさぐ見張りや、ボスの前の関門に使います。複数のアビリティを持つボスなら[overlord_spire_device](../overlord_spire_device/README.md)です。出現や破壊の状態の読み方は、2つに共通の[has_spire_functionality](../has_spire_functionality/README.md)で説明しています。

## 使い方
次の例は、発電機のボタンをすべて押すまでシールドが消えないスパイアです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

shielded_spire_device := class(creative_device):

    @editable
    Spire:scout_spire_device = scout_spire_device{}

    @editable
    Generators:[]button_device = array{}

    var PressedCount:int = 0

    AllPressedEvent:event() = event(){}

    OnBegin<override>()<suspends>:void =
        Spire.Enable()
        Spire.Spawn()
        set Spire.IsShieldActive = true
        Subscriptions := for (Generator : Generators):
            Generator.SetMaxTriggerCount(1)
            Generator.InteractedWithEvent.Subscribe(OnGeneratorPressed)
        AllPressedEvent.Await()
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Spire.IsShieldActive = false

    OnGeneratorPressed(Agent:agent):void =
        set PressedCount += 1
        if (PressedCount = Generators.Length):
            AllPressedEvent.Signal()
```

シールドが付いている間は、いくら撃ってもダメージが入りません。シールドを消した後は、普通に壊せます。押す順番は自由で、同じボタンを2回押しても数えないように、各ボタンは1回だけ使えるようにしています。

### レーザーの強さを決める
避けやすさは`LaserChargeTime`（撃つまでのチャージ）で、次に撃つまでの間は`LaserCooldownTime`で決まります。1回に狙える人数は`LasersPerCharge`です。1にすると、1人が狙われている間にほかの人が動けます。

チャージの始まりの`BeginChargeLaserEvent`で警告音を鳴らすと、チャージの長さがそのまま避けるための時間になります。撃ったときの`EndChargeAndFireLaserEvent`は、何人を撃っても1回だけ届きます。

## 動きと注意点
- `Despawn`は、エフェクトを出さずにすぐ消します。壊したことにしたい場合は`Destroy`を使います。
- 出現していないときに`IsEnabled[]`を呼ぶと、次に出現したときに有効かどうかが返ります。今戦える状態かを知りたい場合は、`IsSpawned[]`も一緒に調べます。
- 体力のデフォルトは500でした（v44.00）。

## 宣言
```verse
# A boss-like environmental encounter that will attack players with different abilities
scout_spire_device<public> := class<concrete><final>(creative_device_base, has_spire_functionality):
    # Enable the device, causing the Spire to become activated when players are within the `Activation Distance`.
    #  * Does nothing if the Spire is destroyed or already enabled.
    Enable<override>():void = external {}

    # Disable the device which causes the Spire to become deactivated, stopping the behaviors and attacks, as well as preventing activation when players are within the `Activation Distance`.
    #  * Does nothing if the Spire is destroyed or already disabled.
    Disable<override>():void = external {}

    # Succeeds if the Spire is enabled and fails if it is disabled.
    #  * While disabled, the Spire is inactive: it will not react to players or take damage.
    #  * If the Spire is currently despawned, this function instead reports the enabled state the Spire will have the next time it is spawned.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Determines the distance where approaching players activate the Spire.
    #  * Values are clamped between `500.0` and `10000.0` cm
    var ActivationDistance<override>:float = external {}

    # If this Spire is currently activated.
    #  * Succeeds if activated. Fails if deactivated
    #  * An activated Spire will react to enemies and take damage * Becomes activated from being enabled and players entering the `Activation Distance`
    IsActivated<override>()<transacts><decides>:void = external {}

    # Triggers when the Spire becomes activated from players entering the `Activation Distance`
    ActivateEvent<override>:listenable(?agent) = external {}

    # Triggers when the Spire becomes deactivated, either from players leaving the `Activation Distance`
    DeactivateEvent<override>:listenable(tuple()) = external {}

    # Spawns the Spire, causing it to become visible and enabling collision
    #  *  Does nothing if the Spire is already spawned or destroyed.
    Spawn<override>():void = external {}

    # Succeeds if this Spire is in a spawned state. Fails if the Spire is destroyed or has not spawned.
    IsSpawned<override>()<transacts><decides>:void = external {}

    # Sets the Spire's health to zero, destroying it.
    #  *  Does nothing if the Spire has not spawned or is already destroyed.
    Destroy<override>():void = external {}

    # Succeeds if this Spire's health has reached 0. Fails otherwise.
    IsDestroyed<override>()<transacts><decides>:void = external {}

    # Triggers when the Spire is destroyed from damage or events
    #  * Includes the `agent` that destroyed it, if any.
    DestroyEvent<override>:listenable(?agent) = external {}

    # Resets the Spire to its initial state.
    (/Fortnite.com/Devices/has_spire_functionality:)Reset<override>():void = external {}

    # The maximum health of this Spire.
    var MaxHealth<override>:float = external {}

    # The Spire's current health. Clamped between 0 and `MaxHealth`.
    #  * Setting this value does nothing if the Spire is destroyed.
    var Health<override>:float = external {}

    # Determines if a Spire-specific icon should be displayed on the map while the Spire is spawned.
    var ShowMapIcon<override>:logic = external {}

    # Hides the spire immediately without playing any vfx
    #  * Does nothing if the Spire is already destroyed or despawned.
    Despawn<public>():void = external {}

    # If the invulnerable shield for this Spire is active. While active, the Spire cannot take damage.
    #  * Setting this value does nothing if the Spire is destroyed.
    var IsShieldActive<public>:logic = external {}

    # Determines how much total damage the laser attack does to players.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserAttackDamageToPlayers<public>:float = external {}

    # Determines how much total damage the laser attack does to vehicles.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserAttackDamageToVehicles<public>:float = external {}

    # Determines how much total damage the laser attack does to buildings.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserAttackDamageToBuildings<public>:float = external {}

    # Determines how much total damage the laser attack does to wildlife.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserAttackDamageToWildlife<public>:float = external {}

    # Determines how much total damage the laser attack does to creatures.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserAttackDamageToCreatures<public>:float = external {}

    # Determines how much total damage the laser attack does to guards.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserAttackDamageToGuards<public>:float = external {}

    # Determines the time it takes for the Spire to charge up its laser attack.
    #  * Values are clamped between `0.5` and `60.0`
    var LaserChargeTime<public>:float = external {}

    # Determines the amount of time that the Spire must wait to use the laser attack after previously using it.
    #  * Values are clamped between `0.5` and `60.0`
    var LaserCooldownTime<public>:float = external {}

    # Determines the multiplicative horizontal force of the impulse applied to targets of the laser attack based on distance.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserHorizontalImpulseForce<public>:float = external {}

    # Determines the multiplicative vertical force of the impulse applied to targets of the laser attack based on distance.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserVerticalImpulseForce<public>:float = external {}

    # Determines the additive vertical force of the impulse applied to targets of the laser attack.
    #  * Values are clamped between `0.0` and `10000.0`
    var LaserAdditionalVerticalImpulseForce<public>:float = external {}

    # Determines the number of targets the Spire can shoot lasers at per charged attack.
    #  * Values are clamped between `1` and `50`
    var LasersPerCharge<public>:int = external {}

    # Determines the radius of the blast from where the laser hits.
    #  * Values are clamped between `100.0` and `1000.0`
    var LaserEffectRadius<public>:float = external {}

    # Triggers when the Spire begins its laser attack
    BeginChargeLaserEvent<public>:listenable(tuple()) = external {}

    # Triggers when the Spire shoots its laser attack. Triggers once, even if it shoots at multiple targets
    EndChargeAndFireLaserEvent<public>:listenable(tuple()) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ActivationDistance` | `float` | この距離まで近づくと起動する（500〜10000cm）。 |
| `ActivateEvent` | `listenable(?agent)` | 人が近づいて起動したときに届く。 |
| `DeactivateEvent` | `listenable(tuple())` | 人が離れるなどして止まったときに届く。 |
| `DestroyEvent` | `listenable(?agent)` | 壊れたときに届く。壊した人がいれば渡す。 |
| `MaxHealth` | `float` | 体力の最大値。 |
| `Health` | `float` | 今の体力。壊れた後に入れても何も起きない。 |
| `ShowMapIcon` | `logic` | 出現している間、マップにアイコンを出すか。 |
| `IsShieldActive` | `logic` | 無敵のシールドが付いているか。壊れた後に入れても何も起きない。 |
| `LaserAttackDamageToPlayers` | `float` | レーザーがプレイヤーに与えるダメージ。 |
| `LaserAttackDamageToVehicles` | `float` | レーザーが乗り物に与えるダメージ。 |
| `LaserAttackDamageToBuildings` | `float` | レーザーが建築物に与えるダメージ。 |
| `LaserAttackDamageToWildlife` | `float` | レーザーが野生動物に与えるダメージ。 |
| `LaserAttackDamageToCreatures` | `float` | レーザーがクリーチャーに与えるダメージ。 |
| `LaserAttackDamageToGuards` | `float` | レーザーがガードに与えるダメージ。 |
| `LaserChargeTime` | `float` | 撃つまでのチャージの秒数（0.5〜60）。 |
| `LaserCooldownTime` | `float` | 撃った後、次に使えるまでの秒数（0.5〜60）。 |
| `LaserHorizontalImpulseForce` | `float` | 当たった相手を横へ飛ばす力。距離に応じて変わる（0〜10000）。 |
| `LaserVerticalImpulseForce` | `float` | 当たった相手を上へ飛ばす力。距離に応じて変わる（0〜10000）。 |
| `LaserAdditionalVerticalImpulseForce` | `float` | 上へ飛ばす力に加算する分（0〜10000）。 |
| `LasersPerCharge` | `int` | 1回のチャージで撃てる相手の数（1〜50）。 |
| `LaserEffectRadius` | `float` | 当たった所から広がる爆風の半径（100〜1000）。 |
| `BeginChargeLaserEvent` | `listenable(tuple())` | レーザーのチャージを始めたときに届く。 |
| `EndChargeAndFireLaserEvent` | `listenable(tuple())` | レーザーを撃ったときに届く。何人撃っても1回。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。人が近づくと起動する。 |
| `Disable` | 無効にする。攻撃も反応も止まる。 |
| `IsEnabled` | 有効なら成功する。出現していない間は、次に出現したときの状態を答える。 |
| `IsActivated` | 起動して戦っていれば成功する。 |
| `Spawn` | 出現させる。すでに出現しているか、壊れた後なら何もしない。 |
| `IsSpawned` | 出現していれば成功する。 |
| `Destroy` | 体力を0にして壊す。出現していなければ何もしない。 |
| `IsDestroyed` | 壊れていれば成功する。 |
| `Reset` | 最初の状態に戻す。 |
| `Despawn` | エフェクトなしで、すぐに消す。 |
