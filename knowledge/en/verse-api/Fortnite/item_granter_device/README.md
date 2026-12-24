# item_granter_device

> Summary: Gives registered items to the player you choose from Verse. One device can hold several items, and you can pick one by number.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when the receiver is known: shop goods, goal rewards, starting equipment. To leave items on the ground for players to pick up, use [item_spawner_device](../item_spawner_device/README.md).

The items are registered in the device's Details panel, not in Verse, so you can swap them without touching the code.

## How to use it
In the simplest form, register one item and call `GrantItem(Agent)`. To choose among several, use `GrantItemIndex` with a number.

This example gives a different reward for each finishing place. Register the items for 1st, 2nd and 3rd place in that order.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

finish_reward_device := class(creative_device):

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    # Register the items for 1st, 2nd and 3rd place in this order
    @editable
    Granter:item_granter_device = item_granter_device{}

    @editable
    RewardCount:int = 3

    var Finishers:[]agent = array{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{GoalTrigger.TriggeredEvent.Subscribe(OnGoalReached)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnGoalReached(MaybeAgent:?agent):void =
        if:
            Agent := MaybeAgent?
            Finishers.Length < RewardCount
            not Finishers.Find[Agent]
        then:
            RewardIndex := Finishers.Length
            set Finishers += array{Agent}
            Granter.GrantItemIndex(Agent, RewardIndex)
```

Numbers start at 0, so "how many have already finished" is exactly the reward number. The count is checked first so that the number never exceeds the registered items. For a number out of range, the *Cycle Behavior* setting decides which item is granted.

The grant is in `then`, not in the condition, because `GrantItem` and `GrantItemIndex` cannot be called in a failure context. The same goes for "grant if the payment succeeded": decide the payment with `if`, then grant ([buy an item with coins](../../../uefn/06_Samples/ItemShop.md)).

### Changing the amount
Use `SetItemGrantCountAtIndex(index, count)`. The new amount stays on the device and applies to the next player too. If the amount depends on the player, set it right before every grant. Keep it at 1 or more.

### Cycling through items
`CycleToNextItem(Agent)` and its siblings move the number of the item to grant next. With *Grant on Cycle* on, the item is granted at the same time. If your code can decide the number, `GrantItemIndex` is simpler because the current number does not matter.

## Behavior and notes
- On a device with no items registered, `GrantItem`, `GrantItemIndex` and `GrantItemToAll` left the inventory unchanged and sent no `ItemGrantedEvent` (v44.00). There is no error either, so check the registration first when nothing is granted.
- `GrantItemToAll`, and `GrantItemIndex` without an `Agent`, only work when *Receiving Players* is *All* or *Team Index*.
- To learn how many items were granted, use `GrantItemWithCountEvent`. It sends the player and the count together.
- `SetNextItem` does nothing when the number does not exist.

## Declaration
```verse
# Used to grant items to `agent`s. Items can either be dropped at the `agent`'s location or added directly to their inventory.
item_granter_device<public> := class<concrete><final>(creative_device_base):
    # Gets or sets the default number of items that will be awarded for all items in the Item Granter that have not been overwritten.
    # `Count` must be greater than 0.
    var DefaultItemCount<public>:int = external {}

    # Signaled when an item is granted to an `agent`.
    # Sends the `agent` that was granted the item.
    ItemGrantedEvent<public>:listenable(agent) = external {}

    # Signaled when an item is granted to an `agent`.
    # Sends the `agent` that was granted the item, as well as the number of items granted.
    GrantItemWithCountEvent<public>:listenable(tuple(agent, int)) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Clears saved data for `Agent`, preventing them from receiving items while offline. This only works when *Grant While Offline* is set to *Yes*.
    ClearSaveData<public>(Agent:agent):void = external {}

    # Cycles to the next item. If *Grant on Cycle* is set `Agent` will be granted the item.
    CycleToNextItem<public>(Agent:agent):void = external {}

    # Cycles to the previous item. If *Grant on Cycle* is set `Agent` will be granted the item.
    CycleToPreviousItem<public>(Agent:agent):void = external {}

    # Cycles to a random item. If *Grant on Cycle* is set `Agent` will be granted the item.
    CycleToRandomItem<public>(Agent:agent):void = external {}

    # Grants an item to `Agent`.
    GrantItem<public>(Agent:agent):void = external {}

    # Grants an item without requiring an agent reference.
    #  This only works when *Receiving Players* is set to *All* or *Team Index*.
    GrantItemToAll<public>():void = external {}

    @available {MinUploadedAtFNVersion := 3100}
    # Grants an item at a specific `ItemIndex` to an `Agent`.
    #  `Index` should be between `0` and the available item count - 1.
    #  If Value is out of bounds, which item is granted is determined by *Cycle Behavior*.
    GrantItemIndex<public>(Agent:agent, ItemIndex:int):void = external {}

    @available {MinUploadedAtFNVersion := 3100}
    # Grants an item at a specific `ItemIndex` to all players.
    #  Only functions when *Receiving Players* is set to *All* or *Team Index*.
    #  `Index` should be between `0` and the available item count - 1.
    #  If Value is out of bounds, which item is granted is determined by *Cycle Behavior*.
    GrantItemIndex<public>(ItemIndex:int):void = external {}

    # Returns the current Item Index that this device will grant when activated.
    GetItemIndex<public>()<transacts>:int = external {}

    # Returns the number of items this Item Granter will award for the item at the specified `Index`.
    # This will return 0 if `Index` is invalid.
    # If *Cycle Behavior* is *Stop*, `Index` is clamped to the number of items in the Item Granter.
    #  If *Cycle Behavior* is *Wrap*, `Index` is modulo'd to the number of items in the Item Granter.
    GetItemGrantCountAtIndex<public>(Index:int)<transacts>:int = external {}

    # Sets the number of items this Item Granter will award for the item at the specified `ItemIndex`.
    # `Count` must be greater than 0.
    # If *Cycle Behavior* is *Stop*, `ItemIndex` is clamped to the number of items in the Item Granter.
    #  If *Cycle Behavior* is *Wrap*, `ItemIndex` is modulo'd to the number of items in the Item Granter.
    SetItemGrantCountAtIndex<public>(ItemIndex:int, Count:int):void = external {}

    # Restocks this device back to its starting inventory count.
    RestockItems<public>():void = external {}

    # Sets the next item to be granted.
    #  * `Index` should be between `0` and the available item count - 1.
    #  * Calling `SetNextItem` with an invalid index will do nothing.
    SetNextItem<public>(Index:int):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `DefaultItemCount` | `int` | Gets or sets the default number of items that will be awarded for all items in the Item Granter that have not been overwritten. `Count` must be greater than 0. |
| `ItemGrantedEvent` | `listenable(agent)` | Signaled when an item is granted to an `agent`. Sends the `agent` that was granted the item. |
| `GrantItemWithCountEvent` | `listenable(tuple(agent, int))` | Signaled when an item is granted to an `agent`. Sends the `agent` that was granted the item, as well as the number of items granted. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `ClearSaveData` | Clears saved data for `Agent`, preventing them from receiving items while offline. This only works when *Grant While Offline* is set to *Yes*. |
| `CycleToNextItem` | Cycles to the next item. If *Grant on Cycle* is set `Agent` will be granted the item. |
| `CycleToPreviousItem` | Cycles to the previous item. If *Grant on Cycle* is set `Agent` will be granted the item. |
| `CycleToRandomItem` | Cycles to a random item. If *Grant on Cycle* is set `Agent` will be granted the item. |
| `GrantItem` | Grants an item to `Agent`. |
| `GrantItemToAll` | Grants an item without requiring an agent reference. This only works when *Receiving Players* is set to *All* or *Team Index*. |
| `GrantItemIndex` | Grants an item at a specific `ItemIndex` to an `Agent`. `Index` should be between `0` and the available item count - 1. If Value is out of bounds, which item is granted is determined by *Cycle Behavior*. |
| `GetItemIndex` | Returns the current Item Index that this device will grant when activated. |
| `GetItemGrantCountAtIndex` | Returns the number of items this Item Granter will award for the item at the specified `Index`. This will return 0 if `Index` is invalid. If *Cycle Behavior* is *Stop*, `Index` is clamped to the number of items in the Item Granter. If *Cycle Behavior* is *Wrap*, `Index` is modulo'd to the number of items in the Item Granter. |
| `SetItemGrantCountAtIndex` | Sets the number of items this Item Granter will award for the item at the specified `ItemIndex`. `Count` must be greater than 0. If *Cycle Behavior* is *Stop*, `ItemIndex` is clamped to the number of items in the Item Granter. If *Cycle Behavior* is *Wrap*, `ItemIndex` is modulo'd to the number of items in the Item Granter. |
| `RestockItems` | Restocks this device back to its starting inventory count. |
| `SetNextItem` | Sets the next item to be granted. `Index` should be between `0` and the available item count - 1. * Calling `SetNextItem` with an invalid index will do nothing. |

## Related
- [Weighted loot lottery](../../../uefn/06_Samples/WeightedLoot.md)
- [Granting items, inventory, class setup](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)
