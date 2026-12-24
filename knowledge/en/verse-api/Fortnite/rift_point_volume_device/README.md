# rift_point_volume_device

> Summary: Marks the site where one team plants the Rift Point and the other defuses it. Verse receives the plant, the defusal and the detonation.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for matches where the attackers plant a bomb and the defenders defuse it. What they plant is an item called the Rift Point. This device does not hand it out, so give it to the attackers, for example with [item_granter_device](../item_granter_device/README.md).

For rules where a team holds an area, use [capture_area_device](../capture_area_device/README.md).

## How to use it
After a plant, this example decides the winner by what comes first, the defusal or the detonation.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

bomb_match_device := class(creative_device):

    @editable
    Site:rift_point_volume_device = rift_point_volume_device{}

    @editable
    EndGame:end_game_device = end_game_device{}

    OnBegin<override>()<suspends>:void =
        Site.PlantEvent.Await()
        race:
            block:
                Defuser := Site.DefuseEvent.Await()
                EndGame.Activate(Defuser)
            block:
                Planter := Site.DetonateEvent.Await()
                EndGame.Activate(Planter)
```

Once planted, it ends in one of two ways. The `race` puts them side by side, and only the branch that happens first runs to the end. The events send the person who defused or planted it, and the code passes that person to the [end_game_device](../end_game_device/README.md). For that person's team to win, set *Winning Team* on the `end_game_device` to *Activating Team*.

When you place it, choose which team can plant and which can defuse (*Planting Team*, *Defusing Team*). If the planting team is *Any*, the defenders can plant as well. The default times are 4 seconds to plant, 7 seconds to defuse, and 45 seconds until detonation.

## Behavior and notes
- `PlantStartEvent` and `DefuseStartEvent` arrive when someone has only started, and `PlantCancelEvent` and `DefuseCancelEvent` when they stop. If you show "defusing", handle the start, the cancellation and the completion, or the text stays on screen.
- After `Disable`, nobody can plant here. To change the site each round, enable only the one in use.
- `OnAgentEntered` and `OnAgentExited` tell you who is on the site, so there is no need to overlap a [volume_device](../volume_device/README.md).

## Declaration
```verse
# The Rift Point volume is used to interface with and manage the Rift Point item,
# and provides an area that enables players to plant the item to create search and destroy style gameplay.
rift_point_volume_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Sends an event when planting the Rift Point is started, passing in the planting `agent`.
    PlantStartEvent<public>:listenable(agent) = external {}

    # Sends an event when planting the Rift Point is canceled, passing in the planting `agent`.
    PlantCancelEvent<public>:listenable(agent) = external {}

    # Sends an event when the Rift Point is planted, passing in the planting `agent`.
    PlantEvent<public>:listenable(agent) = external {}

    # Sends an event when defusing the Rift Point is started, passing in the defusing `agent`.
    DefuseStartEvent<public>:listenable(agent) = external {}

    # Sends an event when defusing the Rift Point is canceled, passing in the defusing `agent`.
    DefuseCancelEvent<public>:listenable(agent) = external {}

    # Sends an event when the Rift Point is defused, passing in the defusing `agent`.
    DefuseEvent<public>:listenable(agent) = external {}

    # Sends an event when the Rift Point detonates, passing in the planting `agent`.
    DetonateEvent<public>:listenable(agent) = external {}

    # Sends an event when an `agent` enters the volume.
    OnAgentEntered<public>:listenable(agent) = external {}

    # Sends an event when an `agent` exits the volume.
    OnAgentExited<public>:listenable(agent) = external {}

    # Is true when `Agent` is in the volume.
    IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently occupying the volume.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}

    # Enables the device, allowing the Rift Point to be planted.
    Enable<override>():void = external {}

    # Disables the device, preventing the Rift Point from being planted.
    Disable<override>():void = external {}

    # Succeeds if the component is enabled, fails if it’s disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `PlantStartEvent` | `listenable(agent)` | Sends the person who started planting. |
| `PlantCancelEvent` | `listenable(agent)` | Sends the person whose planting was canceled. |
| `PlantEvent` | `listenable(agent)` | Sends the person who planted it. |
| `DefuseStartEvent` | `listenable(agent)` | Sends the person who started defusing. |
| `DefuseCancelEvent` | `listenable(agent)` | Sends the person whose defusing was canceled. |
| `DefuseEvent` | `listenable(agent)` | Sends the person who defused it. |
| `DetonateEvent` | `listenable(agent)` | Sends the person who planted it when it detonates. |
| `OnAgentEntered` | `listenable(agent)` | Sends the person who entered the site. |
| `OnAgentExited` | `listenable(agent)` | Sends the person who left the site. |

## Functions
| Function | Description |
| --- | --- |
| `IsInVolume` | Succeeds if the person is on the site. |
| `GetAgentsInVolume` | Returns everyone on the site. |
| `Enable` | Lets players plant here. |
| `Disable` | Prevents players from planting here. |
| `IsEnabled` | Succeeds if it is enabled. |
