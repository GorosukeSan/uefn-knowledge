# skydive_volume_device

> Summary: Creates a zone that puts players into skydiving and pushes them with wind.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for wind lifts to a higher floor or tubes that carry players through the air. The wind follows the device's direction, so rotated devices in a row make a curved path. To launch players just once, [crash_pad_device](../crash_pad_device/README.md) is enough.

## How to use it
This is a waiting area before the start. Players who enter float in the air and cannot leave, and everyone is released once enough have gathered.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

sky_lobby_device := class(creative_device):

    @editable
    SkyLobby:skydive_volume_device = skydive_volume_device{}

    @editable
    RequiredPlayers:int = 4

    # Start after this long even if players are missing
    @editable
    MaxWaitSeconds:float = 60.0

    OnBegin<override>()<suspends>:void =
        SkyLobby.EnableVolumeLocking()
        race:
            WaitForPlayers()
            Sleep(MaxWaitSeconds)
        SkyLobby.DisableVolumeLocking()
        SkyLobby.Disable()

    WaitForPlayers()<suspends>:void =
        loop:
            if (SkyLobby.GetAgentsInVolume().Length >= RequiredPlayers):
                break
            SkyLobby.AgentEntersEvent.Await()
```

By default the zone is one tile in width, depth and height, and *Push Force* is 0.0. For a waiting area, enlarge the zone in the Details panel and adjust the force so that players stay afloat.

`EnableVolumeLocking` keeps players from leaving once they are in. If you never lift it they are stuck, so make sure `DisableVolumeLocking` is called. The wind itself is switched with `Enable` and `Disable` from the parent, [effect_volume_device](../effect_volume_device/README.md).

### Checking who is inside
`AgentEntersEvent` and `AgentExitsEvent` arrive for every player. `ZoneOccupiedEvent` is only sent when the first player enters an empty zone, and `ZoneEmptiedEvent` when the last one leaves. For "run the fan while anyone is inside", these two save you from counting.

`GetAgentsInVolume` returns everyone inside, and `IsInVolume[Agent]` checks for one player. In v44.00, both the events and the list also followed players who were teleported in and out.

## Declaration
```verse
# Used to create a zone where players are put into a skydive state. Can customize the amount of force used to push the player, and how fast players are launched into the air. The direction of the push is in relation to the device, so you can rotate and overlap several devices, then use variable speeds to create pneumatic tubes that propel players in different directions. You can even create unique traversal (traveling) options, where players can use these zones to reach places on your island they couldn't reach any other way.
skydive_volume_device<public> := class<concrete><final>(effect_volume_device):
    # Signaled when an `agent` enters the volume.
    # Sends the `agent` that entered the volume.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits the volume.
    # Sends the `agent` that exited the volume.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when the zone changes from empty to occupied.
    # Sends the `agent` that entered the volume.
    ZoneOccupiedEvent<public>:listenable(agent) = external {}

    # Signaled when the zone changes from occupied to empty.
    # Sends the `agent` that last left the volume.
    ZoneEmptiedEvent<public>:listenable(agent) = external {}

    # Enables volume locking which prevents users from leaving the volume once they've entered.
    EnableVolumeLocking<public>():void = external {}

    # Disables volume locking which prevents users from leaving the volume once they've entered.
    DisableVolumeLocking<public>():void = external {}

    # Is true when `Agent` is in the volume.
    IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently occupying the volume.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AgentEntersEvent` | `listenable(agent)` | Signaled when an `agent` enters the volume. |
| `AgentExitsEvent` | `listenable(agent)` | Signaled when an `agent` exits the volume. |
| `ZoneOccupiedEvent` | `listenable(agent)` | Signaled when the zone changes from empty to occupied. Sends the `agent` that entered. |
| `ZoneEmptiedEvent` | `listenable(agent)` | Signaled when the zone changes from occupied to empty. Sends the `agent` that last left. |

## Functions
| Function | Description |
| --- | --- |
| `EnableVolumeLocking` | Prevents players from leaving the volume once they've entered. |
| `DisableVolumeLocking` | Allows players to leave the volume again. |
| `IsInVolume` | Succeeds if `Agent` is in the volume. |
| `GetAgentsInVolume` | Returns the agents that are currently in the volume. |
