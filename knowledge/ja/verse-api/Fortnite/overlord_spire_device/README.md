# overlord_spire_device

> 要約: 4つのアビリティで攻めてくる、ボス級のスパイアです。攻撃の強さや間隔をVerseから変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
レイドの最後のように、1体で見せ場になるボスに使います。レーザーで撃つ小型なら[scout_spire_device](../scout_spire_device/README.md)、近づくとノックバックさせるだけの障害物なら[spire_spike_device](../spire_spike_device/README.md)です。

出現・起動・破壊の状態の読み方は、共通の[has_spire_functionality](../has_spire_functionality/README.md)にまとめてあります。このページでは、このボスだけにある物を扱います。

## 使い方
次の例は、雲で予告してから現れ、体力が半分を切ると攻撃の間隔が短くなるボスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

boss_fight_device := class(creative_device):

    @editable
    SummonButton:button_device = button_device{}

    @editable
    Boss:overlord_spire_device = overlord_spire_device{}

    @editable
    WarningSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        loop:
            SummonButton.InteractedWithEvent.Await()
            Boss.Reset()
            Boss.Enable()
            set Boss.MinimumTimeBetweenAbilities = 4.0
            set Boss.MaximumTimeBetweenAbilities = 8.0
            Boss.ShowClouds()
            Sleep(WarningSeconds)
            Boss.Spawn()
            Boss.HideClouds()
            race:
                Boss.DestroyEvent.Await()
                WatchHealth()

    # 半分を切ったら間隔を短くする。自分からは終わらない
    WatchHealth()<suspends>:void =
        loop:
            if (Boss.Health <= Boss.MaxHealth * 0.5):
                break
            Sleep(0.5)
        set Boss.MinimumTimeBetweenAbilities = 1.0
        set Boss.MaximumTimeBetweenAbilities = 3.0
        Sleep(Inf)
```

アビリティの間隔は、`MinimumTimeBetweenAbilities`と`MaximumTimeBetweenAbilities`の間から毎回ランダムに決まります。詳細パネルのデフォルトは2秒と6秒です。両方を下げると、続けて攻撃してきます。

体力が変わったことを知らせるイベントは無いので、0.5秒ごとに見ています。`WatchHealth`の最後の`Sleep(Inf)`は、`race`が先に終わらないようにするためです。これが無いと、体力が半分を切った時点で「倒した」と扱われてしまいます。

戦いを始めるたびに間隔を入れ直しているのは、前の戦いで短くした値を残さないためです。

### 4つのアビリティ
| アビリティ | 使うかどうか | 始まりと終わりのイベント | 主な調整 |
| --- | --- | --- | --- |
| ビーム | `IsBeamAttackEnabled` | `BeginBeamEvent` / `EndBeamEvent` | `BeamDuration`、`BeamArc`（角度） |
| 追尾弾 | `IsHomingProjectileAttackEnabled` | `BeginHomingProjectileEvent` / `EndHomingProjectileEvent` | `NumberOfHomingProjectiles`（1〜20発） |
| 叩きつけ | `IsSlamAttackEnabled` | `BeginSlamEvent` / `EndSlamEvent` | `SlamShockwaveMaxRadius`、`SlamRecoveryTime` |
| 咆哮 | `IsScreamAttackEnabled` | `BeginScreamEvent` / `EndScreamEvent` | 出現したときと、体力の区切りを1つ失うたびに使う |

`false`にしても、出している途中の攻撃は止まりません。次から使わなくなるだけです。

**叩きつけの後が攻撃のチャンスです。** 腕が地面に刺さっている間、弱点が出ます。`SlamRecoveryTime`を長くすると、弱点を狙える時間が延びます。`BeginSlamRecoverEvent`で合図を出すと、プレイヤーに伝わりやすくなります。

**咆哮は、増援を呼ぶきっかけに使えます。** `BeginScreamEvent`を受けて、ガードなどを出します。咆哮は出現したときにも使うので、次の例では登場と同時に最初の増援が出ます。その後の回数は「耐久力セグメント数」（*Number of Health Segments*、デフォルトは3）で変わります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

boss_reinforcement_device := class(creative_device):

    @editable
    Boss:overlord_spire_device = overlord_spire_device{}

    @editable
    MinionSpawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        loop:
            Boss.BeginScreamEvent.Await()
            MinionSpawner.Spawn()
```

増援が先に出てしまわないように、[guard_spawner_device](../guard_spawner_device/README.md)の「タイマーでスポーン」（*Spawn on Timer*）はオフにしておきます。

### 狙う相手を決める
`SetTarget(option{Agent})`で、その人を集中して狙わせます。効くのは、相手が`ActivationDistance`の中にいる間です。普段の狙い方に戻すには、`ClearTarget()`か`SetTarget(false)`を呼びます。

どちらを呼んでも、それだけでは`TargetChangeEvent`は届きませんでした（v44.00）。コードから狙いを変えたときの演出は、イベントを待たず、呼んだ所で始めます。

## 動きと注意点
- 体力のデフォルトは3000でした（v44.00）。
- `Destroy`を呼ぶと`DestroyEvent`が1回届き、デバイスは無効になりました（v44.00）。もう一度戦わせるには、`Reset`してから`Spawn`を呼びます。体力を半分にして`Reset`を呼んだときは、体力が最大値に戻り、有効なまま、出現していない状態になりました。
- `Disable`で止まるのは反応と攻撃です。出現した状態は変わらず、無効の間はダメージも受けません。
- 起動の距離`ActivationDistance`はcmで、500〜10000です。叩きつけの半径と追尾弾の速さは、digestのコメントではメートルですが、値の範囲（半径なら100から）は、詳細パネルのデフォルト（最初の範囲が6メートル、衝撃波が20メートル）と合いません。Verseから変えるときはメートルのつもりで数字を入れず、今の値を読み出して「1.5倍」のように決めます。
- 置いただけでは出てきません。「ゲーム開始時にスポーン」（*Spawn at Game Start*）と「ゲーム開始時に有効化」（*Enabled at Game Start*）は、どちらもデフォルトがオフです。例では`Enable`と`Spawn`をコードから呼んでいます。

## 宣言
```verse
# A boss-like environmental encounter that will attack players with different abilities
overlord_spire_device<public> := class<concrete><final>(creative_device_base, has_spire_functionality):
    # Enable the device, causing the Spire to become activated when players are within the `Activation Distance`.
    #  * Does nothing if the Spire is destroyed or already enabled.
    Enable<override>():void = external {}

    # Disable the device which causes the Spire to become deactivated, stopping the behaviors and attacks, as well as preventing activation when players are within the `Activation Distance`.
    #  * Does nothing if the Spire is destroyed or already disabled.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled. Fails if the Spire is disabled. While disabled, the Spire is deactivated and will not react to approaching players, nor take damage.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Determines the distance where approaching players activate the Spire.
    #  * Values are clamped between `500.0` and `10000.0` cm
    var ActivationDistance<override>:float = external {}

    # If this Spire is currently activated.
    #  * Succeeds if activated. Fails if deactivated
    #  * An activated will react to enemies and take damage * Becomes activated from being enabled and players entering the `Activation Distance`
    IsActivated<override>()<transacts><decides>:void = external {}

    # Triggers when the Spire becomes activated from players entering the `Activation Distance`
    ActivateEvent<override>:listenable(?agent) = external {}

    # Triggers when the Spire becomes deactivated, either from players leaving the `Activation Distance`
    DeactivateEvent<override>:listenable(tuple()) = external {}

    # Spawns the Spire, causing it to become visible and enabling collision
    #  *  Does nothing if the Spire is already spawned or destroyed
    Spawn<override>():void = external {}

    # Succeeds if this Spire is in a spawned state. Fails if the Spire is destroyed or has not spawned.
    IsSpawned<override>()<transacts><decides>:void = external {}

    # Sets the Spire's health to zero, destroying it.
    #  *  Does nothing if the Spire has not spawned or is already destroyed.
    Destroy<override>():void = external {}

    # Succeeds if this Spire's health has reached 0. Fails otherwise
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

    # Determines if a Spire-specific icon should be displayed on the map while the Spire is spawned
    var ShowMapIcon<override>:logic = external {}

    # Triggers when the Spire is spawned, either from players entering the `Activation Distance` or by events.
    SpawnEvent<public>:listenable(tuple()) = external {}

    # Determines the minimum amount of time that the Spire must wait to use another ability after previously using one
    #  * The actual time to wait after each ability is chosen at random between this value and MaximumTimeBetweenAbilities
    #  * This is effectively a global cooldown across all abilities.
    #  * Values are clamped between `0.0` and `60.0` seconds
    var MinimumTimeBetweenAbilities<public>:float = external {}

    # Determines the maximum amount of time that the Spire must wait to use another ability after previously using one
    #  * The actual time to wait after each ability is chosen at random between this value and MinimumTimeBetweenAbilities
    #  * This is effectively a global cooldown across all abilities.
    #  * Values are clamped between `0.0` and `60.0` seconds
    var MaximumTimeBetweenAbilities<public>:float = external {}

    # Determines if the Spire is able to use the beam attack. Setting this to false will not interrupt the attack if it is currently in progress.
    var IsBeamAttackEnabled<public>:logic = external {}

    # Determines the amount of time that the Spire must wait to use the beam attack after previously using it
    #  * Values are clamped between `0.0` and `60.0` seconds
    var BeamCooldownTime<public>:float = external {}

    # Determines how long the Spire takes to complete the beam attack
    #  * Values are clamped between `1.0` and `60.0` seconds
    var BeamDuration<public>:float = external {}

    # Determines the distance/angle that the beam will travel
    #  * Values are clamped between `0.0` and `360.0` degrees
    var BeamArc<public>:float = external {}

    # Determines how much total damage the beam attack does per second to players.
    #  * Values are clamped between `0.0` and `1000.0`
    #  * A portion of the damage is applied multiple times per second while a target is within the beam.
    var BeamDamagePerSecondToPlayers<public>:float = external {}

    # Determines how much total damage the beam attack does per second to vehicles.
    #  * Values are clamped between `0.0` and `1000.0`
    #  * A portion of the damage is applied multiple times per second while a target is within the beam.
    var BeamDamagePerSecondToVehicles<public>:float = external {}

    # Determines how much total damage the beam attack does per second to buildings.
    #  * Values are clamped between `0.0` and `1000.0`
    #  * A portion of the damage is applied multiple times per second while a target is within the beam.
    var BeamDamagePerSecondToBuildings<public>:float = external {}

    # Determines how much total damage the beam attack does per second to wildlife.
    #  * Values are clamped between `0.0` and `1000.0`
    #  * A portion of the damage is applied multiple times per second while a target is within the beam.
    var BeamDamagePerSecondToWildlife<public>:float = external {}

    # Determines how much total damage the beam attack does per second to creatures.
    #  * Values are clamped between `0.0` and `1000.0`
    #  * A portion of the damage is applied multiple times per second while a target is within the beam.
    var BeamDamagePerSecondToCreatures<public>:float = external {}

    # Determines how much total damage the beam attack does per second to guards.
    #  * Values are clamped between `0.0` and `1000.0`
    #  * A portion of the damage is applied multiple times per second while a target is within the beam.
    var BeamDamagePerSecondToGuards<public>:float = external {}

    # Triggers when the Spire begins charging up its beam attack
    BeginBeamEvent<public>:listenable(tuple()) = external {}

    # Triggers when the Spire finishes shooting its beam attack
    EndBeamEvent<public>:listenable(tuple()) = external {}

    # Determines if the Spire is able to use the homing projectile attack. Setting this to false will not interrupt the attack if it is currently in progress.
    var IsHomingProjectileAttackEnabled<public>:logic = external {}

    # Determines the number of homing projectiles that can be fired per attack.
    #  * Values are clamped between `1` and `20` projectiles
    var NumberOfHomingProjectiles<public>:int = external {}

    # Determines the maximum speed that homing projectiles can accelerate to.
    #  * Values are clamped between `100.0` and `5000.0` meters per second
    var HomingProjectileMaxSpeed<public>:float = external {}

    # Determines the amount of time that the Spire must wait to use the homing projectile attack after previously using it
    #  * Values are clamped between `0.0` and `60.0` seconds
    var HomingProjectileCooldownTime<public>:float = external {}

    # Determines how much total damage the homing projectile attack does to players.
    #  * Values are clamped between `0.0` and `10000.0`
    var HomingProjectileDamageToPlayers<public>:float = external {}

    # Determines how much total damage the homing projectile attack does to vehicles.
    #  * Values are clamped between `0.0` and `10000.0`
    var HomingProjectileDamageToVehicles<public>:float = external {}

    # Determines how much total damage the homing projectile attack does to buildings.
    #  * Values are clamped between `0.0` and `10000.0`
    var HomingProjectileDamageToBuildings<public>:float = external {}

    # Determines how much total damage the homing projectile attack does to wildlife.
    #  * Values are clamped between `0.0` and `10000.0`
    var HomingProjectileDamageWildlife<public>:float = external {}

    # Determines how much total damage the homing projectile attack does to creatures.
    #  * Values are clamped between `0.0` and `10000.0`
    var HomingProjectileDamageCreatures<public>:float = external {}

    # Determines how much total damage the homing projectile attack does to guards.
    #  * Values are clamped between `0.0` and `10000.0`
    var HomingProjectileDamageToGuards<public>:float = external {}

    # Triggers when the Spire starts spawning homing projectiles to fire
    BeginHomingProjectileEvent<public>:listenable(tuple()) = external {}

    # Triggers when the last homing projectile has exploded
    EndHomingProjectileEvent<public>:listenable(tuple()) = external {}

    # Determines if the Spire is able to use the slam attack. Setting this to false will not interrupt the attack if it is currently in progress.
    var IsSlamAttackEnabled<public>:logic = external {}

    # Determines the amount of time the Spire must wait to use the slam attack after previously using it
    #  * Values are clamped between `0.0` and `60.0` seconds
    var SlamCooldownTime<public>:float = external {}

    # Determines the radius that the slam attack initially affects before the shockwave spreads.
    #  * Values are clamped between `100.0` and `1000.0` meters
    var SlamInitialRadius<public>:float = external {}

    # Determines the maximum radius that the slam attack's shockwave can spread
    #  * Values are clamped between `100.0` and `5000.0` meters
    var SlamShockwaveMaxRadius<public>:float = external {}

    # Determines the time it takes for the slam attack's shockwave to reach the maximum radius.
    #  * Values are clamped between `1.0` and `30.0` seconds
    var SlamShockwaveDuration<public>:float = external {}

    # Determines the amount of time it takes for the Spire to recover from the slam attack.
    #  * Values are clamped between `0.0` and `60.0` seconds
    #  * The higher the value, the longer the weakpoint is exposed.
    var SlamRecoveryTime<public>:float = external {}

    # Determines how much total damage the slam attack does to players.
    #  * Values are clamped between `0.0` and `10000.0`
    var SlamAttackDamageToPlayers<public>:float = external {}

    # Determines how much total damage the slam attack does to vehicles.
    #  * Values are clamped between `0.0` and `10000.0`
    var SlamAttackDamageToVehicles<public>:float = external {}

    # Determines how much total damage the slam attack does to buildings.
    #  * Values are clamped between `0.0` and `10000.0`
    var SlamAttackDamageToBuildings<public>:float = external {}

    # Determines how much total damage the slam attack does to wildlife.
    #  * Values are clamped between `0.0` and `10000.0`
    var SlamAttackDamageWildlife<public>:float = external {}

    # Determines how much total damage the slam attack does to creatures.
    #  * Values are clamped between `0.0` and `10000.0`
    var SlamAttackDamageCreatures<public>:float = external {}

    # Determines how much total damage the slam attack does to guards.
    #  * Values are clamped between `0.0` and `10000.0`
    var SlamAttackDamageToGuards<public>:float = external {}

    # Triggers when the Spire begins its slam attack
    BeginSlamEvent<public>:listenable(tuple()) = external {}

    # Triggers when the Spire has finished recovering from the slam attack
    EndSlamEvent<public>:listenable(tuple()) = external {}

    # Triggers when the Spire begins trying to recover from the slam attack, when the appendage weakpoint is stuck in the ground.
    BeginSlamRecoverEvent<public>:listenable(tuple()) = external {}

    # Triggers when the Spire finishes recovering from the slam attack and the appendage weakpoint is no longer stuck in the ground.
    EndSlamRecoverEvent<public>:listenable(tuple()) = external {}

    # Determines if the Spire is able to perform the scream attack.
    #  * The scream is an ability used when the spire drops below a health threshold. It performs an animation and events can be hooked up to it for things like spawning a wave of Guards to fight for it.
    #  * Setting this to false will not interrupt the ability if it is currently in progress.
    var IsScreamAttackEnabled<public>:logic = external {}

    # Triggers when the Spire begins to perform the scream.
    BeginScreamEvent<public>:listenable(tuple()) = external {}

    # Triggers when the Spire has finished performing the scream
    EndScreamEvent<public>:listenable(tuple()) = external {}

    # Sets the main target of the Spire, causing the Spire to focus attacks on the 'TargetAgent' while they are within the `Activation Distance`.
    #  * `TargetAgent` is an invalid `agent`, this function will clear the target.
    SetTarget<public>(TargetAgent:?agent):void = external {}

    # Removes the target set from `SetTarget` and allows the Spire to return to its normal targeting pattern
    ClearTarget<public>():void = external {}

    # Triggers when the Spire's player target is changed to a different player
    TargetChangeEvent<public>:listenable(agent) = external {}

    # Succeeds if the Spire must wait until all projectiles have spawned before moving on to the next attack
    #  * Fails if the Spire will move on to the next attack when it finishes the spawning animation.
    #  * This setting is useful to make the encounter more challenging by allowing the Spire to shoot a large number of homing projectiles and to move on to another attack while they are still spawning
    var WaitForAllProjectilesToSpawnBeforeNextAttack<public>:logic = external {}

    # Fades in the preview clouds above where the Spire spawns.
    ShowClouds<public>():void = external {}

    # Fades out the preview clouds above where the Spire spawns.
    HideClouds<public>():void = external {}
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
| `SpawnEvent` | `listenable(tuple())` | 出現したときに届く。 |
| `MinimumTimeBetweenAbilities` | `float` | アビリティを使った後、次まで待つ秒数の下限（0〜60）。 |
| `MaximumTimeBetweenAbilities` | `float` | アビリティを使った後、次まで待つ秒数の上限（0〜60）。 |
| `IsBeamAttackEnabled` | `logic` | ビームを使うか。途中の攻撃は止まらない。 |
| `BeamCooldownTime` | `float` | 次のビームまでの秒数（0〜60）。 |
| `BeamDuration` | `float` | ビームを撃ち終えるまでの秒数（1〜60）。 |
| `BeamArc` | `float` | ビームが動く角度（0〜360度）。 |
| `BeamDamagePerSecondToPlayers` | `float` | ビームがプレイヤーに与える1秒あたりのダメージ。 |
| `BeamDamagePerSecondToVehicles` | `float` | ビームが乗り物に与える1秒あたりのダメージ。 |
| `BeamDamagePerSecondToBuildings` | `float` | ビームが建築物に与える1秒あたりのダメージ。 |
| `BeamDamagePerSecondToWildlife` | `float` | ビームが野生動物に与える1秒あたりのダメージ。 |
| `BeamDamagePerSecondToCreatures` | `float` | ビームがクリーチャーに与える1秒あたりのダメージ。 |
| `BeamDamagePerSecondToGuards` | `float` | ビームがガードに与える1秒あたりのダメージ。 |
| `BeginBeamEvent` | `listenable(tuple())` | ビームのチャージを始めたときに届く。 |
| `EndBeamEvent` | `listenable(tuple())` | ビームを撃ち終えたときに届く。 |
| `IsHomingProjectileAttackEnabled` | `logic` | 追尾弾を使うか。途中の攻撃は止まらない。 |
| `NumberOfHomingProjectiles` | `int` | 1回に撃つ追尾弾の数（1〜20）。 |
| `HomingProjectileMaxSpeed` | `float` | 追尾弾が加速して達する最高速度（100〜5000）。 |
| `HomingProjectileCooldownTime` | `float` | 次の追尾弾までの秒数（0〜60）。 |
| `HomingProjectileDamageToPlayers` | `float` | 追尾弾がプレイヤーに与えるダメージ。 |
| `HomingProjectileDamageToVehicles` | `float` | 追尾弾が乗り物に与えるダメージ。 |
| `HomingProjectileDamageToBuildings` | `float` | 追尾弾が建築物に与えるダメージ。 |
| `HomingProjectileDamageWildlife` | `float` | 追尾弾が野生動物に与えるダメージ。 |
| `HomingProjectileDamageCreatures` | `float` | 追尾弾がクリーチャーに与えるダメージ。 |
| `HomingProjectileDamageToGuards` | `float` | 追尾弾がガードに与えるダメージ。 |
| `BeginHomingProjectileEvent` | `listenable(tuple())` | 追尾弾を作り始めたときに届く。 |
| `EndHomingProjectileEvent` | `listenable(tuple())` | 最後の追尾弾が爆発したときに届く。 |
| `IsSlamAttackEnabled` | `logic` | 叩きつけを使うか。途中の攻撃は止まらない。 |
| `SlamCooldownTime` | `float` | 次の叩きつけまでの秒数（0〜60）。 |
| `SlamInitialRadius` | `float` | 衝撃波が広がる前に当たる半径（100〜1000）。 |
| `SlamShockwaveMaxRadius` | `float` | 衝撃波が広がる最大の半径（100〜5000）。 |
| `SlamShockwaveDuration` | `float` | 衝撃波が最大の半径に届くまでの秒数（1〜30）。 |
| `SlamRecoveryTime` | `float` | 叩きつけから立て直すまでの秒数（0〜60）。長いほど弱点が長く出る。 |
| `SlamAttackDamageToPlayers` | `float` | 叩きつけがプレイヤーに与えるダメージ。 |
| `SlamAttackDamageToVehicles` | `float` | 叩きつけが乗り物に与えるダメージ。 |
| `SlamAttackDamageToBuildings` | `float` | 叩きつけが建築物に与えるダメージ。 |
| `SlamAttackDamageWildlife` | `float` | 叩きつけが野生動物に与えるダメージ。 |
| `SlamAttackDamageCreatures` | `float` | 叩きつけがクリーチャーに与えるダメージ。 |
| `SlamAttackDamageToGuards` | `float` | 叩きつけがガードに与えるダメージ。 |
| `BeginSlamEvent` | `listenable(tuple())` | 叩きつけを始めたときに届く。 |
| `EndSlamEvent` | `listenable(tuple())` | 叩きつけの立て直しまで終わったときに届く。 |
| `BeginSlamRecoverEvent` | `listenable(tuple())` | 腕が地面に刺さり、弱点が出たときに届く。 |
| `EndSlamRecoverEvent` | `listenable(tuple())` | 腕が地面から抜けたときに届く。 |
| `IsScreamAttackEnabled` | `logic` | 体力が減ったときの咆哮を使うか。 |
| `BeginScreamEvent` | `listenable(tuple())` | 咆哮を始めたときに届く。 |
| `EndScreamEvent` | `listenable(tuple())` | 咆哮を終えたときに届く。 |
| `TargetChangeEvent` | `listenable(agent)` | 狙うプレイヤーが別の人に変わったときに届く。 |
| `WaitForAllProjectilesToSpawnBeforeNextAttack` | `logic` | 追尾弾がすべて出るまで、次の攻撃を待つか。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。人が近づくと起動する。 |
| `Disable` | 無効にする。攻撃も反応も止まる。 |
| `IsEnabled` | 有効なら成功する。 |
| `IsActivated` | 起動して戦っていれば成功する。 |
| `Spawn` | 出現させる。すでに出現しているか、壊れた後なら何もしない。 |
| `IsSpawned` | 出現していれば成功する。壊れたかどうかの判定には使わない。 |
| `Destroy` | 体力を0にして壊す。出現していなければ何もしない。 |
| `IsDestroyed` | 壊れていれば成功する。 |
| `Reset` | 最初の状態に戻す。 |
| `SetTarget` | 集中して狙う相手を決める。`false`なら解除する。 |
| `ClearTarget` | 狙う相手の指定を解除する。 |
| `ShowClouds` | 出現する場所の上に、予告の雲を出す。 |
| `HideClouds` | 予告の雲を消す。 |
