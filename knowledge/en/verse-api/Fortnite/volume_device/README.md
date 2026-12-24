# volume_device

> Summary: Reports when someone enters or leaves an area, and can tell you who is inside right now.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to connect players with a place, such as "finish when everyone is in the goal" or "move only the people in this room". It has no effect on players by itself. To hurt players inside, use [damage_volume_device](../damage_volume_device/README.md). To restrict building or weapons, use [mutator_zone_device](../mutator_zone_device/README.md).

Unlike [trigger_device](../trigger_device/README.md), it also knows who left and who is still inside.

## How to use it
There are two ways to use it, depending on what you want to know.

- To act at the moment of entering or leaving, subscribe to `AgentEntersEvent` and `AgentExitsEvent`.
- To know the current state, ask on the spot with `GetAgentsInVolume()` or `IsInVolume[Agent]`.

This example moves every player who is in the room at the moment a button is pressed.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

room_transfer_device := class(creative_device):

    @editable
    Room:volume_device = volume_device{}

    @editable
    DepartButton:button_device = button_device{}

    @editable
    Destination:teleporter_device = teleporter_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{DepartButton.InteractedWithEvent.Subscribe(OnDepart)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnDepart(Presser:agent):void =
        # Skip NPCs and move players only
        for (Agent : Room.GetAgentsInVolume(), Player := player[Agent]):
            Destination.Teleport(Player)
```

Avoid building your own list of who is inside from the enter and exit events. The exit event may not arrive when a player leaves the game, respawns or teleports, and people who are gone stay on the list ([managing area membership](../../../uefn/04_Gameplay_Platform/PlayerStateAndZoneMembership.md)). If you call `GetAgentsInVolume()` when you need it, there is no list of your own to keep in step.

### Counting players only
`GetAgentsInVolume()` returns `agent`s, so NPCs are included. For a condition such as "open the gate when enough players are here", narrow the list with `player[Agent]` as in the example.

### Checking a specific player
`IsInVolume[Agent]` fails when the agent is not inside. To check that everyone has arrived, write `for (Player : Players): Area.IsInVolume[Player]` inside a `<decides>` function. One player outside makes the whole function fail. An empty `Players` would succeed, so check the number first.

## Behavior and notes
- Props are reported separately by `PropEnterEvent` and `PropExitEvent`. They are useful for checking whether a ball entered a goal.
- The size of the area is set in the Details panel. If no event arrives, check that the area reaches the floor or the space in front of the door.
- `GetAgentsInVolume()` is `<reads>` and `IsInVolume[]` is `<transacts>`, so both can be used in `if` and `for` clauses.

## Declaration
```verse
# Used to track when agents enter and exit a volume.
volume_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` enters the device volume.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits the device volume.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when an `creative_prop` entered the device volume.
    PropEnterEvent<public>:listenable(creative_prop) = external {}

    # Signaled when an `creative_prop` exited the device volume.
    PropExitEvent<public>:listenable(creative_prop) = external {}

    # Returns an array of agents that are currently occupying the volume.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is in the volume.
    IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AgentEntersEvent` | `listenable(agent)` | Signaled when an `agent` enters the device volume. |
| `AgentExitsEvent` | `listenable(agent)` | Signaled when an `agent` exits the device volume. |
| `PropEnterEvent` | `listenable(creative_prop)` | Signaled when an `creative_prop` entered the device volume. |
| `PropExitEvent` | `listenable(creative_prop)` | Signaled when an `creative_prop` exited the device volume. |

## Functions
| Function | Description |
| --- | --- |
| `GetAgentsInVolume` | Returns an array of agents that are currently occupying the volume. |
| `IsInVolume` | Succeeds when `Agent` is in the volume. |

## Related
- [Designing area detection (Volume / zone)](../../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)
