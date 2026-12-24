# carryable_spawner_device

> 要約: 持ち運べるオブジェクトを体験内にスポーンするデバイス。`enableable` を実装する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to spawn a carryable object into the experience.
carryable_spawner_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Spawn the carryable from the device if it doesn't currently exist.
    Spawn<public>():void = external {}

    # Despawn the carryable, if it exists.
    Despawn<public>():void = external {}

    # Signaled when the carryable spawns, either by the `Spawn` function, or by timer.
    SpawnEvent<public>:listenable(tuple()) = external {}

    # Fails if the carryable does not exist in-world.
    IsSpawned<public>()<decides><reads>:void = external {}

    # Explode the carryable, if it exists.
    Explode<public>():void = external {}

    # Explode the carryable, if it exists.
    # Assigns the provided `agent` as the explosion instigator.
    Explode<public>(Agent:agent):void = external {}

    # Signaled when the carryable explodes.
    # Returns the instigating `agent`, if one exists.
    #  * The `agent` provided to the *Explode* function, or the agent who dealt lethal damage to the carryable.
    #  * Otherwise, the `agent` who most recently carried the item.
    # Returns an array of `agent`s affected by the explosion.
    ExplodeEvent<public>:listenable(tuple(?agent, []agent)) = external {}

    # Forces the carryable to be carried by the provided `player`, teleporting it into their hands.
    # If not in a viable state to carry the item (such as in a vehicle), or if the `player` fails the device's filters, it is ignored.
    ForcePlayerToCarry<public>(Player:player):void = external {}

    # Signaled when `agent` picks up the carryable.
    PickUpEvent<public>:listenable(agent) = external {}

    # Signaled when `agent` drops the carryable.
    # Includes manual drop as well as force drop, which can occur on entering a state that doesn't support carrying, such as elimination.
    DropEvent<public>:listenable(agent) = external {}

    # Signaled when `agent` throws the carryable.
    ThrowEvent<public>:listenable(agent) = external {}

    # Signaled when `agent` stops carrying the carryable.
    # This includes dropping, throwing, despawning, or force pickup by another player.
    ReleaseEvent<public>:listenable(agent) = external {}

    # Signaled when the carryable collides with an agent.
    # Damage applied is based off the collision velocity, as well as the device's *Impact Damage* settings.
    # This event will fire even if the damage applied is 0.
    AgentCollideEvent<public>:listenable(carryable_spawner_agent_impact_result) = external {}

    # The `agent` carrying the carryable, if one exists.
    var<private> CarryingAgent<public>:?agent = external {}

    # The carryable transform, if the carryable exists in-world.
    var<private> CarryableObjectTransform<public>:?(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}

    # Maps to the device option for *Initial Spawn Velocity*.
    # The velocity (in meters per second) applied to the carryable when it first spawns.
    var InitialSpawnVelocity<public>:float = external {}

    # Maps to the device option for *Initial Spawn Angle*.
    # The angle (in degrees) of the cone from which the carryable will be randomly tossed when it first spawns.
    var InitialSpawnAngle<public>:float = external {}

    # Maps to the device option for *Takes Damage*.
    # Whether or not the carryable takes damage / can be destroyed.
    var CanTakeDamage<public>:logic = external {}

    # Maps to the device option for *Starting Health*.
    # Describes how much health the carryable spawns with.
    var StartingHealth<public>:float = external {}

    # Maps to the device option for *Impact Character Damage*.
    # Describes how much damage is done to characters hit by the carryable.
    # This value is scaled by the impact magnitude to calculate the applied damage.
    var ImpactDamage<public>:float = external {}

    # Maps to the device option for *Impact Environmental Damage*.
    # Describes how much damage is done to world objects hit by the carryable.
    # This value is scaled by the impact magnitude to calculate the applied damage.
    var ImpactEnvironmentalDamage<public>:float = external {}

    # Maps to the device option for *Explosion Character Damage*.
    # Describes how much damage is done to characters caught in the carryable explosion.
    var ExplosionDamage<public>:float = external {}

    # Maps to the device option for *Explosion Environmental Damage*.
    # Describes how much damage is done to world objects caught in the carryable explosion.
    var ExplosionEnvironmentalDamage<public>:float = external {}

    # Maps to the device option for *Explosion Radius*.
    # Describes the radius (in meters) of the carryable explosion.
    var ExplosionRadius<public>:float = external {}

    # Maps to the device option for *Explosion Impulse*.
    # Describes the strength of the knockback impulse applied by the carryable explosion.
    var ExplosionImpulse<public>:float = external {}

    # Set the mesh of the carryable.
    # This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
    SetCarryableMesh<public>(Mesh:mesh):void = external {}

    # Set the material of the carryable.
    # Index describes which material index on the mesh the material will apply to.
    # This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
    SetCarryableMaterial<public>(Material:material, ?Index:int = external {}):void = external {}

    # Enables this device, allowing it to listen for inputs and send events.
    Enable<override>():void = external {}

    # Disables this device, preventing it from listening for inputs and sending events.
    # When disabled, the carryable is unspawned, if it exists.
    Disable<override>():void = external {}

    # Succeeds if the object is enabled, fails if it is disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SpawnEvent` | `SpawnEvent<public>:listenable(tuple()) = external {}` | `Spawn` 関数またはタイマーによって carryable が生成されたときに通知する。 |
| `ExplodeEvent` | `ExplodeEvent<public>:listenable(tuple(?agent, []agent)) = external {}` | carryable が爆発したときに通知する。引き起こした `agent` がいれば返す。*Explode* 関数に渡した `agent`、または carryable に致命的なダメージを与えた agent がそれにあたる。それ以外の場合は、最後にアイテムを運んでいた `agent` になる。爆発に巻き込まれた `agent` の配列も返す。 |
| `PickUpEvent` | `PickUpEvent<public>:listenable(agent) = external {}` | `agent` が carryable を拾ったときに通知する。 |
| `DropEvent` | `DropEvent<public>:listenable(agent) = external {}` | `agent` が carryable を落としたときに通知する。手動で落とした場合に加え、脱落など持ち運びに対応していない状態になって強制的に落とした場合も含む。 |
| `ThrowEvent` | `ThrowEvent<public>:listenable(agent) = external {}` | `agent` が carryable を投げたときに通知する。 |
| `ReleaseEvent` | `ReleaseEvent<public>:listenable(agent) = external {}` | `agent` が carryable を持ち運ぶのをやめたときに通知する。落とす、投げる、消滅する、他のプレイヤーに強制的に拾われる場合を含む。 |
| `AgentCollideEvent` | `AgentCollideEvent<public>:listenable(carryable_spawner_agent_impact_result) = external {}` | carryable が agent に衝突したときに通知する。与えるダメージは、衝突時の速度と device の *Impact Damage* 設定に基づく。この event は、与えるダメージが 0 でも発火する。 |
| `CarryingAgent` | `var<private> CarryingAgent<public>:?agent = external {}` | carryable を持ち運んでいる `agent` がいれば、その `agent`。 |
| `CarryableObjectTransform` | `var<private> CarryableObjectTransform<public>:?(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}` | carryable がワールド内に存在する場合の、carryable の transform。 |
| `InitialSpawnVelocity` | `var InitialSpawnVelocity<public>:float = external {}` | device の *Initial Spawn Velocity* オプションに対応する。carryable が最初に生成されるときに与える速度（メートル毎秒）。 |
| `InitialSpawnAngle` | `var InitialSpawnAngle<public>:float = external {}` | device の *Initial Spawn Angle* オプションに対応する。carryable が最初に生成されるとき、ランダムに放り出される方向を決める円錐の角度（度）。 |
| `CanTakeDamage` | `var CanTakeDamage<public>:logic = external {}` | device の *Takes Damage* オプションに対応する。carryable がダメージを受けるか（破壊できるか）どうか。 |
| `StartingHealth` | `var StartingHealth<public>:float = external {}` | device の *Starting Health* オプションに対応する。carryable が生成されたときの体力。 |
| `ImpactDamage` | `var ImpactDamage<public>:float = external {}` | device の *Impact Character Damage* オプションに対応する。carryable が当たったキャラクターに与えるダメージ量。実際に与えるダメージは、この値を衝撃の大きさに応じて増減して計算する。 |
| `ImpactEnvironmentalDamage` | `var ImpactEnvironmentalDamage<public>:float = external {}` | device の *Impact Environmental Damage* オプションに対応する。carryable が当たったワールド内の物に与えるダメージ量。実際に与えるダメージは、この値を衝撃の大きさに応じて増減して計算する。 |
| `ExplosionDamage` | `var ExplosionDamage<public>:float = external {}` | device の *Explosion Character Damage* オプションに対応する。carryable の爆発に巻き込まれたキャラクターに与えるダメージ量。 |
| `ExplosionEnvironmentalDamage` | `var ExplosionEnvironmentalDamage<public>:float = external {}` | device の *Explosion Environmental Damage* オプションに対応する。carryable の爆発に巻き込まれたワールド内の物に与えるダメージ量。 |
| `ExplosionRadius` | `var ExplosionRadius<public>:float = external {}` | device の *Explosion Radius* オプションに対応する。carryable の爆発の半径（メートル）。 |
| `ExplosionImpulse` | `var ExplosionImpulse<public>:float = external {}` | device の *Explosion Impulse* オプションに対応する。carryable の爆発が与えるノックバックの衝撃の強さ。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Spawn](Spawn.md) | キャリアブルがまだ存在しなければ、このデバイスからスポーンする。 |
| [Despawn](Despawn.md) | キャリアブルが存在すれば消す（デスポーン）。 |
| [IsSpawned](IsSpawned.md) | キャリアブルがワールドに存在しなければ失敗する（`<decides>`）。 |
| [Explode](Explode.md) | キャリアブルが存在すれば爆発させる。`Agent` を渡すオーバーロードもある。 |
| [ForcePlayerToCarry](ForcePlayerToCarry.md) | 指定した `player` にキャリアブルを持たせ、手元へテレポートする。ビークル内など持てない状態や、デバイスのフィルターを通らない場合は無視される。 |
| `SetCarryableMesh` | キャリアブルのメッシュを設定する。スポーン済みなら即時反映され、以後スポーンするものにも適用される。 |
| `SetCarryableMaterial` | キャリアブルのマテリアルを設定する。`Index` で適用するマテリアルスロットを指定する。スポーン済みなら即時反映され、以後スポーンするものにも適用される。 |
| [Enable](Enable.md) | このデバイスを有効にし、入力の待ち受けとイベント送信を行えるようにする。 |
| [Disable](Disable.md) | このデバイスを無効にし、入力の待ち受けとイベント送信を止める。無効の間、存在するキャリアブルはスポーン解除される。 |
| [IsEnabled](IsEnabled.md) | 有効なら成功し、無効なら失敗する（`<decides>`）。 |

## 実機での挙動
- v44.00: エディタのアセットから配置すると、置いたときのスクリプトのエラー（CurrentMinigame を読めない）が返るが、デバイスは置かれていて動く。持たせている間の Despawn で IsSpawned は 0 になる
<!-- CHK:BEGIN -->
