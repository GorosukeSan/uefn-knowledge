# wildlife_spawner_device

> Summary: Spawns animals such as boars and wolves. From Verse you can also tame them, put a player on their back, and add or remove riding energy.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for animals to hunt, companions to travel with, or mounts. For human-like enemies, use [guard_spawner_device](../guard_spawner_device/README.md) or [npc_spawner_device](../npc_spawner_device/README.md).

You can also spawn animals as Scene Graph entities without a device, but as of v44.00 that is experimental and cannot be used on published islands ([Spawning wildlife from Verse](../../../uefn/04_Gameplay_Platform/WildlifeEntities.md)).

## How to use it
In this "stable", pressing a button spawns an animal at a fixed place, tames it for that player and puts them on its back.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

stable_device := class(creative_device):

    @editable
    CallButton:button_device = button_device{}

    @editable
    Spawner:wildlife_spawner_device = wildlife_spawner_device{}

    # Marks where the animal appears
    @editable
    StableMarker:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        # Decide these before spawning
        set Spawner.CanTame = true
        set Spawner.CanRide = true
        set Spawner.SpeedMultiplier = 1.5

        loop:
            Agent := CallButton.InteractedWithEvent.Await()
            MaybeAnimal := Spawner.SpawnAt(StableMarker.GetGlobalTransform().Translation)
            if (MaybeAnimal?):
                Spawner.Tame(Agent)
                Spawner.Ride(Agent)
```

Turn off *Spawn on Timer* in the Details panel first. While it is on, animals appear without anyone pressing the button.

`CanRide` decides whether an animal can be ridden, and it has to be set before spawning. Settings apply to animals spawned afterwards, so in the wrong order the first animal cannot be ridden. With `CanRide` set to `false`, calling `Ride` never sent `RiddenEvent` (v44.00).

Pass the player, not the animal, to `Tame` and `Ride`. `Ride` teleports the player to the nearest animal and mounts it. To get the animal that was just called, keep the button and the marker close together and away from other animals.

### Limiting how far it can run
Riding energy is set by `InitialEnergy` and `MaxEnergy` (0 to 100). For a carrot that restores energy or a swamp that drains it, call `RestoreEnergy(Agent)` and `ConsumeEnergy(Agent)`. The amount is not an argument: set it in `EnergyRestorationAmount` and `EnergyConsumptionAmount`.

### Changing its strength
`Damage` and `MaxHealth` are `?float`. `false` keeps the animal's own value, and a number has to be wrapped as in `option{50.0}`. Use `DamageToPlayer` to change only the damage dealt to players.

## Behavior and notes
- **Calling `Spawn` beyond the limit eliminates the oldest animal.** It swaps animals instead of doing nothing, and announces the new one through `ForceSpawnedEvent`. As placed, `GetSpawnLimit` was 10 and four animals were already out when it was checked (v44.00). `SpawnAt` returns `false` when the limit is reached.
- `Despawn(Agent)` counts that player as the eliminator and sends `EliminatedEvent` (v44.00). If eliminations give rewards, make sure a simple cleanup does not hand one out.
- For animals eliminated because the limit was exceeded, `Source` in `EliminatedEvent` is empty. Rewarding only when `Source` has a value counts just the animals that were hunted.
- `SpawnAt` can be slightly off the position you give. It was off by about 12 cm in v44.00.
- `DestroySpawner` destroys the device itself. Calling `Spawn` afterwards added no animals (v44.00). To stop it for a while, use `Disable`.
- `TamedFollowDistance` and `WanderRange` are in meters. The guard spawner uses centimeters, so do not copy numbers between them.

## Declaration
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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Damage` | `var ?float` | Damage the animal deals, from 1.0 to 500.0. `false` keeps the default of the animal. |
| `DamageToPlayer` | `var ?float` | Damage the animal deals to players, from 1.0 to 500.0. `false` keeps the default of the animal. |
| `DamageToEnvironment` | `var ?float` | Damage the animal deals to the environment, from 1.0 to 500.0. `false` keeps the default of the animal. |
| `SpeedMultiplier` | `var float` | Multiplier applied to the default speed of the animal, from 0.1 to 2.0. |
| `TamedFollowDistance` | `var ?float` | How far a tamed animal strays from the player who tamed it, in meters from 2.0 to 30.0. `false` keeps the default of the animal. |
| `WanderRange` | `var ?float` | How far the animal roams from its spawn position while at peace, in meters from 10.0 to 100.0. `false` keeps the default of the animal. |
| `Invincible` | `var logic` | If `true`, the animal takes no damage. |
| `MaxHealth` | `var ?float` | Maximum health, from 1.0 to 10000.0. `false` keeps the default of the animal. |
| `InitialEnergy` | `var int` | Riding energy the animal spawns with, from 0 to 100. |
| `MaxEnergy` | `var int` | Maximum riding energy, from 0 to 100. |
| `EnergyRestorationAmount` | `var int` | Riding energy restored by `RestoreEnergy`, from 0 to 100. |
| `EnergyConsumptionAmount` | `var int` | Riding energy used up by `ConsumeEnergy`, from 0 to 100. |
| `CanTame` | `var logic` | If `true`, players can tame the animal, provided its kind can be tamed. |
| `CanRide` | `var logic` | If `true`, players can ride the animal. |
| `PreventDismount` | `var logic` | If `true`, players cannot get off with the interact action. |
| `SpawnedEvent` | `listenable(agent)` | Signaled when this device spawns wildlife. Sends the `agent` wildlife that was spawned. |
| `EliminatedEvent` | `listenable(device_ai_interaction_result)` | Signaled when wildlife is eliminated. `Source` is the `agent` that eliminated the wildlife. If the wildlife was eliminated by a non-agent, or because the oldest wildlife was eliminated as Spawn function was called after spawn count was exceeded, then `Source` is 'false'. `Target` is the wildlife that was eliminated. |
| `EliminatingEvent` | `listenable(device_ai_interaction_result)` | Signaled when a wildlife eliminates an agent. `Source` is the wildlife that eliminated the agent. `Target` is the agent that was eliminated. |
| `TamedEvent` | `listenable(device_ai_interaction_result)` | Signaled when wildlife is tamed. `Source` is the `agent` that tamed the wildlife. `Target` is the wildlife that was tamed. |
| `UntamedEvent` | `listenable(device_ai_interaction_result)` | Signaled when wildlife is untamed. `Source` is the `agent` that tamed the wildlife. `Target` is the wildlife that was untamed. |
| `ForceSpawnedEvent` | `listenable(agent)` | Signaled when wildlife is force-spawned and causes the oldest wildlife to be eliminated. Sends the `agent` wildlife that was spawned. |
| `DamagedEvent` | `listenable(device_ai_interaction_result)` | Signaled when wildlife is damaged. `Source` is the `agent` that damaged the wildlife. If the wildlife was damaged by a non-agent then `false` is returned. `Target` is the wildlife that was damaged. |
| `SomethingIsEatenEvent` | `listenable(agent)` | Signaled when wildlife eats a pickup such as a Shroom or Meat. Sends the wildlife that ate something. |
| `RiddenEvent` | `listenable(device_ai_interaction_result)` | Signaled when an `agent` rides wildlife. `Source` is the `agent` that started riding the wildlife. `Target` is the wildlife that was ridden. |
| `DismountedEvent` | `listenable(device_ai_interaction_result)` | Signaled when an `agent` dismounts wildlife. `Source` is the `agent` that dismounted the wildlife. `Target` is the wildlife that was dismounted. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. `Spawn` does nothing while it is disabled (v44.00). |
| `Reset` | Resets the count on the *Total Spawn Count* option. |
| `Spawn` | Spawns wildlife from this device. If the spawn count is exceeded, the oldest wildlife is eliminated. |
| `Despawn` | Despawns wildlife. `Agent` is marked as the one who eliminated it. |
| `DestroySpawner` | Destroys this device, marking `Agent` as the destroyer of the device. |
| `Tame` | Tames wildlife, making them AI partners of `Agent`. Sends `TamedEvent`. |
| `Untame` | Untames any tamed wildlife that belong to `Agent`. |
| `UntameAll` | Untames all wildlife. |
| `Ride` | Teleports `Agent` to the nearest wildlife, then `Agent` mounts it. |
| `Dismount` | Dismounts `Agent` from wildlife. Does nothing if they are not riding. |
| `DismountAll` | Dismounts all `agent`s from wildlife. |
| `RestoreEnergy` | Restores energy to wildlife belonging to `Agent` by `EnergyRestorationAmount`. |
| `RestoreEnergyForAll` | Restores energy to all wildlife by `EnergyRestorationAmount`. |
| `ConsumeEnergy` | Consumes energy from wildlife belonging to `Agent` by `EnergyConsumptionAmount`. |
| `ConsumeEnergyForAll` | Consumes energy from all wildlife by `EnergyConsumptionAmount`. |
| `GetSpawnLimit` | Returns the spawn limit of the device. |
| `GetAgents` | Returns the animals spawned by this device that are still present. |
| `SpawnAt` | Spawns an animal at the given position, waits for it to load and returns it, or `false` if the limit is reached. `?Rotation` defaults to the device's rotation. |

## Related
- [Spawning wildlife from Verse](../../../uefn/04_Gameplay_Platform/WildlifeEntities.md)
- [NPC spawners and NPC control](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)
