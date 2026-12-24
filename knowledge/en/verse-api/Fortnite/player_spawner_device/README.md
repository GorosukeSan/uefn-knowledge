# player_spawner_device

> Summary: Decides where players appear on the island. It reports who spawned, and your code can spawn a player again.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Place it at start and respawn points, and use it when something should happen only to players who came out of that point. One device does not serve everyone at once, so place several to match the number of players.

To respawn players from the point they have reached, use [player_checkpoint_device](../player_checkpoint_device/README.md).

## How to use it
`SpawnedEvent` arrives every time someone comes out of this device. That includes respawning after an elimination as well as joining, so it suits preparation needed on every spawn.

This example hands equipment to whoever spawns. The spawners are in an array so that every point behaves the same.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawn_equipment_device := class(creative_device):

    @editable
    Spawners:[]player_spawner_device = array{}

    @editable
    Granter:item_granter_device = item_granter_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = for (Spawner : Spawners):
            Spawner.SpawnedEvent.Subscribe(OnSpawned)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    # Also called on respawn
    OnSpawned(Agent:agent):void =
        Granter.GrantItem(Agent)
```

Anything that should happen only once would be repeated on every respawn here. In that case, remember who has already received it, for example in an `[agent]logic` map.

## Behavior and notes
- `SpawnPlayer(Player)` spawns the player from this device. If the device is not valid for that player, another valid spawner is used, and if there is none the player drops from the sky.
- For a player who is alive, the result depends on *ShouldRespawnAlivePlayers* on the device. In a v44.00 test the player had not moved to the spawner one second after the call and still had the same character. To move a living player, use [teleporter_device](../teleporter_device/README.md) or `TeleportTo[]`.

## Declaration
```verse
# Used to spawn an `agent` on an island. Use multiple `player_spawner_device`s to spawn multiple `agent`s.
player_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` is spawned from this device.
    # Sends the `agent` that spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Spawn `Player` from this device.
    # Uses the device's `ShouldRespawnAlivePlayers` setting to control behavior when called on an alive player.
    # If the device is not a valid spawn for that player, they will respawn from a valid spawn device, or from skydive if none are found.
    SpawnPlayer<public>(Player:player):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `SpawnedEvent` | `listenable(agent)` | Signaled when an `agent` is spawned from this device. Sends the `agent` that spawned. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `SpawnPlayer` | Spawn `Player` from this device. Uses the device's `ShouldRespawnAlivePlayers` setting to control behavior when called on an alive player. If the device is not a valid spawn for that player, they will respawn from a valid spawn device, or from skydive if none are found. |

## Related
- [Elimination, respawn, spectating and end conditions](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)
