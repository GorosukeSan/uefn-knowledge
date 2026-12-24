# vending_machine_device

> Summary: A machine that exchanges the items in it for resources. It holds up to three items, and hitting it with a pickaxe switches to the next one.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
This is the classic shop where players pay with wood, stone or metal, and it needs no code. Items and prices are set in the Details panel.

If players should pay with coins you track yourself, or need to meet a condition first, combine [button_device](../button_device/README.md) with [item_granter_device](../item_granter_device/README.md) ([shop sample](../../../uefn/06_Samples/ItemShop.md)).

## How to use it
Verse is for opening and closing the shop and for recording purchases. This one opens 60 seconds in and gives points to whoever buys something.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

timed_shop_device := class(creative_device):

    @editable
    VendingMachine:vending_machine_device = vending_machine_device{}

    @editable
    PurchaseScore:score_manager_device = score_manager_device{}

    @editable
    OpenAfterSeconds:float = 60.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{VendingMachine.ItemSpawnedEvent.Subscribe(OnPurchased)}
        VendingMachine.Disable()
        Sleep(OpenAfterSeconds)
        VendingMachine.Enable()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    # Agent is the buyer
    OnPurchased(Agent:agent):void =
        PurchaseScore.Activate(Agent)
```

All three items cost nothing by default. Set the price in the Details panel if players should pay with resources.

`CycleToNextItem` moves the display to the next item, just like hitting the machine. Combine it with `Sleep` for a shop whose stock rotates.

`SpawnItem` puts out an item without a purchase. There is no buyer, and in v44.00 calling it on a machine with no items set did not send `ItemSpawnedEvent`. If you also want to count giveaways, count them where you call it.

## Declaration
```verse
# Holds and spawns items, with an optional cost for each item. Can hold up to three items, and `agent`s can cycle between these by hitting the machine with their pickaxe.
vending_machine_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an item is spawned from this device.
    # Sends the `agent` that used this device.
    ItemSpawnedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Cycles the screen to show the next item.
    CycleToNextItem<public>():void = external {}

    # Spawns an item.
    SpawnItem<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ItemSpawnedEvent` | `listenable(agent)` | Signaled when an item is spawned from this device. Sends the `agent` that used this device. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `CycleToNextItem` | Cycles the screen to show the next item. |
| `SpawnItem` | Spawns an item. |

## Related
- [Buy an item with coins](../../../uefn/06_Samples/ItemShop.md)
