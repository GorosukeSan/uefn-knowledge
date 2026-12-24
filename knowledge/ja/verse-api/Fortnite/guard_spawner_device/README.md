# guard_spawner_device

> 要約: 見回りをして他の agent を襲うガードを出すデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to spawn guards that can patrol and attack other `agent`s.
# Changing properties will only affect newly spawned guards.
guard_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Whether the guard can receive damage.
    var Invincible<public>:logic = external {}

    # Determines the starting health of the guard.
    # This value is clamped between 1 and 10000.
    var InitialHealth<public>:float = external {}

    # The health value of the guard.
    # This value is clamped between 1 and 10000.
    var MaxHealth<public>:float = external {}

    # Determines the starting shield of the guard.
    # This value is clamped between 1 and 10000.
    var InitialShield<public>:float = external {}

    # Determines the maximum shield value of the guard.
    # This value is clamped between 1 and 10000.
    var MaxShield<public>:float = external {}

    # Distance in centimeters from its spawn position from which the guard will peacefully roam.
    # This value is clamped between 200.0 and 25000.0.
    var PatrolRange<public>:float = external {}

    # Determines the range, in centimeters, from which the guard will respond.
    # This value is clamped between 0.0 and 25000.0.
    var VisibilityRange<public>:float = external {}

    # Determines how the guard uses its `VisibilityRange` as defined by `guard_spawner_visibility_range_restriction`.
    var Accuracy<public>:guard_spawner_accuracy = external {}

    # If true, displays the guard's health to players.
    var ShowHealthBar<public>:logic = external {}

    # Determines if the guard displays its alertness level over its head.
    var DisplayAlertness<public>:logic = external {}

    # Determines how the guard uses its `VisibilityRange` as defined by `guard_spawner_visibility_range_restriction`.
    var VisibilityRangeRestriction<public>:guard_spawner_visibility_range_restriction = external {}

    # If true, agents can hire the guard.
    var CanBeHired<public>:logic = external {}

    # Determines if the guard is healed when it is hired.
    var RestoreHealthAndShieldOnHire<public>:logic = external {}

    # Determines if the guard despawns when it is dismissed.
    var DespawnOnDismissal<public>:logic = external {}

    # Determines if the guard obeys ping commands from its hired player.
    var ObeyCommands<public>:logic = external {}

    # Signaled when a guard is spawned.
    # Sends the `agent` guard who was spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Signaled when a guard has identified an opponent.
    # `Source` is the guard who is aware.
    # `Target` is the agent who alerted the guard.
    AlertedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when a guard has lost track of a target.
    # `Source` is the guard that lost track of a target.
    # `Target` is the `agent` no longer targeted by the guard.
    TargetLostEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when a guard becomes suspicious.
    # Sends the `agent` guard who is suspicious.
    SuspiciousEvent<public>:listenable(agent) = external {}

    # Signaled when a guard becomes unaware.
    # Sends the `agent` guard who is unaware.
    UnawareEvent<public>:listenable(agent) = external {}

    # Signaled when guard is damaged.
    # `Source` is the `agent` that damaged the guard. If the guard was damaged by a non-agent then `false` is returned.
    # `Target` is the guard that was damaged.
    DamagedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when a guard is eliminated.
    # `Source` is the `agent` that eliminated the guard. If the guard was eliminated by a non-agent then `Source` is 'false'.
    # `Target` is the guard that was eliminated.
    EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when a guard eliminates an agent.
    # `Source` is the guard that eliminated the agent.
    # `Target` is the agent that was eliminated.
    EliminatingEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when a guard is hired by a player.
    # `Source` is the `agent` who hired the guard.
    # `Target` is the guard that was hired.
    HiredEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when a guard is dismissed by a player.
    # `Source` is the `agent` who dismissed the guard.
    # `Target` is the guard that was dismissed.
    DismissedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Enables this device. Guards will start to spawn.
    Enable<public>():void = external {}

    # Disables this device. Guards will despawn if *Despawn Guards When Disabled* is set.
    Disable<public>():void = external {}

    # Resets the spawn count allowing spawning of a new batch of guards.
    (/Fortnite.com/Devices/guard_spawner_device:)Reset<public>():void = external {}

    # Tries to spawn a guard.
    Spawn<public>():void = external {}

    # Tries to spawn a guard. If *Auto Hire When Spawned* is set to *Triggering Player* the guard will be hired by `Instigator`.
    Spawn<public>(Instigator:agent):void = external {}

    # Despawns guards.
    Despawn<public>():void = external {}

    # Despawns guards. `Instigator` will be considered as the eliminator of those guards.
    Despawn<public>(Instigator:agent):void = external {}

    # Hires guards to `Instigator`'s team.
    Hire<public>(Instigator:agent):void = external {}

    # Dismisses all hired guards.
    DismissAllHiredGuards<public>():void = external {}

    # Dismisses all hired guards that were recruited by `Instigator`.
    DismissAgentHiredGuards<public>(Instigator:agent):void = external {}

    # Forces guards to attack `Target`, bypassing perception checks.
    # 'ForgetTime' ranges from 0.0 to 600.0 (in seconds, default is 600.0), it is the time after which the target will be ignored if not found.
    # 'ForgetDistance' ranges from 0.0 to 100000.0 (in centimeters, default is 100000.0), it is the distance at which the target will be ignored if not found.
    ForceAttackTarget<public>(Target:agent, ?ForgetTime:float = external {}, ?ForgetDistance:float = external {}):void = external {}

    # Allows guards to be hired.
    SetGuardsHireable<public>():void = external {}

    # Prevents guards from being hired.
    SetGuardsNotHireable<public>():void = external {}

    # Returns the spawn limit of the device.
    GetSpawnLimit<public>()<transacts>:int = external {}

    # Get all agents created by this device.
    GetAgents<public>()<transacts>:[]agent = external {}

    # Sets the name of the guard in the hire the guard conversation and elimination feed.
    SetName<public>(InText:message):void = external {}

    # Gets the name of the guard in the hire the guard conversation and elimination feed.
    GetName<public>():string = external {}

    # Spawn a guard at the given position. When Rotation is not provided, it will default to the Device`s rotation.
    # Returns the agent spawned or false if the device has reached its maximum spawn count.
    # This function is `<suspends>` because it takes time to load the NPC before it can be returned.
    SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Invincible` | `var Invincible<public>:logic = external {}` | ガードがダメージを受けられるかどうか。 |
| `InitialHealth` | `var InitialHealth<public>:float = external {}` | ガードの開始時の体力を決める。値は1〜10000の範囲に制限される。 |
| `MaxHealth` | `var MaxHealth<public>:float = external {}` | ガードの体力の値。値は1〜10000の範囲に制限される。 |
| `InitialShield` | `var InitialShield<public>:float = external {}` | ガードの開始時のシールドを決める。値は1〜10000の範囲に制限される。 |
| `MaxShield` | `var MaxShield<public>:float = external {}` | ガードのシールドの最大値を決める。値は1〜10000の範囲に制限される。 |
| `PatrolRange` | `var PatrolRange<public>:float = external {}` | 出現位置からの距離（センチメートル）。ガードはこの範囲で、戦闘していないときに歩き回る。値は200.0〜25000.0の範囲に制限される。 |
| `VisibilityRange` | `var VisibilityRange<public>:float = external {}` | ガードが反応する距離（センチメートル）を決める。値は0.0〜25000.0の範囲に制限される。 |
| `Accuracy` | `var Accuracy<public>:guard_spawner_accuracy = external {}` | `guard_spawner_visibility_range_restriction`で定義される`VisibilityRange`を、ガードがどう使うかを決める。 |
| `ShowHealthBar` | `var ShowHealthBar<public>:logic = external {}` | trueの場合、ガードの体力をプレイヤーに表示する。 |
| `DisplayAlertness` | `var DisplayAlertness<public>:logic = external {}` | ガードが頭上に警戒レベルを表示するかどうかを決める。 |
| `VisibilityRangeRestriction` | `var VisibilityRangeRestriction<public>:guard_spawner_visibility_range_restriction = external {}` | `guard_spawner_visibility_range_restriction`で定義される`VisibilityRange`を、ガードがどう使うかを決める。 |
| `CanBeHired` | `var CanBeHired<public>:logic = external {}` | trueの場合、agentはガードを雇える。 |
| `RestoreHealthAndShieldOnHire` | `var RestoreHealthAndShieldOnHire<public>:logic = external {}` | 雇われたときにガードを回復するかどうかを決める。 |
| `DespawnOnDismissal` | `var DespawnOnDismissal<public>:logic = external {}` | 解雇されたときにガードが消える（despawnする）かどうかを決める。 |
| `ObeyCommands` | `var ObeyCommands<public>:logic = external {}` | 雇ったプレイヤーのピンによる指示にガードが従うかどうかを決める。 |
| `SpawnedEvent` | `SpawnedEvent<public>:listenable(agent) = external {}` | ガードが出現したときに通知する。出現した`agent`であるガードを送る。 |
| `AlertedEvent` | `AlertedEvent<public>:listenable(device_ai_interaction_result) = external {}` | ガードが敵を認識したときに通知する。`Source`は気づいたガード。`Target`はガードを警戒させたagent。 |
| `TargetLostEvent` | `TargetLostEvent<public>:listenable(device_ai_interaction_result) = external {}` | ガードが対象を見失ったときに通知する。`Source`は対象を見失ったガード。`Target`はガードが狙わなくなった`agent`。 |
| `SuspiciousEvent` | `SuspiciousEvent<public>:listenable(agent) = external {}` | ガードが不審に思い始めたときに通知する。不審に思っている`agent`であるガードを送る。 |
| `UnawareEvent` | `UnawareEvent<public>:listenable(agent) = external {}` | ガードが気づいていない状態になったときに通知する。気づいていない`agent`であるガードを送る。 |
| `DamagedEvent` | `DamagedEvent<public>:listenable(device_ai_interaction_result) = external {}` | ガードがダメージを受けたときに通知する。`Source`はガードにダメージを与えた`agent`。agent以外によるダメージの場合は`false`が返る。`Target`はダメージを受けたガード。 |
| `EliminatedEvent` | `EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}` | ガードが撃破されたときに通知する。`Source`はガードを撃破した`agent`。agent以外に撃破された場合、`Source`は'false'になる。`Target`は撃破されたガード。 |
| `EliminatingEvent` | `EliminatingEvent<public>:listenable(device_ai_interaction_result) = external {}` | ガードがagentを撃破したときに通知する。`Source`はagentを撃破したガード。`Target`は撃破されたagent。 |
| `HiredEvent` | `HiredEvent<public>:listenable(device_ai_interaction_result) = external {}` | ガードがプレイヤーに雇われたときに通知する。`Source`はガードを雇った`agent`。`Target`は雇われたガード。 |
| `DismissedEvent` | `DismissedEvent<public>:listenable(device_ai_interaction_result) = external {}` | ガードがプレイヤーに解雇されたときに通知する。`Source`はガードを解雇した`agent`。`Target`は解雇されたガード。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | デバイスを有効にする。 |
| [Disable](Disable.md) | デバイスを無効にする。 |
| [Reset](Reset.md) | デバイスを初期状態に戻す（出した数の数えなど）。 |
| [Spawn](Spawn.md) | ガードを出す（agent を渡すとその agent が出したことになる）。 |
| [Despawn](Despawn.md) | 出ているガードを消す（agent を渡すとその agent が消したことになる）。 |
| [Hire](Hire.md) | 出ているガードを agent に雇わせる（HiredEvent）。 |
| [DismissAllHiredGuards](DismissAllHiredGuards.md) | 雇われているガードをすべて解雇する。 |
| [DismissAgentHiredGuards](DismissAgentHiredGuards.md) | agent が雇ったガードを解雇する（DismissedEvent）。 |
| [ForceAttackTarget](ForceAttackTarget.md) | 気づいたかどうかに関係なく、ガードに標的を襲わせる。 |
| [SetGuardsHireable](SetGuardsHireable.md) | ガードを雇えるようにする。 |
| [SetGuardsNotHireable](SetGuardsNotHireable.md) | ガードを雇えないようにする。 |
| [GetSpawnLimit](GetSpawnLimit.md) | デバイスの設定にある出現数の上限値を返す。Spawn を重ねてもこの値で止まらない。 |
| [GetAgents](GetAgents.md) | このデバイスが出したガードの一覧を返す。 |
| [SetName](SetName.md) | ガードの名前を設定する。 |
| [GetName](GetName.md) | ガードの名前を返す。 |
| [SpawnAt](SpawnAt.md) | 位置（と向き）を指定してガードを出し、その agent を返す。 |

## 実機での挙動
- v44.00: `置いたままの数・上限・名前・設定値` → `agents=0 limit=1 name= hireable=false health=100.000000/100.000000 shield=0.000000/0.000000 patrol=1000.000000 visibility=4000.000000`
<!-- CHK:BEGIN -->
