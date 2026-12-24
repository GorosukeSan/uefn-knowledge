# creature_placer_device

> Summary: Spawns one creature at a chosen place.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
It fits scenes where one enemy blocks the way, such as a chest guardian or a mini boss in front of a door. For groups, use [creature_spawner_device](../creature_spawner_device/README.md), which also compares the enemy devices.

## How to use it
Eliminating the guardian unlocks a chest in this example. After 60 seconds, the guardian and the chest are restored.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

chest_guardian_device := class(creative_device):

    @editable
    Guardian:creature_placer_device = creature_placer_device{}

    @editable
    Chest:hero_chest_device = hero_chest_device{}

    @editable
    RewardGranter:item_granter_device = item_granter_device{}

    @editable
    RestoreSeconds:float = 60.0

    OnBegin<override>()<suspends>:void =
        Chest.LockForAll()
        loop:
            MaybeWinner := Guardian.EliminatedEvent.Await()
            # Progress no matter who eliminated it
            Chest.UnlockForAll()
            if (Winner := MaybeWinner?):
                RewardGranter.GrantItem(Winner)
            Sleep(RestoreSeconds)
            # Return the default to locked, then refill
            Chest.LockForAll()
            Chest.Reset()
            Guardian.Spawn()
```

There is only one creature, so nothing needs counting. One `Await` on `EliminatedEvent` tells you the guardian is down.

The code does not spawn the first one. By default the device is enabled at game start (*Enable on Game Phase*), and the creature appears when someone comes within *Activation Range*, 7 tiles by default. `Spawn` is only for the second one onward.

To keep the guardian in place, change *Despawn Type* to *Do Not Despawn*. By default it disappears when players are more than 9 tiles away, and then there is nobody to beat for the chest.

To give something to the person who did it, unwrap the `?agent` from the event. It is `false` when a vehicle or something similar did it, so run the progress step regardless and put only the reward inside the `if`.

## Behavior and notes
- Use `Despawn` to remove the creature without an elimination.
- By default, a new one does not appear while the previous one is still there (*Spawn Only If Needed*).
- `SpawnAt` spawns at the position you pass instead of the device's location. It returns `false` at the limit.

## Declaration
```verse
# Used to spawn a creature at a specified location.
creature_placer_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a creature is spawned.
    # Sends the `agent` creature who was spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Signaled when the creature is eliminated.
    #  * Sends the `agent` that eliminated the creature.
    #  * Sends `false` if the creature was eliminated by something other than an `agent` (e.g. a vehicle).
    EliminatedEvent<public>:listenable(?agent) = external {}

    # Spawns the creature.
    Spawn<public>():void = external {}

    # Despawns the creature.
    Despawn<public>():void = external {}

    # Spawn a creature at the given position. When Rotation is not provided, it will default to the Device's rotation.
    # Returns the agent spawned or false if the device has reached its maximum spawn count.
    # This function is '<suspends>' because it takes time to load the creature before it can be returned.
    SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `SpawnedEvent` | `listenable(agent)` | Sends the creature that was spawned. |
| `EliminatedEvent` | `listenable(?agent)` | Arrives when the creature is eliminated. Sends the `agent` who did it, or `false` for something like a vehicle. |

## Functions
| Function | Description |
| --- | --- |
| `Spawn` | Spawns the creature. |
| `Despawn` | Despawns the creature. |
| `SpawnAt` | Spawns a creature at the position and returns it, or `false` at the limit. Without a rotation, it uses the device's. |
