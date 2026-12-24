# scout_spire_device

> 要約: プレイヤーに様々な攻撃をしてくるボス的な環境エンカウンターのデバイス。起動距離、体力、シールド、レーザー攻撃のダメージなどを設定でき、起動・停止・破壊のイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ActivationDistance` | `var ActivationDistance<override>:float = external {}` | 近づいてきたプレイヤーがSpireを起動する距離を決める。* 値は`500.0`〜`10000.0` cmの範囲に制限される。 |
| `ActivateEvent` | `ActivateEvent<override>:listenable(?agent) = external {}` | プレイヤーが`Activation Distance`に入ってSpireが起動したときに発生する。 |
| `DeactivateEvent` | `DeactivateEvent<override>:listenable(tuple()) = external {}` | プレイヤーが`Activation Distance`から出るなどしてSpireが停止したときに発生する。 |
| `DestroyEvent` | `DestroyEvent<override>:listenable(?agent) = external {}` | ダメージやイベントでSpireが破壊されたときに発生する。* 破壊した`agent`がいれば含まれる。 |
| `MaxHealth` | `var MaxHealth<override>:float = external {}` | このSpireの最大体力。 |
| `Health` | `var Health<override>:float = external {}` | Spireの現在の体力。0〜`MaxHealth`の範囲に制限される。* Spireが破壊されている場合、この値を設定しても何も起きない。 |
| `ShowMapIcon` | `var ShowMapIcon<override>:logic = external {}` | Spire が出現している間、マップに Spire 専用のアイコンを表示するかどうかを決める。 |
| `IsShieldActive` | `var IsShieldActive<public>:logic = external {}` | この Spire の無敵シールドが作動中かどうか。作動中は Spire はダメージを受けない。Spire が破壊されている場合、この値を設定しても何も起こらない。 |
| `LaserAttackDamageToPlayers` | `var LaserAttackDamageToPlayers<public>:float = external {}` | レーザー攻撃がプレイヤーに与える合計ダメージを決める。値は `0.0` から `10000.0` の範囲に収められる。 |
| `LaserAttackDamageToVehicles` | `var LaserAttackDamageToVehicles<public>:float = external {}` | レーザー攻撃が乗り物に与える合計ダメージを決める。値は `0.0` から `10000.0` の範囲に収められる。 |
| `LaserAttackDamageToBuildings` | `var LaserAttackDamageToBuildings<public>:float = external {}` | レーザー攻撃が建築物に与える合計ダメージを決める。値は `0.0` から `10000.0` の範囲に収められる。 |
| `LaserAttackDamageToWildlife` | `var LaserAttackDamageToWildlife<public>:float = external {}` | レーザー攻撃が野生動物に与える合計ダメージを決める。値は `0.0` から `10000.0` の範囲に収められる。 |
| `LaserAttackDamageToCreatures` | `var LaserAttackDamageToCreatures<public>:float = external {}` | レーザー攻撃がクリーチャーに与える合計ダメージを決める。値は `0.0` から `10000.0` の範囲に収められる。 |
| `LaserAttackDamageToGuards` | `var LaserAttackDamageToGuards<public>:float = external {}` | レーザー攻撃がガードに与える合計ダメージを決める。値は `0.0` から `10000.0` の範囲に収められる。 |
| `LaserChargeTime` | `var LaserChargeTime<public>:float = external {}` | Spire がレーザー攻撃をチャージするのにかかる時間を決める。値は `0.5` から `60.0` の範囲に収められる。 |
| `LaserCooldownTime` | `var LaserCooldownTime<public>:float = external {}` | レーザー攻撃を使った後、次に使えるまで Spire が待つ時間を決める。値は `0.5` から `60.0` の範囲に収められる。 |
| `LaserHorizontalImpulseForce` | `var LaserHorizontalImpulseForce<public>:float = external {}` | レーザー攻撃の対象に加える衝撃の、距離に応じた乗算の水平方向の力を決める。値は `0.0` から `10000.0` の範囲に収められる。 |
| `LaserVerticalImpulseForce` | `var LaserVerticalImpulseForce<public>:float = external {}` | レーザー攻撃の対象に加える衝撃の、距離に応じた乗算の垂直方向の力を決める。値は `0.0` から `10000.0` の範囲に収められる。 |
| `LaserAdditionalVerticalImpulseForce` | `var LaserAdditionalVerticalImpulseForce<public>:float = external {}` | レーザー攻撃の対象に加える衝撃の、加算の垂直方向の力を決める。値は `0.0` から `10000.0` の範囲に収められる。 |
| `LasersPerCharge` | `var LasersPerCharge<public>:int = external {}` | Spire がチャージ攻撃 1 回でレーザーを撃てる対象の数を決める。値は `1` から `50` の範囲に収められる。 |
| `LaserEffectRadius` | `var LaserEffectRadius<public>:float = external {}` | レーザーが当たった位置を中心とした爆風の半径を決める。値は `100.0` から `1000.0` の範囲に収められる。 |
| `BeginChargeLaserEvent` | `BeginChargeLaserEvent<public>:listenable(tuple()) = external {}` | Spire がレーザー攻撃を始めたときに発生する。 |
| `EndChargeAndFireLaserEvent` | `EndChargeAndFireLaserEvent<public>:listenable(tuple()) = external {}` | Spire がレーザー攻撃を発射したときに発生する。複数の対象を撃っても発生するのは 1 回。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | デバイスを有効にして、`Activation Distance` 内にプレイヤーが入るとスパイアが起動するようにする。破壊済みか、すでに有効の場合は何もしない。 |
| `Disable` | デバイスを無効にしてスパイアを非アクティブにし、挙動と攻撃を止め、`Activation Distance` 内にプレイヤーが入っても起動しないようにする。破壊済みか、すでに無効の場合は何もしない。 |
| [IsEnabled](IsEnabled.md) | スパイアが有効なら成功し、無効なら失敗する。無効の間は敵やプレイヤーに反応せず、ダメージも受けない。失敗することがある（`<decides>`）。 |
| `IsActivated` | スパイアが現在アクティブかを返す。アクティブなら成功し、非アクティブなら失敗する。失敗することがある（`<decides>`）。 |
| `Spawn` | スパイアをスポーンして、表示とコリジョンを有効にする。すでにスポーン済みか破壊済みの場合は何もしない。 |
| `IsSpawned` | スパイアがスポーン済みなら成功し、破壊済みかまだスポーンしていなければ失敗する。失敗することがある（`<decides>`）。 |
| `Destroy` | スパイアの体力を 0 にして破壊する。スポーンされていないか、すでに破壊されている場合は何もしない。 |
| `IsDestroyed` | スパイアの体力が 0 になっていれば成功し、そうでなければ失敗する。失敗することがある（`<decides>`）。 |
| `Reset` | スパイアを初期状態へ戻す。 |
| `Despawn` | エフェクトを再生せずに、スパイアを即座に非表示にする。すでに破壊またはデスポーンされている場合は何もしない。 |
