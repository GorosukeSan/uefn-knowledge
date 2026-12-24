# guard_spawner_device

> Summary: Spawns guards that patrol and attack whoever they spot. You can also set their health, sight range and whether they can be hired from Verse.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for enemies on watch, or for allies that players hire and take along. The guards patrol, spot targets and shoot on their own, so your Verse code only decides when they appear and what happens when they are eliminated.

For NPCs with your own look and behavior, use [npc_spawner_device](../npc_spawner_device/README.md). For animals such as boars and wolves, use [wildlife_spawner_device](../wildlife_spawner_device/README.md).

## How to use it
In this example, an intruder steps on a trigger, one guard appears at its post and chases that player. Whoever eliminates the guard gets a reward.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

guard_alarm_device := class(creative_device):

    @editable
    AlarmTrigger:trigger_device = trigger_device{}

    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    # Marks where the guard appears
    @editable
    GuardPost:creative_prop = creative_prop{}

    @editable
    RewardGranter:item_granter_device = item_granter_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{Spawner.EliminatedEvent.Subscribe(OnGuardEliminated)}

        # Settings only affect guards spawned after this
        set Spawner.MaxHealth = 200.0
        set Spawner.InitialHealth = 200.0

        loop:
            MaybeIntruder := AlarmTrigger.TriggeredEvent.Await()
            if (Intruder := MaybeIntruder?, Spawner.GetAgents().Length = 0):
                MaybeGuard := Spawner.SpawnAt(GuardPost.GetGlobalTransform().Translation)
                if (MaybeGuard?):
                    Spawner.ForceAttackTarget(Intruder, ?ForgetTime := 20.0)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnGuardEliminated(Result:device_ai_interaction_result):void =
        # Source is empty if no agent eliminated the guard
        if (Player := Result.Source?):
            RewardGranter.GrantItem(Player)
```

Change two settings in the Details panel first. Turn off *Spawn on Timer*: while it is on, a guard is already out before anyone steps on the trigger, and the check in the example fails. Turn on *Allow Infinite Spawn* so that a new guard can appear every time one is eliminated.

`SpawnAt` waits for loading and returns the guard as `?agent`, or `false` if the device has reached its maximum spawn count. Once you know the guard is there, `ForceAttackTarget` makes it attack someone it has not noticed yet. `?ForgetTime` (0 to 600 seconds) and `?ForgetDistance` (0 to 100000 cm) are how long and how far the guard keeps looking before giving up. Both default to their maximum, so shorten them if players should be able to escape.

Settings such as health apply to guards spawned afterwards. Change them before spawning, as the example does. As placed, a guard had 100 health and no shield, with a `PatrolRange` of 1000 and a `VisibilityRange` of 4000 (v44.00).

### Letting players hire guards
Allow hiring with `SetGuardsHireable`, then call `Hire(Agent)`.

```verse
# Turn the spawned guards into allies of Agent's team
Spawner.SetGuardsHireable()
Spawner.Hire(Agent)
```

`HiredEvent` tells you that a guard was hired. Do not check `CanBeHired` for this: in v44.00 it stayed `false` after `SetGuardsHireable`, yet `Hire` worked.

To dismiss guards, call `DismissAllHiredGuards` for everyone or `DismissAgentHiredGuards` for those hired by one player. Dismissed guards stay in the level, and the number from `GetAgents` did not drop (v44.00). To remove them on dismissal, set `DespawnOnDismissal` to `true` before spawning them.

## Behavior and notes
- **`Spawn` without arguments does not stop at the limit.** Three calls on a device whose `GetSpawnLimit` was 1 produced three guards (v44.00). Check `GetAgents().Length` first if you need a cap.
- `Spawn` does nothing while the device is disabled. `Enable` starts spawning by itself, so calling `Spawn` right after it gave two guards (v44.00). Do not call both when you want just one.
- `Reset` only resets the spawn count and leaves existing guards alone. Use `Despawn` to remove them. `Despawn(Agent)` counts that player as the eliminator.
- In `EliminatedEvent` and `DamagedEvent`, `Source` is the attacker and `Target` is the guard. `Source` is empty when no agent caused it, so unwrap it with `?`. In `AlertedEvent` it is the other way around: `Source` is the guard that noticed someone.
- Distances are in centimeters. `PatrolRange` is clamped to 200–25000 and `VisibilityRange` to 0–25000.

## Declaration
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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Invincible` | `var logic` | If `true`, the guard takes no damage. |
| `InitialHealth` | `var float` | Health the guard spawns with, from 1 to 10000. |
| `MaxHealth` | `var float` | Maximum health, from 1 to 10000. |
| `InitialShield` | `var float` | Shield the guard spawns with, from 1 to 10000. |
| `MaxShield` | `var float` | Maximum shield, from 1 to 10000. |
| `PatrolRange` | `var float` | How far the guard roams from its spawn position while not in combat, in centimeters from 200.0 to 25000.0. |
| `VisibilityRange` | `var float` | How far the guard can notice someone, in centimeters from 0.0 to 25000.0. |
| `Accuracy` | `var guard_spawner_accuracy` | How accurately the guard shoots: `Low`, `Moderate`, `High` or `VeryHigh` ([guard_spawner_accuracy](../guard_spawner_accuracy/README.md)). |
| `ShowHealthBar` | `var logic` | If `true`, players see the guard's health. |
| `DisplayAlertness` | `var logic` | Whether the guard shows its alertness level above its head. |
| `VisibilityRangeRestriction` | `var guard_spawner_visibility_range_restriction` | Whether `VisibilityRange` applies only while the guard has no target, or always ([guard_spawner_visibility_range_restriction](../guard_spawner_visibility_range_restriction/README.md)). |
| `CanBeHired` | `var logic` | If `true`, agents can hire the guard. Calling `SetGuardsHireable` did not change this value (v44.00). |
| `RestoreHealthAndShieldOnHire` | `var logic` | Whether the guard's health and shield are restored when it is hired. |
| `DespawnOnDismissal` | `var logic` | Whether the guard despawns when it is dismissed. |
| `ObeyCommands` | `var logic` | Whether the guard follows ping commands from the player who hired it. |
| `SpawnedEvent` | `listenable(agent)` | Signaled when a guard is spawned. Sends the `agent` guard who was spawned. |
| `AlertedEvent` | `listenable(device_ai_interaction_result)` | Signaled when a guard has identified an opponent. `Source` is the guard who is aware. `Target` is the agent who alerted the guard. |
| `TargetLostEvent` | `listenable(device_ai_interaction_result)` | Signaled when a guard has lost track of a target. `Source` is the guard that lost track of a target. `Target` is the `agent` no longer targeted by the guard. |
| `SuspiciousEvent` | `listenable(agent)` | Signaled when a guard becomes suspicious. Sends the `agent` guard who is suspicious. |
| `UnawareEvent` | `listenable(agent)` | Signaled when a guard becomes unaware. Sends the `agent` guard who is unaware. |
| `DamagedEvent` | `listenable(device_ai_interaction_result)` | Signaled when guard is damaged. `Source` is the `agent` that damaged the guard. If the guard was damaged by a non-agent then `false` is returned. `Target` is the guard that was damaged. |
| `EliminatedEvent` | `listenable(device_ai_interaction_result)` | Signaled when a guard is eliminated. `Source` is the `agent` that eliminated the guard. If the guard was eliminated by a non-agent then `Source` is 'false'. `Target` is the guard that was eliminated. |
| `EliminatingEvent` | `listenable(device_ai_interaction_result)` | Signaled when a guard eliminates an agent. `Source` is the guard that eliminated the agent. `Target` is the agent that was eliminated. |
| `HiredEvent` | `listenable(device_ai_interaction_result)` | Signaled when a guard is hired by a player. `Source` is the `agent` who hired the guard. `Target` is the guard that was hired. |
| `DismissedEvent` | `listenable(device_ai_interaction_result)` | Signaled when a guard is dismissed by a player. `Source` is the `agent` who dismissed the guard. `Target` is the guard that was dismissed. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. Guards will start to spawn. |
| `Disable` | Disables this device. Guards will despawn if *Despawn Guards When Disabled* is set. |
| `Reset` | Resets the spawn count allowing spawning of a new batch of guards. |
| `Spawn` | Tries to spawn a guard. If you pass `Instigator` and *Auto Hire When Spawned* is set to *Triggering Player*, the guard is hired by that agent. |
| `Despawn` | Despawns guards. If you pass `Instigator`, that agent is considered the eliminator. |
| `Hire` | Hires guards to `Instigator`'s team. |
| `DismissAllHiredGuards` | Dismisses all hired guards. |
| `DismissAgentHiredGuards` | Dismisses all hired guards that were recruited by `Instigator`. |
| `ForceAttackTarget` | Forces guards to attack `Target`, bypassing perception checks. `?ForgetTime` is in seconds and `?ForgetDistance` in centimeters. |
| `SetGuardsHireable` | Allows guards to be hired. |
| `SetGuardsNotHireable` | Prevents guards from being hired. |
| `GetSpawnLimit` | Returns the spawn limit of the device. |
| `GetAgents` | Returns the guards spawned by this device that are still present. |
| `SetName` | Sets the name of the guard in the hire conversation and the elimination feed. |
| `GetName` | Returns that name as a `string`. |
| `SpawnAt` | Spawns a guard at the given position, waits for it to load and returns it, or `false` if the device has reached its maximum spawn count. `?Rotation` defaults to the device's rotation. |

## Related
- [NPC spawners and NPC control](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)
- [Spawning enemies in waves](../../../uefn/06_Samples/WaveSpawner.md)
