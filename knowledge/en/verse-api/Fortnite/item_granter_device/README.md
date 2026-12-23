# item_granter_device

> Summary: Used to grant items to `agent`s. Items can either be dropped at the `agent`'s location or added directly to their inventory.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DefaultItemCount` | `var DefaultItemCount<public>:int = external {}` | Gets or sets the default number of items that will be awarded for all items in the Item Granter that have not been overwritten. `Count` must be greater than 0. |
| `ItemGrantedEvent` | `ItemGrantedEvent<public>:listenable(agent) = external {}` | Signaled when an item is granted to an `agent`. Sends the `agent` that was granted the item. |
| `GrantItemWithCountEvent` | `GrantItemWithCountEvent<public>:listenable(tuple(agent, int)) = external {}` | Signaled when an item is granted to an `agent`. Sends the `agent` that was granted the item, as well as the number of items granted. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [ClearSaveData](ClearSaveData.md) | Clears saved data for `Agent`, preventing them from receiving items while offline. This only works when *Grant While Off |
| [CycleToNextItem](CycleToNextItem.md) | Cycles to the next item. If *Grant on Cycle* is set `Agent` will be granted the item. |
| [CycleToPreviousItem](CycleToPreviousItem.md) | Cycles to the previous item. If *Grant on Cycle* is set `Agent` will be granted the item. |
| [CycleToRandomItem](CycleToRandomItem.md) | Cycles to a random item. If *Grant on Cycle* is set `Agent` will be granted the item. |
| [GrantItem](GrantItem.md) | Grants an item to `Agent`. |
| [GrantItemToAll](GrantItemToAll.md) | Grants an item without requiring an agent reference. This only works when *Receiving Players* is set to *All* or *Team I |
| [GrantItemIndex](GrantItemIndex.md) | Grants an item at a specific `ItemIndex` to an `Agent`. `Index` should be between `0` and the available item count - 1. |
| [GetItemIndex](GetItemIndex.md) | Returns the current Item Index that this device will grant when activated. |
| [GetItemGrantCountAtIndex](GetItemGrantCountAtIndex.md) | Returns the number of items this Item Granter will award for the item at the specified `Index`. This will return 0 if `I |
| [SetItemGrantCountAtIndex](SetItemGrantCountAtIndex.md) | Sets the number of items this Item Granter will award for the item at the specified `ItemIndex`. `Count` must be greater |
| [RestockItems](RestockItems.md) | Restocks this device back to its starting inventory count. |
| [SetNextItem](SetNextItem.md) | Sets the next item to be granted. * `Index` should be between `0` and the available item count - 1. * Calling `SetNextIt |

## Behavior summary
- The editor values below are results from a granter with no items registered (as placed).
- Calling GrantItem / GrantItemIndex / GrantItemToAll on a granter with no items fires 0 events, and the player's item count stays 16 → 16 (verified (v44.00, in the editor): 2 ways, events and item count).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Index, count per index and default count as placed` → `index=0 counts[0..3]=0,0,0,0 defaultCount=0`
- Partially verified (v44.00, in the editor): `set DefaultItemCount to 5 / 0 / -3 and read, GetItemGrantCountAtIndex(0)` → `default=0 set5=0 countAt0=0 set0=0 setMinus3=0`
