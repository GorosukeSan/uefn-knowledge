# beacon_device

> Summary: Shows where to go next with a visible effect in the world or a marker on the HUD.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when a destination should be recognizable from a distance. Several devices show markers, so choose by what is marked and where it is shown.

| What to show | Device |
| --- | --- |
| A fixed place, in the world or on the HUD | `beacon_device` |
| A fixed place, on the minimap and overview map | [map_indicator_device](../map_indicator_device/README.md) |
| A moving player, on the minimap | [player_marker_device](../player_marker_device/README.md) |
| The direction of a goal, as a pulse for one player | `ActivateObjectivePulse(Agent)` of [map_indicator_device](../map_indicator_device/README.md) or [objective_device](../objective_device/README.md) |

## How to use it
`Enable` and `Disable` affect everyone. To show it only to certain players, keep the device enabled and choose them with `AddToShowList` and `RemoveFromShowList`. This example shows the destination only to players who accepted a request and hides it on arrival.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

delivery_guide_device := class(creative_device):

    @editable
    AcceptButton:button_device = button_device{}

    # A beacon placed at the destination, with Team Visibility set to None
    @editable
    DestinationBeacon:beacon_device = beacon_device{}

    @editable
    DestinationArea:volume_device = volume_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            AcceptButton.InteractedWithEvent.Subscribe(OnAccepted)
            DestinationArea.AgentEntersEvent.Subscribe(OnArrived)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnAccepted(Agent:agent):void =
        DestinationBeacon.AddToShowList(Agent)

    OnArrived(Agent:agent):void =
        DestinationBeacon.RemoveFromShowList(Agent)
```

Apart from the show list, players who match *Team Visibility* in the editor always see the beacon. The default is everyone, so change it to *None* to show the beacon only to players on the list. If the beacon stays after `RemoveFromShowList`, check this setting first.

By default, only a beam of light in the world is shown. To show a marker on the HUD as well, set *Beacon To Show* to *Both*. *Badge* shows only the HUD marker. By default, however, the HUD marker appears only to players within 20 m of the beacon. To show it from farther away, increase *Hide HUD Icon At*.

## Behavior and notes
To show it by team, set both the friendly team (whose beacon it is) and the team visibility (who sees it). When tried in June 2024, the defaults were neutral and everyone, so changing only one of them made little difference ([device notes](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)).

## Declaration
```verse
# Used to show an in world visual effect and/or a HUD marker at the desired location.
beacon_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Adds the specified `agent` to a list of `agent`s that the Beacon will be shown to. This list of `agent`s is maintained separately from the Team Visibility set of `agent`s.
    AddToShowList<public>(Agent:agent):void = external {}

    # Removes the specified `agent` from the show list. The `agent` will still see the Beacon if they meet the Team Visibility check.
    RemoveFromShowList<public>(Agent:agent):void = external {}

    # Removes all `agent`s from the show list. `Agent`s will still see the Beacon if they meet the Team Visibility check.
    RemoveAllFromShowList<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the beacon for everyone. |
| `Disable` | Disables the beacon for everyone. |
| `AddToShowList` | Adds a player to the show list. |
| `RemoveFromShowList` | Removes a player from the show list. |
| `RemoveAllFromShowList` | Clears the show list. |

## Related
- [Classic device behavior notes](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)
