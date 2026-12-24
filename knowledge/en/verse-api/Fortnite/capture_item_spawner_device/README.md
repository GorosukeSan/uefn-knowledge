# capture_item_spawner_device

> Summary: Spawns one item to fight over, such as a flag, and tells you when it is picked up, dropped or captured.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for capture the flag or bringing treasure home. It tracks a single item, so place two devices if each team has its own flag. A [capture_area_device](../capture_area_device/README.md) can serve as the destination.

## How to use it
This example puts a marker on the player carrying the flag so that everyone can see where they are. The device spawns nothing until you register an item with it, so register the item to use as the flag.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

flag_carrier_device := class(creative_device):

    @editable
    Flag:capture_item_spawner_device = capture_item_spawner_device{}

    @editable
    CarrierMarker:player_marker_device = player_marker_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Flag.ItemPickedUpEvent.Subscribe(OnPickedUp)
            Flag.ItemDroppedEvent.Subscribe(OnReleased)
            Flag.ItemCapturedEvent.Subscribe(OnReleased)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPickedUp(Agent:agent):void =
        CarrierMarker.Attach(Agent)

    OnReleased(Agent:agent):void =
        CarrierMarker.Detach(Agent)
```

Two events tell you that the carrier no longer has the flag: `ItemDroppedEvent` when it is dropped and `ItemCapturedEvent` when it is captured. Subscribing to only one leaves the marker on someone without the flag, so remove it in both.

`ItemReturnedEvent` tells you that the item was returned. It sends the player who returned it, so you can score the defender. Returning a dropped item automatically after a while (*Return Dropped Items*) is set to *Never* by default.

## Declaration
```verse
# Spawns and tracks a single item as a game objective (e.g. flag).
capture_item_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when spawned item is captured.
    # Sends the `agent` that captured the item.
    ItemCapturedEvent<public>:listenable(agent) = external {}

    # Signaled when spawned item is picked up.
    # Sends the `agent` that picked up the item.
    ItemPickedUpEvent<public>:listenable(agent) = external {}

    # Signaled when spawned item is dropped.
    # Sends the `agent` that dropped the item.
    ItemDroppedEvent<public>:listenable(agent) = external {}

    # Signaled when spawned item is returned.
    # Sends the `agent` that returned the item.
    ItemReturnedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ItemPickedUpEvent` | `listenable(agent)` | Arrives when the item is picked up. Sends the player. |
| `ItemDroppedEvent` | `listenable(agent)` | Arrives when the item is dropped. Sends the player. |
| `ItemCapturedEvent` | `listenable(agent)` | Arrives when the item is captured. Sends the player. |
| `ItemReturnedEvent` | `listenable(agent)` | Arrives when the item is returned. Sends the player. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |

## Related
- [capture_area_device, which can be the destination](../capture_area_device/README.md)
- [player_marker_device, which marks a player](../player_marker_device/README.md)
