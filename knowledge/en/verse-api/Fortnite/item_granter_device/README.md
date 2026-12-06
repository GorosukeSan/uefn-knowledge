# item_granter_device

> Summary: Used to grant items to `agent`s. Items can either be dropped at the `agent`'s location or added directly to their inventory.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to grant items to `agent`s. Items can either be dropped at the `agent`'s location or added directly to their inventory.
item_granter_device<public> := class<concrete><final>(creative_device_base):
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

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Index, count per index and default count as placed` → `index=0 counts[0..3]=0,0,0,0 defaultCount=0`
