# wildlife_spawner_device

> 要約: 野生動物（NPC）を出して、その性質（飼いならし・騎乗・エネルギーなど）を決めるデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to customize the properties of NPCs spawned by this device.
# Changing properties will only affect newly spawned wildlife creatures.
wildlife_spawner_device<public> := class<concrete><final>(creative_device_base):
    # If a value is given, the `Damage` value of the wildlife creature is overridden.
    # If an override is not specified, the default `Damage` of the wildlife creature is used.
    # This value is clamped between 1.0 and 500.0.
    var Damage<public>:?float = external {}

    # If a value is given, the `Damage` value of the wildlife creature is overridden when damaging players.
    # If an override is not specified, the default `Damage` of the wildlife creature is used.
    # This value is clamped between 1.0 and 500.0.
    var DamageToPlayer<public>:?float = external {}

    # If a value is given, the `Damage` value of the wildlife creature is overridden when damaging the environment.
    # If an override is not specified, the default `Damage` of the wildlife creature is used.
    # This value is clamped between 1.0 and 500.0.
    var DamageToEnvironment<public>:?float = external {}

    # If a value is given, the `SpeedMultiplier` value is applied to the default speed of the wildlife creature.
    # If an override is not specified, the wildlife creature moves at its default speed.
    # This value is clamped between 0.1 and 2.0.
    var SpeedMultiplier<public>:float = external {}

    # Distance in meters from the player who tamed it that the wildlife creature will try to stay within.
    # If a value is given, the `TamedFollowDistance` value of the wildlife creature is overridden.
    # If an override is not specified, the default `TamedFollowDistance` of the wildlife creature is used.
    # This value is clamped between 2.0 and 30.0.
    var TamedFollowDistance<public>:?float = external {}

    # Distance in meters from its spawn position from which the wildlife creature will peacefully roam.
    # If a value is given, the `WanderRange` value of the wildlife creature is overridden.
    # If an override is not specified, the default `WanderRange` of the wildlife creature is used.
    # This value is clamped between 10.0 and 100.0.
    var WanderRange<public>:?float = external {}

    # Whether the NPC can receive damage.
    var Invincible<public>:logic = external {}

    # If a value is given, the `MaxHealth` value of the wildlife creature is overridden.
    # If an override is not specified, the default Health of the wildlife creature is used.
    # This value is clamped between 1.0 and 10000.0.
    var MaxHealth<public>:?float = external {}

    # The amount of riding energy the wildlife creature spawns with.
    # This value is clamped between 0 and 100.
    var InitialEnergy<public>:int = external {}

    # The maximum riding energy the wildlife creature spawns with.
    # This value is clamped between 0 and 100.
    var MaxEnergy<public>:int = external {}

    # The amount of riding energy that is restored when the `RestoreEnergy` function is called.
    # This value is clamped between 0 and 100.
    var EnergyRestorationAmount<public>:int = external {}

    # The amount of riding energy that is consumed when the `ConsumeEnergy` function is called.
    # This value is clamped between 0 and 100.
    var EnergyConsumptionAmount<public>:int = external {}

    # If true and the wildlife creature supports being tamed, agents can tame the NPC.
    var CanTame<public>:logic = external {}

    # If true, agents can ride the wildlife creature.
    var CanRide<public>:logic = external {}

    # If true, agents cannot manually use the interact action to dismount from the wildlife creature.
    var PreventDismount<public>:logic = external {}

    # Signaled when this device spawns wildlife.
    # Sends the `agent` wildlife that was spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Signaled when wildlife is eliminated.
    # `Source` is the `agent` that eliminated the wildlife. If the wildlife was eliminated by a non-agent, or because the oldest wildlife was eliminated as Spawn function was called after spawn count was exceeded, then `Source` is 'false'.
    # `Target` is the wildlife that was eliminated.
    EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when a wildlife eliminates an agent.
    # `Source` is the wildlife that eliminated the agent.
    # `Target` is the agent that was eliminated.
    EliminatingEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when wildlife is tamed.
    # `Source` is the `agent` that tamed the wildlife.
    # `Target` is the wildlife that was tamed.
    TamedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when wildlife is untamed.
    # `Source` is the `agent` that tamed the wildlife.
    # `Target` is the wildlife that was untamed.
    UntamedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when wildlife is force-spawned and causes the oldest wildlife to be eliminated.
    # Sends the `agent` wildlife that was spawned.
    ForceSpawnedEvent<public>:listenable(agent) = external {}

    # Signaled when wildlife is damaged.
    # `Source` is the `agent` that damaged the wildlife. If the wildlife was damaged by a non-agent then `false` is returned.
    # `Target` is the wildlife that was damaged.
    DamagedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when wildlife eats a pickup such as a Shroom or Meat.
    #  Sends the wildlife that ate something.
    SomethingIsEatenEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` rides wildlife.
    # `Source` is the `agent` that started riding the wildlife.
    # `Target` is the wildlife that was ridden.
    RiddenEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when an `agent` dismounts wildlife.
    # `Source` is the `agent` that dismounted the wildlife.
    # `Target` is the wildlife that was dismounted.
    DismountedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the count on the *Total Spawn Count* option.
    (/Fortnite.com/Devices/wildlife_spawner_device:)Reset<public>():void = external {}

    # Spawns wildlife from this device. If spawn count is exceeded the oldest wildlife will be eliminated.
    Spawn<public>():void = external {}

    # Despawns wildlife. `Agent` is marked as the one who eliminated the wildlife.
    Despawn<public>(Agent:agent):void = external {}

    # Destroys this device, marking `Agent` as the destroyer of the device.
    DestroySpawner<public>(Agent:agent):void = external {}

    # Tames wildlife, making them AI partners of `Agent`.
    Tame<public>(Agent:agent):void = external {}

    # Untames any tamed wildlife that belong to `Agent`.
    Untame<public>(Agent:agent):void = external {}

    # Untames all wildlife.
    UntameAll<public>():void = external {}

    # Teleports `Agent` to the nearest wildlife, then `Agent` mounts that wildlife.
    Ride<public>(Agent:agent):void = external {}

    # Dismounts `Agent` from wildlife.
    Dismount<public>(Agent:agent):void = external {}

    # Dismounts all `agent`s from wildlife.
    DismountAll<public>():void = external {}

    # Restores energy to wildlife belonging to `Agent` by *Energy Restore Amount*.
    RestoreEnergy<public>(Agent:agent):void = external {}

    # Restores energy to wildlife by *Energy Restore Amount*.
    RestoreEnergyForAll<public>():void = external {}

    # Consumes energy from wildlife belonging to `Agent` by *Energy Consume Amount*.
    ConsumeEnergy<public>(Agent:agent):void = external {}

    # Consumes energy from wildlife by *Energy Consume Amount*.
    ConsumeEnergyForAll<public>():void = external {}

    # Returns the spawn limit of the device.
    GetSpawnLimit<public>()<transacts>:int = external {}

    # Get all agents created by this device.
    GetAgents<public>()<transacts>:[]agent = external {}

    # Spawn a creature at the given position. When Rotation is not provided, it will default to the Device`s rotation.
    # Returns the agent spawned or false if the device has reached its maximum spawn count.
    # This function is `<suspends>` because it takes time to load the NPC before it can be returned.
    SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Damage` | `var Damage<public>:?float = external {}` | 値を指定すると、野生動物の `Damage` 値を上書きする。上書きを指定しなければ、野生動物の既定の `Damage` が使われる。値は 1.0 から 500.0 の範囲に収められる。 |
| `DamageToPlayer` | `var DamageToPlayer<public>:?float = external {}` | 値を指定すると、プレイヤーにダメージを与えるときの野生動物の `Damage` 値を上書きする。上書きを指定しなければ、野生動物の既定の `Damage` が使われる。値は 1.0 から 500.0 の範囲に収められる。 |
| `DamageToEnvironment` | `var DamageToEnvironment<public>:?float = external {}` | 値を指定すると、環境にダメージを与えるときの野生動物の `Damage` 値を上書きする。上書きを指定しなければ、野生動物の既定の `Damage` が使われる。値は 1.0 から 500.0 の範囲に収められる。 |
| `SpeedMultiplier` | `var SpeedMultiplier<public>:float = external {}` | 値を指定すると、`SpeedMultiplier` の値が野生動物の既定の速さに適用される。上書きを指定しなければ、野生動物は既定の速さで移動する。値は 0.1 から 2.0 の範囲に収められる。 |
| `TamedFollowDistance` | `var TamedFollowDistance<public>:?float = external {}` | 野生動物が、手なずけたプレイヤーからこの距離（メートル）以内にいようとする。値を指定すると、野生動物の `TamedFollowDistance` 値を上書きする。上書きを指定しなければ、野生動物の既定の `TamedFollowDistance` が使われる。値は 2.0 から 30.0 の範囲に収められる。 |
| `WanderRange` | `var WanderRange<public>:?float = external {}` | 出現位置から野生動物が穏やかに歩き回る距離（メートル）。値を指定すると、野生動物の `WanderRange` 値を上書きする。上書きを指定しなければ、野生動物の既定の `WanderRange` が使われる。値は 10.0 から 100.0 の範囲に収められる。 |
| `Invincible` | `var Invincible<public>:logic = external {}` | NPC がダメージを受けるかどうか。 |
| `MaxHealth` | `var MaxHealth<public>:?float = external {}` | 値を指定すると、野生動物の `MaxHealth` 値を上書きする。上書きを指定しなければ、野生動物の既定の体力が使われる。値は 1.0 から 10000.0 の範囲に収められる。 |
| `InitialEnergy` | `var InitialEnergy<public>:int = external {}` | 野生動物が出現するときの、騎乗エネルギーの量。値は 0 から 100 の範囲に収められる。 |
| `MaxEnergy` | `var MaxEnergy<public>:int = external {}` | 野生動物が出現するときの、騎乗エネルギーの最大値。値は 0 から 100 の範囲に収められる。 |
| `EnergyRestorationAmount` | `var EnergyRestorationAmount<public>:int = external {}` | `RestoreEnergy` 関数を呼んだときに回復する騎乗エネルギーの量。値は 0 から 100 の範囲に収められる。 |
| `EnergyConsumptionAmount` | `var EnergyConsumptionAmount<public>:int = external {}` | `ConsumeEnergy` 関数を呼んだときに消費する騎乗エネルギーの量。値は 0 から 100 の範囲に収められる。 |
| `CanTame` | `var CanTame<public>:logic = external {}` | true で野生動物が手なずけに対応していれば、agent はその NPC を手なずけられる。 |
| `CanRide` | `var CanRide<public>:logic = external {}` | true なら、agent は野生動物に乗れる。 |
| `PreventDismount` | `var PreventDismount<public>:logic = external {}` | true なら、agent はインタラクト操作で手動で野生動物から降りることができない。 |
| `SpawnedEvent` | `SpawnedEvent<public>:listenable(agent) = external {}` | この device が野生動物を出現させたときに通知する。出現した野生動物の `agent` を送る。 |
| `EliminatedEvent` | `EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}` | 野生動物が脱落したときに通知する。`Source` は野生動物を脱落させた `agent`。野生動物が agent 以外に脱落させられた場合や、出現数の上限を超えた後に Spawn 関数が呼ばれて最も古い野生動物が脱落した場合、`Source` は 'false' になる。`Target` は脱落した野生動物。 |
| `EliminatingEvent` | `EliminatingEvent<public>:listenable(device_ai_interaction_result) = external {}` | 野生動物が agent を脱落させたときに通知する。`Source` は agent を脱落させた野生動物。`Target` は脱落させられた agent。 |
| `TamedEvent` | `TamedEvent<public>:listenable(device_ai_interaction_result) = external {}` | 野生動物が手なずけられたときに通知する。`Source` は手なずけた `agent`。`Target` は手なずけられた野生動物。 |
| `UntamedEvent` | `UntamedEvent<public>:listenable(device_ai_interaction_result) = external {}` | 野生動物の手なずけが解除されたときに通知する。`Source` は野生動物を手なずけていた `agent`。`Target` は手なずけが解除された野生動物。 |
| `ForceSpawnedEvent` | `ForceSpawnedEvent<public>:listenable(agent) = external {}` | 野生動物が強制出現して、最も古い野生動物が脱落するときに通知する。出現した野生動物の `agent` を送る。 |
| `DamagedEvent` | `DamagedEvent<public>:listenable(device_ai_interaction_result) = external {}` | wildlife がダメージを受けたときに通知する。`Source` は wildlife にダメージを与えた `agent`。`agent` 以外からダメージを受けた場合は `false` が返る。`Target` はダメージを受けた wildlife。 |
| `SomethingIsEatenEvent` | `SomethingIsEatenEvent<public>:listenable(agent) = external {}` | wildlife が Shroom や Meat などの pickup を食べたときに通知する。食べた wildlife を送る。 |
| `RiddenEvent` | `RiddenEvent<public>:listenable(device_ai_interaction_result) = external {}` | `agent` が wildlife に乗ったときに通知する。`Source` は wildlife に乗り始めた `agent`。`Target` は乗られた wildlife。 |
| `DismountedEvent` | `DismountedEvent<public>:listenable(device_ai_interaction_result) = external {}` | `agent` が wildlife から降りたときに通知する。`Source` は wildlife から降りた `agent`。`Target` は降りられた wildlife。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | デバイスを有効にする。 |
| [Disable](Disable.md) | デバイスを無効にする。 |
| [Reset](Reset.md) | 総出現数の数え（Total Spawn Count）を戻す。 |
| [Spawn](Spawn.md) | 野生動物を出す（数の上限を超えると古いものから消える）。 |
| [Despawn](Despawn.md) | 野生動物を消す（渡した agent が倒したことになる）。 |
| [DestroySpawner](DestroySpawner.md) | デバイスそのものを壊す（渡した agent が壊したことになる）。 |
| [Tame](Tame.md) | 野生動物を agent の仲間にする（TamedEvent）。 |
| [Untame](Untame.md) | agent の仲間になっている野生動物を野生に戻す（UntamedEvent）。 |
| [UntameAll](UntameAll.md) | 仲間になっている野生動物をすべて野生に戻す。 |
| [Ride](Ride.md) | agent をいちばん近い野生動物の所へ移して乗せる（RiddenEvent）。 |
| [Dismount](Dismount.md) | agent を野生動物から降ろす（DismountedEvent）。 |
| [DismountAll](DismountAll.md) | 乗っている全員を野生動物から降ろす。 |
| `RestoreEnergy` | agent が乗っている野生動物のエネルギーを戻す。 |
| `RestoreEnergyForAll` | 出ている野生動物すべてのエネルギーを戻す。 |
| `ConsumeEnergy` | agent が乗っている野生動物のエネルギーを減らす。 |
| `ConsumeEnergyForAll` | 出ている野生動物すべてのエネルギーを減らす。 |
| [GetSpawnLimit](GetSpawnLimit.md) | 同時に出せる数の上限を返す。 |
| [GetAgents](GetAgents.md) | このデバイスが出した野生動物の一覧を返す。 |
| [SpawnAt](SpawnAt.md) | 位置（と向き）を指定して野生動物を出し、その agent を返す。 |

## 実機での挙動
- v44.00: `置いたままの数・上限・設定値` → `agents=4 limit=10 canTame=true canRide=false energy=100/100 speed=1.000000 invincible=false`
<!-- CHK:BEGIN -->
