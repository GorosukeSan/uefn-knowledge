# base_item_spawner_device

> Summary: The common parent of devices that spawn items. It provides `ItemPickedUpEvent`, which tells you who picked the item up.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
You cannot create this type directly (`<epic_internal>`). For `@editable`, use one of its subclasses, [item_spawner_device](../item_spawner_device/README.md) or [elimination_manager_device](../elimination_manager_device/README.md).

It is useful as a parameter type when one function should handle both, because both report pickups with the same event.

## How to use it
This example counts pickups together for items placed on the ground and items dropped by eliminated players.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

pickup_counter_device := class(creative_device):

    @editable
    GroundItem:item_spawner_device = item_spawner_device{}

    @editable
    DroppedItem:elimination_manager_device = elimination_manager_device{}

    var PickupCounts:[agent]int = map{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Watch(GroundItem)
        Watch(DroppedItem)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    Watch(Spawner:base_item_spawner_device):void =
        set Subscriptions += array{Spawner.ItemPickedUpEvent.Subscribe(OnPickedUp)}

    OnPickedUp(Agent:agent):void =
        Count := (PickupCounts[Agent] or 0) + 1
        if (set PickupCounts[Agent] = Count) {}
```

`Watch` takes the parent type, so you can pass either device.

## Declaration
```verse
# Base class for devices that spawn items.
base_item_spawner_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Signaled when an `agent` picks up the spawned item.
    # Sends the `agent` that picked up the item.
    ItemPickedUpEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ItemPickedUpEvent` | `listenable(agent)` | Sends the `agent` who picked up the item. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
