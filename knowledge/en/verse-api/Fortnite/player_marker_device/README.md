# player_marker_device

> Summary: Marks a player so that others can follow them on the minimap. It can also show details such as health or distance.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to show where a moving player is, such as a bounty target, the chaser in a game of tag or a flag carrier. For markers on fixed places, choose from the table on the [beacon_device](../beacon_device/README.md) page.

## How to use it
`Attach` adds the marker and `Detach` removes it. The label, icon, color and shown details are set in the editor. To show the marker on the map, change *Show On Map* to *Map and Minimap*. With the default *None*, it does not appear on the map.

This example makes whoever eliminates someone the new bounty target.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

bounty_marker_device := class(creative_device):

    @editable
    EliminationManager:elimination_manager_device = elimination_manager_device{}

    @editable
    BountyMarker:player_marker_device = player_marker_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{EliminationManager.EliminationEvent.Subscribe(OnEliminated)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEliminated(MaybeEliminator:?agent):void =
        if (Eliminator := MaybeEliminator?):
            BountyMarker.DetachFromAll()
            BountyMarker.Attach(Eliminator)
```

`DetachFromAll` runs before attaching, so there is always only one marked player and no variable is needed to remember the previous one. To keep several players marked, remove that line and call `Detach` only for those who should lose the marker.

### Watching item counts
The device can watch up to two item types on marked players. `FirstItemValueChangedEvent` arrives when the count changes, and `FirstItemValueReachedEvent` when it meets the condition set in the editor. The `Second...` events are for the second type. You can, for example, let the bounty target win by collecting 10 gold bars, without code that checks inventories repeatedly. For this example, set *First Item Trigger Condition* to *Equal or More* and *First Item Target Value* to 10. The condition is *Do Not Compare* by default, and `FirstItemValueReachedEvent` does not arrive until you change it.

## Declaration
```verse
# Used to mark an `agent`'s position on the minimap and configure the information shown for marked `agent`s.
# 
# Example configuration options:
# * Health and shield bars for marked players.
# * Distance to a marked player.
# 
# Example marker appearance options:
# * Customized text label displayed on marked players.
# * Alternative minimap icon and icon color.
player_marker_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the first item type monitored on marked agents has changed.
    # Sends the marked `agent`.
    FirstItemValueChangedEvent<public>:listenable(agent) = external {}

    # Signaled when the second item type monitored on marked agents has changed.
    # Sends the marked `agent`.
    SecondItemValueChangedEvent<public>:listenable(agent) = external {}

    # Signaled when a marked `agent` meets the quantity condition for the first monitored item type (e.g. Fewer Than, Equal To, More Than X).
    # Sends the marked `agent`.
    FirstItemValueReachedEvent<public>:listenable(agent) = external {}

    # Signaled when a marked `agent` meets the quantity condition for the second monitored item type (e.g. Fewer Than, Equal To, More Than X).
    # Sends the marked `agent`.
    SecondItemValueReachedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Attaches a marker to `Agent`.
    Attach<public>(Agent:agent):void = external {}

    # Detaches a marker from `Agent`.
    Detach<public>(Agent:agent):void = external {}

    # Detaches markers from all marked `agent`s.
    DetachFromAll<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `FirstItemValueChangedEvent` | `listenable(agent)` | Arrives when the count of the first watched item type changes. Sends the marked player. |
| `SecondItemValueChangedEvent` | `listenable(agent)` | Arrives when the count of the second watched item type changes. Sends the marked player. |
| `FirstItemValueReachedEvent` | `listenable(agent)` | Arrives when the first item type meets the configured condition. Sends the marked player. |
| `SecondItemValueReachedEvent` | `listenable(agent)` | Arrives when the second item type meets the configured condition. Sends the marked player. |

## Functions
| Function | Description |
| --- | --- |
| `Attach` | Attaches a marker to a player. |
| `Detach` | Detaches the marker from a player. |
| `DetachFromAll` | Detaches the markers from everyone. |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |

## Related
- [Marking a flag carrier (capture_item_spawner_device)](../capture_item_spawner_device/README.md)
