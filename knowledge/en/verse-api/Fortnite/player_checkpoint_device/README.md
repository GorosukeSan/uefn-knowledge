# player_checkpoint_device

> Summary: Registers, per player, the place where they respawn after being eliminated. It can also clear the inventory when registering.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Place it where players should not have to start over, such as between sections of an obstacle course or in front of a boss room. Registration is per player, so players moving at different speeds do not affect each other.

To bring a player back without eliminating them, see [fall reset](../../../uefn/06_Samples/FallReset.md). For starting positions per team, use [player_spawner_device](../player_spawner_device/README.md).

## How to use it
`Register(Agent)` makes this device the respawn point of that player. In this example, when anyone opens the boss door, everyone's respawn point moves to the front of the room.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

boss_checkpoint_device := class(creative_device):

    @editable
    BossDoorButton:button_device = button_device{}

    @editable
    Checkpoint:player_checkpoint_device = player_checkpoint_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{BossDoorButton.InteractedWithEvent.Subscribe(OnDoorOpened)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnDoorOpened(Opener:agent):void =
        for (Player : GetPlayspace().GetPlayers(), not Checkpoint.IsRegistered[Player]):
            Checkpoint.Register(Player)
```

The code checks `IsRegistered` first because registering the same player twice puts them in `GetRegisteredAgents` twice (v44.00). You need this check if you count registered players by the length of the array. Players who join after the door opens are not registered, so if your island allows joining in progress, call `Register` for them as well.

For a course that keeps the order and ignores going back, see the [checkpoint sample](../../../uefn/06_Samples/CheckpointRespawn.md).

### Rewarding a first arrival
`FirstActivationPerAgentEvent` arrives each time a new player activates the device. It does not arrive the second time for the same player, so it works as "once, on first arrival". `FirstActivationEvent` arrives only once across all players.

## Behavior and notes
- `Register` while disabled is ignored (v44.00). Enabling the device later does not register the player, so call it again.
- If *Reset Inventory* is on, `Register` clears the inventory. Check it when you place the device on an island where players carry weapons.

## Declaration
```verse
# Used to set an `agent`'s spawn point when activated. This can also clear the `agent`'s inventory.
player_checkpoint_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is first activated by any `agent`.
    # Sends the `agent` that activated this device.
    FirstActivationEvent<public>:listenable(agent) = external {}

    # Signaled each time a new `agent` activates this device.
    # Sends the `agent` that activated this device.
    FirstActivationPerAgentEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Registers this checkpoint for `Agent`. This sets the respawn point and can clear `Agent`'s inventory depending on this device's settings. Multiple `agent`s can be registered to this device at one time.
    Register<public>(Agent:agent):void = external {}

    # Returns an array of agents that are currently registered to this checkpoint.
    GetRegisteredAgents<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is registered to this checkpoint.
    IsRegistered<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `FirstActivationEvent` | `listenable(agent)` | Arrives once, for the first activation by anyone. Sends the player. |
| `FirstActivationPerAgentEvent` | `listenable(agent)` | Arrives each time a new player activates the device. Sends the player. |

## Functions
| Function | Description |
| --- | --- |
| `Register` | Makes this the player's respawn point. May clear the inventory, depending on the settings. |
| `IsRegistered` | Succeeds if the player is registered. |
| `GetRegisteredAgents` | Returns the registered players. |
| `Enable` | Accepts registrations. |
| `Disable` | Ignores registrations. |

## Related
- [Respawn at the last checkpoint](../../../uefn/06_Samples/CheckpointRespawn.md)
