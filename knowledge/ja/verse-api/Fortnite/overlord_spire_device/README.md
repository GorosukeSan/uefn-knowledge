# overlord_spire_device

> 要約: さまざまなアビリティでプレイヤーを攻撃する、ボス級の環境エンカウンターを作るデバイス。`has_spire_functionality` などを継承する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ActivationDistance` | `var ActivationDistance<override>:float = external {}` | 近づいてきたプレイヤーがSpireを起動する距離を決める。* 値は`500.0`〜`10000.0` cmの範囲に制限される。 |
| `ActivateEvent` | `ActivateEvent<override>:listenable(?agent) = external {}` | プレイヤーが`Activation Distance`に入ってSpireが起動したときに発生する。 |
| `DeactivateEvent` | `DeactivateEvent<override>:listenable(tuple()) = external {}` | プレイヤーが`Activation Distance`から出るなどしてSpireが停止したときに発生する。 |
| `DestroyEvent` | `DestroyEvent<override>:listenable(?agent) = external {}` | ダメージやイベントでSpireが破壊されたときに発生する。* 破壊した`agent`がいれば含まれる。 |
| `MaxHealth` | `var MaxHealth<override>:float = external {}` | このSpireの最大体力。 |
| `Health` | `var Health<override>:float = external {}` | Spireの現在の体力。0〜`MaxHealth`の範囲に制限される。* Spireが破壊されている場合、この値を設定しても何も起きない。 |
| `ShowMapIcon` | `var ShowMapIcon<override>:logic = external {}` | Spireが出現している間、Spire専用のアイコンをマップに表示するかどうかを決める。 |
| `SpawnEvent` | `SpawnEvent<public>:listenable(tuple()) = external {}` | プレイヤーが`Activation Distance`に入るか、イベントによって、Spireが出現したときに発生する。 |
| `MinimumTimeBetweenAbilities` | `var MinimumTimeBetweenAbilities<public>:float = external {}` | 能力を使ったあと、Spireが次の能力を使うまで最低限待つ時間を決める。* 能力ごとの実際の待ち時間は、この値とMaximumTimeBetweenAbilitiesの間でランダムに選ばれる。* 実質的には、すべての能力に共通のクールダウン。* 値は`0.0`〜`60.0`秒の範囲に制限される。 |
| `MaximumTimeBetweenAbilities` | `var MaximumTimeBetweenAbilities<public>:float = external {}` | 能力を使ったあと、Spireが次の能力を使うまで待つ最大の時間を決める。* 能力ごとの実際の待ち時間は、この値とMinimumTimeBetweenAbilitiesの間でランダムに選ばれる。* 実質的には、すべての能力に共通のクールダウン。* 値は`0.0`〜`60.0`秒の範囲に制限される。 |
| `IsBeamAttackEnabled` | `var IsBeamAttackEnabled<public>:logic = external {}` | Spireがビーム攻撃を使えるかどうかを決める。falseにしても、実行中の攻撃は中断されない。 |
| `BeamCooldownTime` | `var BeamCooldownTime<public>:float = external {}` | ビーム攻撃を使ったあと、次に使えるまでSpireが待つ時間を決める。* 値は`0.0`〜`60.0`秒の範囲に制限される。 |
| `BeamDuration` | `var BeamDuration<public>:float = external {}` | Spireがビーム攻撃を終えるまでにかかる時間を決める。* 値は`1.0`〜`60.0`秒の範囲に制限される。 |
| `BeamArc` | `var BeamArc<public>:float = external {}` | ビームが移動する距離（角度）を決める。* 値は`0.0`〜`360.0`度の範囲に制限される。 |
| `BeamDamagePerSecondToPlayers` | `var BeamDamagePerSecondToPlayers<public>:float = external {}` | ビーム攻撃がプレイヤーに与える1秒あたりの合計ダメージを決める。* 値は`0.0`〜`1000.0`の範囲に制限される。* 対象がビーム内にいる間、ダメージの一部が1秒に何度も適用される。 |
| `BeamDamagePerSecondToVehicles` | `var BeamDamagePerSecondToVehicles<public>:float = external {}` | ビーム攻撃が乗り物に与える1秒あたりの合計ダメージを決める。* 値は`0.0`〜`1000.0`の範囲に制限される。* 対象がビーム内にいる間、ダメージの一部が1秒に何度も適用される。 |
| `BeamDamagePerSecondToBuildings` | `var BeamDamagePerSecondToBuildings<public>:float = external {}` | ビーム攻撃が建築物に与える1秒あたりの合計ダメージを決める。* 値は`0.0`〜`1000.0`の範囲に制限される。* 対象がビーム内にいる間、ダメージの一部が1秒に何度も適用される。 |
| `BeamDamagePerSecondToWildlife` | `var BeamDamagePerSecondToWildlife<public>:float = external {}` | ビーム攻撃がwildlifeに与える1秒あたりの合計ダメージを決める。* 値は`0.0`〜`1000.0`の範囲に制限される。* 対象がビーム内にいる間、ダメージの一部が1秒に何度も適用される。 |
| `BeamDamagePerSecondToCreatures` | `var BeamDamagePerSecondToCreatures<public>:float = external {}` | ビーム攻撃がcreatureに与える1秒あたりの合計ダメージを決める。* 値は`0.0`〜`1000.0`の範囲に制限される。* 対象がビーム内にいる間、ダメージの一部が1秒に何度も適用される。 |
| `BeamDamagePerSecondToGuards` | `var BeamDamagePerSecondToGuards<public>:float = external {}` | ビーム攻撃がガードに与える1秒あたりの合計ダメージを決める。* 値は`0.0`〜`1000.0`の範囲に制限される。* 対象がビーム内にいる間、ダメージの一部が1秒に何度も適用される。 |
| `BeginBeamEvent` | `BeginBeamEvent<public>:listenable(tuple()) = external {}` | Spireがビーム攻撃のチャージを始めたときに発生する。 |
| `EndBeamEvent` | `EndBeamEvent<public>:listenable(tuple()) = external {}` | Spireがビーム攻撃を撃ち終えたときに発生する。 |
| `IsHomingProjectileAttackEnabled` | `var IsHomingProjectileAttackEnabled<public>:logic = external {}` | Spireが追尾弾の攻撃を使えるかどうかを決める。falseにしても、実行中の攻撃は中断されない。 |
| `NumberOfHomingProjectiles` | `var NumberOfHomingProjectiles<public>:int = external {}` | 1回の攻撃で発射できる追尾弾の数を決める。* 値は`1`〜`20`発の範囲に制限される。 |
| `HomingProjectileMaxSpeed` | `var HomingProjectileMaxSpeed<public>:float = external {}` | 追尾弾が加速して到達できる最大速度を決める。* 値は`100.0`〜`5000.0`メートル毎秒の範囲に制限される。 |
| `HomingProjectileCooldownTime` | `var HomingProjectileCooldownTime<public>:float = external {}` | 追尾弾の攻撃を使ったあと、次に使えるまでSpireが待つ時間を決める。* 値は`0.0`〜`60.0`秒の範囲に制限される。 |
| `HomingProjectileDamageToPlayers` | `var HomingProjectileDamageToPlayers<public>:float = external {}` | 追尾弾の攻撃がプレイヤーに与える合計ダメージを決める。* 値は`0.0`〜`10000.0`の範囲に制限される。 |
| `HomingProjectileDamageToVehicles` | `var HomingProjectileDamageToVehicles<public>:float = external {}` | 追尾弾の攻撃が乗り物に与える合計ダメージを決める。* 値は`0.0`〜`10000.0`の範囲に制限される。 |
| `HomingProjectileDamageToBuildings` | `var HomingProjectileDamageToBuildings<public>:float = external {}` | 追尾弾の攻撃が建築物に与える合計ダメージを決める。* 値は`0.0`〜`10000.0`の範囲に制限される。 |
| `HomingProjectileDamageWildlife` | `var HomingProjectileDamageWildlife<public>:float = external {}` | 追尾弾の攻撃がwildlifeに与える合計ダメージを決める。* 値は`0.0`〜`10000.0`の範囲に制限される。 |
| `HomingProjectileDamageCreatures` | `var HomingProjectileDamageCreatures<public>:float = external {}` | 追尾弾の攻撃がcreatureに与える合計ダメージを決める。* 値は`0.0`〜`10000.0`の範囲に制限される。 |
| `HomingProjectileDamageToGuards` | `var HomingProjectileDamageToGuards<public>:float = external {}` | 追尾弾の攻撃がガードに与える合計ダメージを決める。* 値は`0.0`〜`10000.0`の範囲に制限される。 |
| `BeginHomingProjectileEvent` | `BeginHomingProjectileEvent<public>:listenable(tuple()) = external {}` | Spireが発射する追尾弾の生成を始めたときに発生する。 |
| `EndHomingProjectileEvent` | `EndHomingProjectileEvent<public>:listenable(tuple()) = external {}` | 最後の追尾弾が爆発したときに発生する。 |
| `IsSlamAttackEnabled` | `var IsSlamAttackEnabled<public>:logic = external {}` | Spireがスラム攻撃（叩きつけ）を使えるかどうかを決める。falseにしても、実行中の攻撃は中断されない。 |
| `SlamCooldownTime` | `var SlamCooldownTime<public>:float = external {}` | スラム攻撃を使ったあと、次に使えるまでSpireが待つ時間を決める。* 値は`0.0`〜`60.0`秒の範囲に制限される。 |
| `SlamInitialRadius` | `var SlamInitialRadius<public>:float = external {}` | 衝撃波が広がる前に、スラム攻撃が最初に影響する半径を決める。* 値は`100.0`〜`1000.0`メートルの範囲に制限される。 |
| `SlamShockwaveMaxRadius` | `var SlamShockwaveMaxRadius<public>:float = external {}` | スラム攻撃の衝撃波が広がれる最大の半径を決める。* 値は`100.0`〜`5000.0`メートルの範囲に制限される。 |
| `SlamShockwaveDuration` | `var SlamShockwaveDuration<public>:float = external {}` | スラム攻撃の衝撃波が最大の半径に達するまでの時間を決める。* 値は`1.0`〜`30.0`秒の範囲に制限される。 |
| `SlamRecoveryTime` | `var SlamRecoveryTime<public>:float = external {}` | Spireがスラム攻撃から立て直すまでの時間を決める。* 値は`0.0`〜`60.0`秒の範囲に制限される。* 値が大きいほど、弱点が露出する時間が長くなる。 |
| `SlamAttackDamageToPlayers` | `var SlamAttackDamageToPlayers<public>:float = external {}` | スラム攻撃がプレイヤーに与える合計ダメージを決める。* 値は`0.0`〜`10000.0`の範囲に制限される。 |
| `SlamAttackDamageToVehicles` | `var SlamAttackDamageToVehicles<public>:float = external {}` | スラム攻撃が乗り物に与える合計ダメージを決める。* 値は`0.0`〜`10000.0`の範囲に制限される。 |
| `SlamAttackDamageToBuildings` | `var SlamAttackDamageToBuildings<public>:float = external {}` | スラム攻撃が建築物に与える合計ダメージを決める。* 値は`0.0`〜`10000.0`の範囲に制限される。 |
| `SlamAttackDamageWildlife` | `var SlamAttackDamageWildlife<public>:float = external {}` | スラム攻撃がwildlifeに与える合計ダメージを決める。* 値は`0.0`〜`10000.0`の範囲に制限される。 |
| `SlamAttackDamageCreatures` | `var SlamAttackDamageCreatures<public>:float = external {}` | スラム攻撃がcreatureに与える合計ダメージを決める。* 値は`0.0`〜`10000.0`の範囲に制限される。 |
| `SlamAttackDamageToGuards` | `var SlamAttackDamageToGuards<public>:float = external {}` | スラム攻撃がガードに与える合計ダメージを決める。* 値は`0.0`〜`10000.0`の範囲に制限される。 |
| `BeginSlamEvent` | `BeginSlamEvent<public>:listenable(tuple()) = external {}` | Spireがスラム攻撃を始めたときに発生する。 |
| `EndSlamEvent` | `EndSlamEvent<public>:listenable(tuple()) = external {}` | Spireがスラム攻撃からの立て直しを終えたときに発生する。 |
| `BeginSlamRecoverEvent` | `BeginSlamRecoverEvent<public>:listenable(tuple()) = external {}` | 弱点の付属肢が地面に刺さった状態で、Spireがスラム攻撃からの立て直しを始めたときに発生する。 |
| `EndSlamRecoverEvent` | `EndSlamRecoverEvent<public>:listenable(tuple()) = external {}` | Spireがスラム攻撃からの立て直しを終え、弱点の付属肢が地面に刺さった状態ではなくなったときに発生する。 |
| `IsScreamAttackEnabled` | `var IsScreamAttackEnabled<public>:logic = external {}` | Spireが叫び（scream）攻撃を行えるかどうかを決める。* 叫びは、Spireの体力がしきい値を下回ったときに使う能力。アニメーションを行い、イベントをつないで、代わりに戦うガードの集団を出現させるといったことができる。* falseにしても、実行中の能力は中断されない。 |
| `BeginScreamEvent` | `BeginScreamEvent<public>:listenable(tuple()) = external {}` | Spireが叫びを始めたときに発生する。 |
| `EndScreamEvent` | `EndScreamEvent<public>:listenable(tuple()) = external {}` | Spireが叫びを終えたときに発生する。 |
| `TargetChangeEvent` | `TargetChangeEvent<public>:listenable(agent) = external {}` | Spireが狙うプレイヤーが、別のプレイヤーに変わったときに発生する。 |
| `WaitForAllProjectilesToSpawnBeforeNextAttack` | `var WaitForAllProjectilesToSpawnBeforeNextAttack<public>:logic = external {}` | すべての弾が生成されるまでSpireが次の攻撃へ移らない設定なら成功する。* 生成のアニメーションが終わった時点で次の攻撃へ移る設定なら失敗する。* この設定は、大量の追尾弾を撃ち、それらを生成している間に別の攻撃へ移れるようにして、戦闘を難しくするのに役立つ。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | デバイスを有効にし、`Activation Distance`内にプレイヤーが来るとスパイアが起動するようにする。すでに破壊済み、または有効の場合は何もしない。 |
| [Disable](Disable.md) | デバイスを無効にし、スパイアを停止して行動と攻撃を止める。`Activation Distance`内にプレイヤーが来ても起動しなくなる。すでに破壊済み、または無効の場合は何もしない。 |
| `IsEnabled` | デバイスが有効なら成功する。無効の間、スパイアは停止し、近づくプレイヤーに反応せずダメージも受けない（`<decides>`）。 |
| [IsActivated](IsActivated.md) | スパイアが起動していれば成功し、停止していれば失敗する（`<decides>`）。 |
| [Spawn](Spawn.md) | スパイアをスポーンさせ、表示してコリジョンを有効にする。すでにスポーン済み、または破壊済みの場合は何もしない。 |
| `IsSpawned` | スパイアがスポーン済みなら成功する。破壊済み、または未スポーンなら失敗する（`<decides>`）。 |
| [Destroy](Destroy.md) | スパイアの体力をゼロにして破壊する。スポーンしていない、またはすでに破壊済みの場合は何もしない。 |
| [IsDestroyed](IsDestroyed.md) | スパイアの体力が0になっていれば成功する（`<decides>`）。 |
| [Reset](Reset.md) | スパイアを初期状態に戻す。 |
| [SetTarget](SetTarget.md) | スパイアの主な標的を`TargetAgent`に設定し、`Activation Distance`内にいる間その`agent`を集中して攻撃させる。無効な`agent`を渡すと標的を解除する。 |
| [ClearTarget](ClearTarget.md) | `SetTarget`で設定した標的を解除し、スパイアが通常の狙い方に戻るようにする。 |
| `ShowClouds` | スパイアが出現する場所の上にあるプレビュー用の雲をフェードインさせる。 |
| `HideClouds` | スパイアが出現する場所の上にあるプレビュー用の雲をフェードアウトさせる。 |

## 実機での挙動
- v44.00: `攻撃を切ったあとの状態（出現・起動・破壊・有効・体力）` → `spawned=0 activated=0 destroyed=0 enabled=1 health=3000.000000/3000.000000`
<!-- CHK:BEGIN -->
